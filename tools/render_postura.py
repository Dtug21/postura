"""Figuras 3D de Postura y Respiración (Blender + MPFB, persona CC0). Base: generador de Piso Pélvico.
Uso:  blender -b --python tools/render_postura.py -- <carpeta_salida> h [ids...]
      FRAMES=2 para una revisión rápida (solo inicio y final).
Cada pose: a (inicio), b (final), props, yaw/pitch de cámara, g = hueso donde va el brillo del músculo que trabaja."""
import os
_base = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'render_base.py')
exec(compile(open(_base, encoding='utf-8').read(), _base, 'exec'))

LIE = M(AD, KB)
Q2 = M(QUAD, both('upperleg01', -76), both('lowerleg01', 100), both('foot', 40), both('upperarm01', 80, 0, -6))
QT = -14


def arms(x, y, z, el, ex=0):
    return {'upperarm01.L': (x, y, z), 'upperarm01.R': (x, -y, -z), 'lowerarm01.L': (el, ex, 0), 'lowerarm01.R': (el, -ex, 0)}

# brazos: X+ = adelante/arriba (flexión), Z = abducción (L negativo baja el brazo). Piernas: X- = flexión de cadera.
POSES = {
 'chin': {'a': {'orient': SUP, 'bones': LIE}, 'b': {'orient': SUP, 'bones': M(LIE, {'neck01': (-22, 0, 0), 'neck02': (-10, 0, 0), 'head': (52, 0, 0)})},
          'props': ['mat'], 'yaw': -4, 'pitch': 4, 'g': 'neck02', 'focus': ('neck02', 0.42)},
 'chinlift': {'a': {'orient': SUP, 'bones': M(LIE, {'neck01': (-22, 0, 0), 'neck02': (-10, 0, 0), 'head': (52, 0, 0)})}, 'b': {'orient': SUP, 'bones': M(LIE, {'neck01': (30, 0, 0), 'neck02': (4, 0, 0), 'head': (40, 0, 0)})},
          'props': ['mat'], 'yaw': -4, 'pitch': 4, 'g': 'neck02', 'focus': ('neck02', 0.42)},
 'resp': {'a': {'orient': SUP, 'bones': M(KB, both('upperarm01', 28, 0, -58), both('lowerarm01', 105))},
          'b': {'orient': SUP, 'bones': M(KB, both('upperarm01', 28, 0, -58), both('lowerarm01', 105), {'spine02': (-6, 0, 0), 'spine01': (-4, 0, 0)})},
          'props': ['mat'], 'yaw': -8, 'g': 'spine02'},
 'resp90': {'a': {'orient': SUP, 'bones': M(AD, TABLE)}, 'b': {'orient': SUP, 'bones': M(AD, TABLE, {'spine02': (-5, 0, 0)})}, 'props': ['mat', 'wall_feet'], 'g': 'spine02'},
 'pared': {'a': {'orient': STAND, 'bones': arms(0, -90, 35, 95)},
           'b': {'orient': STAND, 'bones': arms(0, -90, 85, 15)}, 'props': ['wall_back'], 'yaw': -82, 'g': 'spine04'},
 'ytw': {'a': {'orient': PRO, 'bones': M(both('upperarm01', 165, 0, -30), STR)},
         'b': {'orient': PRO, 'bones': M(both('upperarm01', 182, 0, -30), STR, {'neck01': (-6, 0, 0)})},
         'props': ['mat'], 'yaw': -12, 'pitch': 14, 'g': 'spine04'},
 'serrato': {'a': {'orient': STAND, 'tilt': -20, 'bones': M(both('upperarm01', 80, 0, -12), both('lowerarm01', 100))},
             'b': {'orient': STAND, 'tilt': -15, 'bones': M(both('upperarm01', 88, 0, -12), STR, {'spine04': (8, 0, 0)}, both('clavicle', 0, 0, 0))}, 'props': ['wall_front'], 'yaw': -6, 'g': 'spine03'},
 'serratoq': {'a': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, {'spine04': (-8, 0, 0)})}, 'b': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, {'spine04': (12, 0, 0), 'spine03': (6, 0, 0)})},
              'props': ['mat'], 'yaw': -6, 'g': 'spine04'},
 'remo': {'a': {'orient': STAND, 'bones': M(both('upperarm01', 80, 0, -8), STR)}, 'b': {'orient': STAND, 'bones': M(both('upperarm01', -15, 0, -30), both('lowerarm01', 100))},
          'props': ['band_mid'], 'yaw': -14, 'g': 'spine04'},
 'facepull': {'a': {'orient': STAND, 'bones': M(both('upperarm01', 100, 0, -8), STR)}, 'b': {'orient': STAND, 'bones': M(both('upperarm01', 40, 60, 40), both('lowerarm01', 110))},
              'props': ['band_high'], 'yaw': -14, 'g': 'spine04'},
 'pect': {'a': {'orient': STAND, 'bones': M({'upperarm01.L': (-15, 0, -40), 'lowerarm01.L': (-40, 0, 0), 'upperarm01.R': (0, 90, -35), 'lowerarm01.R': (95, 0, 0)})},
          'b': {'orient': STAND, 'bones': M({'upperarm01.L': (-15, 0, -40), 'lowerarm01.L': (-40, 0, 0), 'upperarm01.R': (-30, 90, -35), 'lowerarm01.R': (95, 0, 0),
                                              'upperleg01.L': (-30, 0, 0), 'lowerleg01.L': (25, 0, 0), 'upperleg01.R': (12, 0, 0)})},
          'props': ['door'], 'yaw': -40, 'g': 'breast.R'},
 'trap': {'a': {'orient': STAND, 'bones': M(SIT)}, 'b': {'orient': STAND, 'bones': M(SIT, {'neck01': (6, 0, 22), 'neck02': (4, 0, 14), 'head': (8, 0, 10),
            'upperarm01.R': (10, 0, 80), 'lowerarm01.R': (140, 0, 0), 'upperarm01.L': (0, 0, -70), 'lowerarm01.L': (0, 0, 0)})},
          'props': ['chair'], 'yaw': -88, 'pitch': 4, 'g': 'clavicle.L', 'focus': ('neck01', 0.75)},
 'psoas': {'a': {'orient': STAND, 'bones': M(AD, {'upperleg01.R': (-88, 0, 0), 'lowerleg01.R': (88, 0, 0), 'upperleg01.L': (2, 0, 0), 'lowerleg01.L': (92, 0, 0)}, both('upperarm01', -10, 0, -50), both('lowerarm01', 60))},
           'b': {'orient': STAND, 'bones': M(AD, {'upperleg01.R': (-72, 0, 0), 'lowerleg01.R': (76, 0, 0), 'upperleg01.L': (20, 0, 0), 'lowerleg01.L': (92, 0, 0), 'spine04': (-4, 0, 0)}, both('upperarm01', -10, 0, -50), both('lowerarm01', 60))},
           'props': ['mat'], 'yaw': -6, 'g': 'upperleg01.L'},
 'nino': {'a': {'orient': PRO, 'tilt': -6, 'bones': M(both('upperleg01', -125), both('lowerleg01', 150), both('upperarm01', 165, 0, -12), STR, {'spine03': (12, 0, 0), 'spine02': (10, 0, 0)})},
          'b': {'orient': PRO, 'tilt': -6, 'bones': M(both('upperleg01', -125), both('lowerleg01', 150), both('upperarm01', 165, 0, -12), STR, {'spine03': (18, 0, 0), 'spine02': (16, 0, 0), 'spine01': (6, 0, 0)})},
          'props': ['mat'], 'yaw': -10, 'g': 'spine01'},
 'gato': {'a': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, both('upperarm01', 92, 0, -6), {'spine03': (6, 0, 0), 'spine02': (5, 0, 0), 'spine01': (4, 0, 0), 'neck01': (16, 0, 0)})},
          'b': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, both('upperarm01', 68, 0, -6), {'spine03': (-6, 0, 0), 'spine02': (-6, 0, 0), 'spine01': (-4, 0, 0), 'neck01': (-16, 0, 0)})}, 'props': ['mat'], 'yaw': -6},
 'birddog': {'a': {'orient': PRO, 'tilt': QT, 'bones': Q2},
             'b': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, {'upperleg01.L': (16, 0, 0), 'lowerleg01.L': (2, 0, 0), 'foot.L': (0, 0, 0), 'upperarm01.R': (176, 0, 6)})}, 'props': ['mat'], 'yaw': -14, 'g': 'pelvis.L'},
 'foam': {'a': {'orient': SUP, 'tilt': 5, 'bones': M(KB, both('upperarm01', 150, 0, -25), both('lowerarm01', 130), {'spine04': (8, 0, 0)})},
          'b': {'orient': SUP, 'tilt': 5, 'bones': M(KB, both('upperarm01', 150, 0, -25), both('lowerarm01', 130), {'spine04': (-16, 0, 0), 'spine05': (-8, 0, 0)})},
          'props': ['mat', 'roller'], 'yaw': -8, 'g': 'spine04'},
 'almeja': {'a': {'orient': SIDE, 'bones': M(AD, both('upperleg01', -50), both('lowerleg01', 85))},
            'b': {'orient': SIDE, 'bones': M(AD, both('upperleg01', -50), both('lowerleg01', 85), {'upperleg01.R': (-50, 0, -40)})}, 'props': ['mat'], 'pitch': 30, 'g': 'pelvis.R'},
 'pared_test': {'a': {'orient': STAND, 'bones': AD}, 'props': ['wall_back'], 'yaw': -72},
 'thomas': {'a': {'orient': SUP, 'bones': M(AD, {'upperleg01.R': (-125, 0, 0), 'lowerleg01.R': (130, 0, 0), 'upperleg01.L': (14, 0, 0), 'lowerleg01.L': (80, 0, 0)}, both('upperarm01', 70, 0, -20), both('lowerarm01', 80))},
            'props': ['table'], 'yaw': -8, 'g': 'upperleg01.L'},
 'pecmin': {'a': {'orient': SUP, 'bones': AD}, 'props': ['mat'], 'yaw': -60, 'g': 'shoulder01.L'},
 'sentado': {'a': {'orient': STAND, 'bones': SIT}, 'props': ['chair'], 'g': 'spine02'},
}


