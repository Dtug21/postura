"""Revisión sin render: ¿alguna mano atraviesa el cuerpo, la ropa, la pared o el suelo?
Uso: FRAMES=9 EXTRA=tools/revisar_choques.py blender -b --python tools/render_postura.py -- <tmp> h [ids]
Imprime CHECK <id> ok, o la profundidad (cm), el cuadro y qué parte choca. VARS=archivo.py permite probar variantes."""
# Revisión sin render: ¿las manos atraviesan el cuerpo, la pared o el suelo?
from mathutils.bvhtree import BVHTree
HANDP = ('wrist', 'finger', 'metacarpal')
ARMP = HANDP + ('upperarm', 'lowerarm', 'shoulder', 'clavicle')
def main():
    if os.environ.get('VARS'):
        exec(open(os.environ['VARS'], encoding='utf-8').read(), globals())
    human, rig = build_human()
    objs = [o for o in bpy.data.objects if o.type == 'MESH']
    ik_setup(rig)
    body_setup(human, rig)
    dg0 = bpy.context.evaluated_depsgraph_get(); me = human.evaluated_get(dg0).to_mesh()
    gname = {g.index: g.name for g in human.vertex_groups if g.name in rig.pose.bones}
    dom = []
    for v in me.vertices:
        best = max((g for g in v.groups if g.group in gname), key=lambda g: g.weight, default=None)
        dom.append(gname.get(best.group, '') if best else '')
    hand = {s: [i for i, n in enumerate(dom) if n.endswith('.' + s) and n.startswith(HANDP)] for s in 'LR'}
    arm = {s: set(i for i, n in enumerate(dom) if n.endswith('.' + s) and n.startswith(ARMP)) for s in 'LR'}
    polys = {s: [list(p.vertices) for p in me.polygons if not any(v in arm[s] for v in p.vertices)] for s in 'LR'}
    print('HANDVERTS', len(hand['L']), len(hand['R']), len(polys['L']))
    for pid, P in POSES.items():
        if ONLY and pid not in ONLY:
            continue
        a = P['a']; b = P.get('b', a); n = FRAMES if 'b' in P else 1
        if 'm' in P and n > 1:
            mid = P['m']
            poses = [lerp_pose(a, mid, 2 * i / (n - 1)) if i <= (n - 1) / 2 else lerp_pose(mid, b, 2 * i / (n - 1) - 1) for i in range(n)]
        else:
            poses = [lerp_pose(a, b, i / (n - 1)) if n > 1 else a for i in range(n)]
        PIN.clear()
        worst = {}
        wall = None
        for fi, ps in enumerate(poses):
            pose_at(rig, objs, ps, P, fi == 0)
            dg = bpy.context.evaluated_depsgraph_get()
            ev = human.evaluated_get(dg); m2 = ev.to_mesh(); mw = ev.matrix_world
            co = [mw @ v.co for v in m2.vertices]
            ev.to_mesh_clear()
            if fi == 0 and 'wall_hands' in P.get('props', []):
                wall = min(co[i].y for i in hand['L'] + hand['R']) - 0.002
            BV = body_bvh()
            for s in 'LR':
                bvh = BVHTree.FromPolygons(co, polys[s])
                dmax = 0; reg = ''
                for i in hand[s][::3]:
                    p = co[i]
                    loc, nrm, idx, d = bvh.find_nearest(p)
                    if loc is not None and (p - loc).dot(nrm) < 0 and d > dmax:
                        dmax = d; reg = dom[polys[s][idx][0]] + '/' + dom[i]
                    loc, nrm, idx, d = BV.find_nearest(p)
                    if loc is not None and (p - loc).dot(nrm) < 0 and d > dmax and d < 0.15:
                        dmax = d; reg = 'ropa/' + dom[i]
                fl = max(0, -min(co[i].z for i in hand[s]))
                wl = max(0, wall - min(co[i].y for i in hand[s])) if wall is not None else 0
                for k, v in (('cuerpo', dmax), ('suelo', fl), ('pared', wl)):
                    if v > worst.get((s, k), (0,))[0]:
                        worst[(s, k)] = (v, fi, reg if k == 'cuerpo' else '')
        bad = {f'{s}-{k}': f'{v*100:.1f}cm@{fi} {r}' for (s, k), (v, fi, r) in worst.items() if v > 0.012}
        print('CHECK', pid, bad if bad else 'ok', flush=True)
