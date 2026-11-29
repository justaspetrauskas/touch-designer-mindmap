import json

problems = []


def menu(par, label):
    for name, menu_label in zip(par.menuNames, par.menuLabels):
        if menu_label.lower() == label.lower() or name.lower() == label.lower():
            return name
    problems.append('{}: no menu entry "{}" in {}'.format(par.owner.path + ':' + par.name, label, list(par.menuLabels)))
    return par.eval()


def setpar(node, name, value):
    par = getattr(node.par, name, None)
    if par is None:
        problems.append('{}: no parameter {}'.format(node.path, name))
        return
    if par.isMenu and par.style != 'StrMenu' and isinstance(value, str):
        par.val = menu(par, value)
    elif isinstance(value, str) and value.startswith('='):
        par.expr = value[1:]
    else:
        par.val = value


def make(parent, op_type, name, inputs=(), **pars):
    node = parent.create(op_type, name)
    for index, source in enumerate(inputs):
        node.inputConnectors[index].connect(parent.op(source))
    for key, value in pars.items():
        setpar(node, key, value)
    return node


def texture_2d(parent):
    make(parent, noiseTOP, 'noise1', mono=False, period=1.5, harmon=3, tz='=absTime.seconds/15',
         resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution')
    make(parent, levelTOP, 'level1', ['noise1'], highr=0.9, highg=0.75, lowb=0.35)
    make(parent, levelTOP, 'level2', ['noise1'], format='32-bit float (Mono)', contrast=2.5, brightness1=0.8)
    make(parent, constantTOP, 'constant1', colorr=1, colorg=0.9, colorb=0.3)
    make(parent, compositeTOP, 'comp1', ['level2', 'constant1'], operand='Multiply')
    make(parent, levelTOP, 'level3', ['comp1'], brightness1=0.5)
    make(parent, compositeTOP, 'comp2', ['level1', 'level3'], operand='Add')
    make(parent, levelTOP, 'level4', ['comp2'], brightness1=1)
    make(parent, transformTOP, 'transform1', ['level4'], sx=0.95, sy=0.95)
    make(parent, constantTOP, 'constant2', colorr=0, colorg=0, colorb=0)
    make(parent, compositeTOP, 'comp3', ['transform1', 'constant2'], operand='Over')
    make(parent, outTOP, 'out1', ['comp3'])


def displacement_3d(parent):
    make(parent, nullTOP, 'texture', ['comp3'])
    make(parent, levelTOP, 'height', ['texture'], format='32-bit float (Mono)', stepping=True, stepsize=0.1)
    make(parent, normalmapTOP, 'normal', ['height'])
    make(parent, gridSOP, 'grid1', rows=50, cols=50)
    make(parent, attributecreateSOP, 'attribcreate1', ['grid1'], compnml=True, comptang=True)
    make(parent, pbrMAT, 'pbr1', basecolormap='texture', emitmap='texture', emitr=1, emitg=1, emitb=1,
         normalmap='normal', heightmapenable=True, heightmap='height', displaceverts=True, displacescale=0.15)
    geo = parent.create(geometryCOMP, 'geo1')
    for child in list(geo.children):
        child.destroy()
    inside = geo.create(selectSOP, 'surface')
    inside.par.sop = '../attribcreate1'
    inside.render = True
    inside.display = True
    for key, value in dict(material='pbr1', rx=-60, rz=45).items():
        setpar(geo, key, value)
    make(parent, moviefileinTOP, 'hdri')
    make(parent, environmentlightCOMP, 'envlight1', envlightmap='hdri')
    make(parent, lightCOMP, 'light1', dimmer=20, shadowtype='Soft, 2D Mapped', tz=5)
    make(parent, cameraCOMP, 'cam1', tz=1.25)
    make(parent, renderTOP, 'render1', resolutionw=720, resolutionh=1280, outputresolution='Custom Resolution',
         camera='cam1', geometry='geo1', lights='light1 envlight1')
    make(parent, ssaoTOP, 'ssao1', ['render1'])
    make(parent, rgbkeyTOP, 'rgbkey1', ['ssao1'], redmax=0.02, greenmax=0.02, bluemax=0.02, invert=True)
    make(parent, outTOP, 'out2', ['rgbkey1'])


def line_animation(parent):
    make(parent, noiseTOP, 'noise1', period=0.5, tz='=absTime.seconds/15',
         resolutionw=1000, resolutionh=1, outputresolution='Custom Resolution')
    make(parent, toptoCHOP, 'topto1', top='noise1')
    make(parent, selectCHOP, 'select1', ['topto1'], channames='r')
    make(parent, analyzeCHOP, 'max', ['select1'], function='Maximum')
    make(parent, analyzeCHOP, 'min', ['select1'], function='Minimum')
    make(parent, mathCHOP, 'math1', ['select1'], fromrange1="=op('min')[0]", fromrange2="=op('max')[0]",
         torange1=0, torange2=1)
    make(parent, resampleCHOP, 'resample1', ['math1'], timeslice=False, method='New Rate, New Interval', relative='Absolute',
         start=0, startunit='Samples', end=999, endunit='Samples')
    make(parent, choptoTOP, 'chopto1', chop='resample1')
    make(parent, rampTOP, 'ramp1', type='Horizontal', resolutionw=1000, resolutionh=1, outputresolution='Custom Resolution')
    ramp_keys = parent.op('ramp1').par.dat.eval()
    if ramp_keys is not None:
        ramp_keys.clear()
        ramp_keys.appendRow(['pos', 'r', 'g', 'b', 'a'])
        for pos, value in [(0, 0), (0.5, 1), (1, 0)]:
            ramp_keys.appendRow([pos, value, value, value, 1])
    make(parent, compositeTOP, 'comp1', ['chopto1', 'ramp1'], operand='Multiply')
    make(parent, toptoCHOP, 'topto2', top='comp1', g='', b='', a='')
    make(parent, renameCHOP, 'rename1', ['topto2'], renamefrom='r', renameto='ty')
    make(parent, lineSOP, 'line1', points=1000, pax=-2, pay=0, pbx=2, pby=0)
    make(parent, soptoCHOP, 'sopto1', sop='line1')
    make(parent, selectCHOP, 'select2', ['sopto1'], channames='tx tz')
    make(parent, mergeCHOP, 'merge1', ['select2', 'rename1'])
    make(parent, choptoSOP, 'choptosop1', chop='merge1')
    make(parent, selectCHOP, 'select3', ['sopto1'], channames='tx')
    make(parent, resampleCHOP, 'resample2', ['select3'], timeslice=False, method='New Rate, New Interval', relative='Absolute',
         start=0, startunit='Samples', end=49, endunit='Samples')
    make(parent, mathCHOP, 'clones', ['resample2'], fromrange1=-2, fromrange2=2, torange1=-2.5, torange2=2.5)
    geo = parent.create(geometryCOMP, 'geo1')
    for child in list(geo.children):
        child.destroy()
    inside = geo.create(selectSOP, 'line')
    inside.par.sop = '../choptosop1'
    inside.render = True
    inside.display = True
    for key, value in dict(instancing=True, instanceop='clones', instancetz='tx').items():
        setpar(geo, key, value)
    make(parent, cameraCOMP, 'cam1', ty=2.5, tz=6, rx=-22)
    make(parent, lightCOMP, 'light1', tz=5)
    make(parent, renderTOP, 'render1', resolutionw=1080, resolutionh=1080, outputresolution='Custom Resolution',
         camera='cam1', geometry='geo1', lights='light1')
    make(parent, outTOP, 'out1', ['render1'])


def build(root_comp):
    existing = root_comp.op('noise_lesson')
    if existing is not None:
        existing.destroy()
    lesson = root_comp.create(baseCOMP, 'noise_lesson')
    builds = {name: lesson.create(baseCOMP, name) for name in ('texture_and_displacement', 'line_animation')}
    texture_2d(builds['texture_and_displacement'])
    displacement_3d(builds['texture_and_displacement'])
    line_animation(builds['line_animation'])

    errors = {}
    for node in lesson.findChildren():
        message = node.errors() if hasattr(node, 'errors') else ''
        if message:
            errors[node.path] = message
    return {'lesson': lesson.path, 'problems': problems, 'errors': errors}


result = json.dumps(build(root))