def body_pts(objs):
    return mesh_points(objs)


def extra_static(kinds, rig, pts):
    made = []
    ys = [p.y for p in pts]
    xs = [p.x for p in pts]
    zs = [p.z for p in pts]
    gray = (0.80, 0.82, 0.83, 1)
    if 'wall_back' in kinds:
        made.append(box('wall', (1.4, 0.06, 2.3), (0, max(ys) + 0.04, 1.15), gray))
    if 'wall_front' in kinds:
        made.append(box('wall', (1.4, 0.06, 2.3), (0, min(ys) - 0.04, 1.15), gray))
    if 'wall_feet' in kinds:
        f = bone_world(rig, 'foot.L')
        h = bone_world(rig, 'head')
        y = (max(ys) + 0.03) if f.y > h.y else (min(ys) - 0.03)
        made.append(box('wall', (1.4, 0.06, 1.4), (0, y, 0.7), gray))
    if 'door' in kinds:
        w = bone_world(rig, 'wrist.R')
        made.append(box('door', (0.09, 0.09, 2.2), (w.x + 0.06, w.y + 0.07, 1.1), (0.75, 0.6, 0.45, 1)))
    if 'roller' in kinds:
        s = bone_world(rig, 'spine04')
        made.append(cyl('roller', 0.075, 0.6, (s.x, s.y, 0.075), (0.9, 0.5, 0.13, 1)))
    if 'table' in kinds:
        r = bone_world(rig, 'root')
        hd = bone_world(rig, 'head')
        top = r.z - 0.11
        y0, y1 = min(hd.y, r.y), max(hd.y, r.y)
        ext = 0.25 if hd.y < r.y else -0.25
        made.append(box('table', (0.7, (y1 - y0) + 0.45, 0.06), (0, (y0 + y1) / 2 - ext * 0.3, top - 0.03), (0.62, 0.64, 0.66, 1)))
        for dy in (y0 + 0.05, y1 - 0.05):
            made.append(box('tleg', (0.05, 0.05, top - 0.06), (0, dy, (top - 0.06) / 2), (0.5, 0.52, 0.55, 1)))
    return made


