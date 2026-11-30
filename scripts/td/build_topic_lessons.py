import json

exec(open(SCRIPTS_DIR + '/lesson_helpers.py').read(), globals())


def inside(geo, name, sop_path):
    for child in list(geo.children):
        child.destroy()
    node = geo.create(selectSOP, name)
    node.par.sop = sop_path
    node.render = True
    node.display = True


def audio_reactivity(parent):
    make(parent, audiofileinCHOP, 'audio1', file="=app.samplesFolder + '/Audio/JeremyCaulfield_www.dumb-unit.com.mp3'",
         play=True, repeat=True, mono=True)
    make(parent, audiospectrumCHOP, 'spectrum1', ['audio1'], frequencylog=1,
         outputmenu='Set Length Manually', outlength=128)
    make(parent, trimCHOP, 'bass', ['spectrum1'], relative='Absolute', start=16, startunit='Samples',
         end=31, endunit='Samples')
    make(parent, analyzeCHOP, 'level', ['bass'], function='Average')
    make(parent, lagCHOP, 'smooth', ['level'], lag1=0.02, lag2=0.3)
    make(parent, mathCHOP, 'drive', ['smooth'], fromrange1=0, fromrange2=0.4, torange1=0.1, torange2=0.9)
    make(parent, noiseTOP, 'noise1', amp="=op('drive')[0]", period=1.5, harmon=3, tz='=absTime.seconds/10',
         resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution')
    make(parent, outTOP, 'out1', ['noise1'])


def feedback_loops(parent):
    make(parent, circleTOP, 'circle1', radiusx=0.06, radiusy=0.06,
         centerx='=math.sin(absTime.seconds * 1.3) * 0.3', centery='=math.cos(absTime.seconds * 0.9) * 0.3',
         resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution')
    make(parent, feedbackTOP, 'feedback1', ['circle1'], top='comp1')
    make(parent, transformTOP, 'transform1', ['feedback1'], sx=1.01, sy=1.01, rotate=0.6)
    make(parent, levelTOP, 'fade', ['transform1'], brightness1=0.97)
    make(parent, compositeTOP, 'comp1', ['circle1', 'fade'], operand='Add')
    make(parent, outTOP, 'out1', ['comp1'])


def instancing(parent):
    make(parent, gridSOP, 'grid1', orient='ZX Plane', sizex=4, sizey=4, rows=24, cols=24)
    make(parent, noiseTOP, 'heights', period=0.6, tz='=absTime.seconds/8',
         resolutionw=24, resolutionh=24, outputresolution='Custom Resolution')
    make(parent, boxSOP, 'box1', sizex=0.12, sizey=0.12, sizez=0.12)
    geo = parent.create(geometryCOMP, 'geo1')
    inside(geo, 'shape', '../box1')
    for key, value in dict(instancing=True, instanceop='grid1', instancetx='P(0)', instancety='P(1)',
                           instancetz='P(2)', instancesop='heights', instancesy='r').items():
        setpar(geo, key, value)
    make(parent, cameraCOMP, 'cam1', ty=3, tz=5, rx=-32)
    make(parent, lightCOMP, 'light1', tx=2, ty=4, tz=3)
    make(parent, renderTOP, 'render1', resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution',
         camera='cam1', geometry='geo1', lights='light1')
    make(parent, outTOP, 'out1', ['render1'])


def scene_basics(parent):
    make(parent, boxSOP, 'box1', sizex=1, sizey=1, sizez=1)
    make(parent, pbrMAT, 'pbr1', basecolorr=0.9, basecolorg=0.35, basecolorb=0.25, metallic=0, roughness=0.35)
    geo = parent.create(geometryCOMP, 'geo1')
    inside(geo, 'shape', '../box1')
    for key, value in dict(material='pbr1', rx=20, ry='=absTime.seconds * 20').items():
        setpar(geo, key, value)
    make(parent, cameraCOMP, 'cam1', tz=4)
    make(parent, lightCOMP, 'light1', tx=2, ty=3, tz=4, lookat='geo1', dimmer=3)
    make(parent, renderTOP, 'render1', resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution',
         camera='cam1', geometry='geo1', lights='light1')
    make(parent, outTOP, 'out1', ['render1'])


def build(root_comp):
    existing = root_comp.op('topic_lessons')
    if existing is not None:
        existing.destroy()
    lessons = root_comp.create(baseCOMP, 'topic_lessons')
    builders = {
        'audio_reactivity': audio_reactivity,
        'feedback_loops': feedback_loops,
        'instancing': instancing,
        'scene_basics': scene_basics,
    }
    for name, builder in builders.items():
        builder(lessons.create(baseCOMP, name))

    errors = {}
    for node in lessons.findChildren():
        message = node.errors() if hasattr(node, 'errors') else ''
        if message:
            errors[node.path] = message
    return {'path': lessons.path, 'problems': problems, 'errors': errors}


result = json.dumps(build(root))
