import json

exec(open(SCRIPTS_DIR + '/lesson_helpers.py').read(), globals())

TRACK = "=app.samplesFolder + '/Audio/JeremyCaulfield_www.dumb-unit.com.mp3'"
STAND_IN_VIDEO = "=app.samplesFolder + '/Map/Nature/Movie.1.mp4'"
SQUARE = dict(resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution')


def inside(geo, name, sop_path):
    for child in list(geo.children):
        child.destroy()
    node = geo.create(selectSOP, name)
    node.par.sop = sop_path
    node.render = True
    node.display = True


def audio_in(parent):
    make(parent, audiofileinCHOP, 'audio1', file=TRACK, play=True, repeat=True, mono=True)
    make(parent, audiospectrumCHOP, 'spectrum1', ['audio1'], frequencylog=1,
         outputmenu='Set Length Manually', outlength=128)


def audio_grid(parent):
    audio_in(parent)
    make(parent, resampleCHOP, 'bands', ['spectrum1'], timeslice=False, method='New Rate, New Interval',
         relative='Absolute', start=0, startunit='Samples', end=31, endunit='Samples')
    make(parent, mathCHOP, 'heights', ['bands'], gain=6, postoff=0.05)
    make(parent, lineSOP, 'row', points=32, pax=-2, pay=0, paz=0, pbx=2, pby=0, pbz=0)
    make(parent, boxSOP, 'bar', sizex=0.1, sizey=1, sizez=0.1, ty=0.5)
    geo = parent.create(geometryCOMP, 'geo1')
    inside(geo, 'shape', '../bar')
    for key, value in dict(instancing=True, instanceop='row', instancetx='P(0)', instancety='P(1)',
                           instancetz='P(2)', instancesop='heights', instancesy='chan1').items():
        setpar(geo, key, value)
    make(parent, cameraCOMP, 'cam1', ty=1.2, tz=4.5, rx=-10)
    make(parent, lightCOMP, 'light1', tx=1, ty=3, tz=3)
    make(parent, renderTOP, 'render1', camera='cam1', geometry='geo1', lights='light1', **SQUARE)
    make(parent, outTOP, 'out1', ['render1'])


def webcam_trails(parent):
    make(parent, moviefileinTOP, 'camera', file=STAND_IN_VIDEO, **SQUARE)
    make(parent, edgeTOP, 'edges', ['camera'], strength=3)
    make(parent, feedbackTOP, 'feedback1', ['edges'], top='comp1')
    make(parent, transformTOP, 'drift', ['feedback1'], sx=1.005, sy=1.005)
    make(parent, levelTOP, 'fade', ['drift'], brightness1=0.95)
    make(parent, compositeTOP, 'comp1', ['edges', 'fade'], operand='Add')
    make(parent, outTOP, 'out1', ['comp1'])


def kaleidoscope(parent):
    make(parent, noiseTOP, 'noise1', mono=False, period=0.8, harmon=2, tz='=absTime.seconds/6', **SQUARE)
    make(parent, feedbackTOP, 'feedback1', ['noise1'], top='comp1')
    make(parent, transformTOP, 'spin', ['feedback1'], rotate=1.5, sx=0.99, sy=0.99)
    make(parent, levelTOP, 'fade', ['spin'], brightness1=0.9)
    make(parent, compositeTOP, 'comp1', ['noise1', 'fade'], operand='Average')
    make(parent, mirrorTOP, 'mirror1', ['comp1'], flipx=True, flipy=True)
    make(parent, outTOP, 'out1', ['mirror1'])


def particles(parent):
    audio_in(parent)
    make(parent, trimCHOP, 'bass', ['spectrum1'], relative='Absolute', start=16, startunit='Samples',
         end=31, endunit='Samples')
    make(parent, analyzeCHOP, 'level', ['bass'], function='Average')
    make(parent, lagCHOP, 'smooth', ['level'], lag1=0.02, lag2=0.4)
    make(parent, mathCHOP, 'drive', ['smooth'], fromrange1=0, fromrange2=0.4, torange1=0.05, torange2=0.6)
    make(parent, pointspriteMAT, 'sprite1', pointsize=3)
    geo = parent.create(geometryCOMP, 'geo1')
    for child in list(geo.children):
        child.destroy()
    points = geo.create(pointgeneratorPOP, 'points1')
    setpar(points, 'numpoints', 20000)
    setpar(points, 'distribution', 'Surface')
    noise = geo.create(noisePOP, 'noise1')
    noise.inputConnectors[0].connect(points)
    noise.par.amp0.expr = "op('../drive')[0]"
    noise.par.tz.expr = 'absTime.seconds/4'
    noise.render = True
    noise.display = True
    setpar(geo, 'material', 'sprite1')
    setpar(geo, 'ry', '=absTime.seconds * 10')
    make(parent, cameraCOMP, 'cam1', tz=3.5)
    make(parent, renderTOP, 'render1', camera='cam1', geometry='geo1', lights='', **SQUARE)
    make(parent, outTOP, 'out1', ['render1'])


def build(root_comp):
    existing = root_comp.op('goal_projects')
    if existing is not None:
        existing.destroy()
    goals = root_comp.create(baseCOMP, 'goal_projects')
    for name, builder in {'audio_grid': audio_grid, 'webcam_trails': webcam_trails,
                          'kaleidoscope': kaleidoscope, 'particles': particles}.items():
        builder(goals.create(baseCOMP, name))
    errors = {}
    for node in goals.findChildren():
        message = node.errors() if hasattr(node, 'errors') else ''
        if message:
            errors[node.path] = message
    return {'path': goals.path, 'problems': problems, 'errors': errors}


result = json.dumps(build(root))