ANCH = {}


def band_props(kinds, rig, first):
    made = []
    for k, dz in (('band_mid', 0.0), ('band_high', 0.35)):
        if k not in kinds:
            continue
        hm = hands(rig)
        if first:
            ANCH[k] = Vector((hm.x, hm.y - 0.55, hm.z + dz))
            continue
        a = ANCH[k]
        made.append(box('post', (0.08, 0.08, a.z + 0.2), (a.x, a.y - 0.04, (a.z + 0.2) / 2), (0.55, 0.57, 0.6, 1)))
        for side in ('wrist.L', 'wrist.R'):
            w = bone_world(rig, side)
            v = w - a
            o = cyl('band', 0.008, v.length, a + v / 2, (0.9, 0.5, 0.13, 1), rot=(0, 0, 0))
            o.rotation_mode = 'QUATERNION'
            o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(v.normalized())
            made.append(o)
    return made


def main():
    os.makedirs(OUT, exist_ok=True)
    human, rig = build_human()
    objs = [o for o in bpy.data.objects if o.type == 'MESH']
    cam = setup_scene()
    meta = {}
    for pid, P in POSES.items():
        if ONLY and pid not in ONLY:
            continue
        cam.rotation_euler = (D(90 - P.get('pitch', PITCH)), 0, D(90 + P.get('yaw', YAW)))
        bpy.context.view_layer.update()
        a = P['a']
        b = P.get('b', a)
        n = FRAMES if 'b' in P else 1
        poses = [lerp_pose(a, b, i / (n - 1)) if n > 1 else a for i in range(n)]
        R = cam.rotation_euler.to_matrix()
        Rt = R.transposed()
        kinds = P.get('props', [])
        us, vs, ys = [], [], []
        set_pose(rig, poses[0])
        snap_to_floor(rig, objs)
        pts0 = body_pts(objs)
        band_props(kinds, rig, True)
        fixed = static_props(kinds, rig, [p.y for p in pts0]) + extra_static(kinds, rig, pts0)
        for ps in poses:
            set_pose(rig, ps)
            snap_to_floor(rig, objs)
            fc = P.get('focus')
            for p in mesh_points(objs):
                if fc and (p - bone_world(rig, fc[0])).length > fc[1]:
                    continue
                q = Rt @ p
                us.append(q.x); vs.append(q.y); ys.append(p.y)
        for k in ANCH:
            if k in kinds:
                q = Rt @ ANCH[k]
                us.append(q.x); vs.append(q.y)
        cu, cv = (min(us) + max(us)) / 2, (min(vs) + max(vs)) / 2
        span = max(max(us) - min(us), (max(vs) - min(vs)) * W / H) * 1.12
        cam.data.ortho_scale = span
        cam.location = R @ Vector((cu, cv, 20))
        gl = []
        for i, ps in enumerate(poses):
            set_pose(rig, ps)
            snap_to_floor(rig, objs)
            moving = band_props(kinds, rig, False)
            f = os.path.join(OUT, f'{pid}_{SEX}_{i}.png')
            bpy.context.scene.render.filepath = f
            bpy.ops.render.render(write_still=True)
            clear(moving)
            g = P.get('g')
            if g:
                c = world_to_camera_view(bpy.context.scene, cam, bone_world(rig, g))
                gl.append([round(c.x, 3), round(1 - c.y, 3)])
        clear(fixed)
        meta[pid] = {'n': n, 'pelvis': gl}
        print('RENDER', pid, n, flush=True)
    with open(os.path.join(OUT, f'meta_{SEX}.json'), 'w') as fh:
        json.dump(meta, fh)


main()
