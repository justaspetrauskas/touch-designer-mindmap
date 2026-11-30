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
