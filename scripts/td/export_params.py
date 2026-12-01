import json

OPERATOR_TYPES = [
    'noiseTOP', 'levelTOP', 'constantTOP', 'compositeTOP', 'transformTOP', 'outTOP',
    'nullTOP', 'normalmapTOP', 'moviefileinTOP', 'renderTOP', 'ssaoTOP', 'rgbkeyTOP',
    'rampTOP', 'choptoTOP', 'toptoCHOP',
    'selectCHOP', 'analyzeCHOP', 'mathCHOP', 'resampleCHOP', 'nullCHOP', 'renameCHOP',
    'mergeCHOP', 'noiseCHOP', 'soptoCHOP',
    'audiofileinCHOP', 'audiodeviceinCHOP', 'audiospectrumCHOP', 'lagCHOP',
    'gridSOP', 'attributecreateSOP', 'lineSOP', 'choptoSOP',
    'noisePOP',
    'pbrMAT',
    'geometryCOMP', 'cameraCOMP', 'lightCOMP', 'environmentlightCOMP',
    'feedbackTOP', 'circleTOP', 'boxSOP', 'trimCHOP',
    'videodeviceinTOP', 'edgeTOP', 'mirrorTOP', 'pointgeneratorPOP', 'pointspriteMAT',
]

NUMERIC_STYLES = {'Float', 'Int', 'XY', 'XYZ', 'XYZW', 'UV', 'UVW', 'WH', 'RGB', 'RGBA'}
MENU_STYLES = {'Menu', 'StrMenu'}
MACHINE_SPECIFIC_MENUS = {'device'}


def literal(value):
    try:
        return json.dumps(value)
    except TypeError:
        return json.dumps(str(value))


def describe_par(par):
    fields = [
        ('label', json.dumps(par.label)),
        ('page', json.dumps(par.page.name)),
        ('style', json.dumps(par.style)),
        ('default', literal(par.default)),
    ]
    if par.style in NUMERIC_STYLES:
        fields.append(('normMin', literal(par.normMin)))
        fields.append(('normMax', literal(par.normMax)))
    if par.style in MENU_STYLES and par.name not in MACHINE_SPECIFIC_MENUS:
        fields.append(('menuNames', json.dumps(list(par.menuNames or []))))
    return '{ ' + ', '.join('{}: {}'.format(k, v) for k, v in fields) + ' }'


def describe_operator(container, op_type):
    node = container.create(getattr(td, op_type))
    pars = [p for p in node.pars() if p.page is not None]
    tuplets = {}
    for p in pars:
        if p.tupletName != p.name:
            tuplets.setdefault(p.tupletName, []).append(p.name)
    lines = ['export const {} = {{'.format(op_type)]
    lines.append('  family: {},'.format(json.dumps(node.family.lower())))
    lines.append('  pars: {')
    for p in pars:
        lines.append('    {}: {},'.format(json.dumps(p.name), describe_par(p)))
    lines.append('  },')
    lines.append('  tuplets: {')
    for name, members in tuplets.items():
        lines.append('    {}: {},'.format(json.dumps(name), json.dumps(members)))
    lines.append('  },')
    lines.append('} as const')
    return '\n'.join(lines), len(pars)


def export(output_path):
    container = root.create(baseCOMP, 'tmp_td_export')
    blocks = []
    counts = {}
    try:
        for op_type in OPERATOR_TYPES:
            block, count = describe_operator(container, op_type)
            blocks.append(block)
            counts[op_type] = count
    finally:
        container.destroy()

    type_map = '\n'.join('  {}: typeof {}'.format(t, t) for t in OPERATOR_TYPES)
    text = '\n\n'.join([
        'export const tdBuild = {}'.format(json.dumps(app.build)),
        *blocks,
        'export type TdOperators = {{\n{}\n}}'.format(type_map),
        'export type TdOperatorType = keyof TdOperators',
        'export type TdParName<T extends TdOperatorType> =\n'
        '  | (keyof TdOperators[T][\'pars\'] & string)\n'
        '  | (keyof TdOperators[T][\'tuplets\'] & string)',
    ]) + '\n'

    with open(output_path, 'w') as f:
        f.write(text)
    return {'build': app.build, 'operators': len(counts), 'pars': sum(counts.values())}


result = json.dumps(export(OUTPUT_PATH))
