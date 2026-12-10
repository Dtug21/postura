"""Figuras 3D de Postura y Respiración (Blender + MPFB, persona CC0). Base: generador de Piso Pélvico.
Uso:  blender -b --python tools/render_postura.py -- <carpeta_salida> h [ids...]
      FRAMES=3 para una revisión rápida (inicio, mitad y final).
Cada pose: a (inicio), m (intermedia, opcional), b (final), props, yaw/pitch de cámara,
g = hueso (o tupla de huesos, se promedia) donde va el brillo del músculo que trabaja.
Ojo con la columna del esqueleto: spine05 y spine04 = lumbar, spine03 = transición, spine02 y spine01 = dorsal (espalda alta)."""
import os
os.environ.setdefault('FRAMES', '17')
_base = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'render_base.py')
exec(compile(open(_base, encoding='utf-8').read(), _base, 'exec'))

LIE = M(AD, KB)
Q2 = M(QUAD, both('upperleg01', -76), both('lowerleg01', 100), both('foot', 40), both('upperarm01', 80, 0, -6))   # cuatro apoyos, manos y rodillas al suelo
QT = -14


def arms(x, y, z, el, ex=0):
    return {'upperarm01.L': (x, y, z), 'upperarm01.R': (x, -y, -z), 'lowerarm01.L': (el, ex, 0), 'lowerarm01.R': (el, -ex, 0)}


def sp(*v):
    """Curva de columna: valores para spine05 (lumbar baja) … spine01 (dorsal alta)."""
    return {n: (a, 0, 0) for n, a in zip(('spine05', 'spine04', 'spine03', 'spine02', 'spine01'), v)}


HANDS_BODY = {'upperarm01.L': (10, 70, -20), 'lowerarm01.L': (125, 0, 0), 'upperarm01.R': (10, -70, 20), 'lowerarm01.R': (95, 0, 0)}   # brazo rotado hacia adentro: mano izq. en el pecho, der. en el abdomen   # una mano en el pecho, otra en el abdomen
TUCK = {'neck01': (-18, 0, 0), 'neck02': (-8, 0, 0), 'head': (48, 0, 0)}

POSES = {
 # --- Cuello ---
 'chin': {'a': {'orient': SUP, 'bones': M(LIE, {'head': (6, 0, 0)})}, 'b': {'orient': SUP, 'bones': M(LIE, TUCK)},
          'props': ['mat'], 'yaw': -4, 'pitch': 4, 'g': 'neck02', 'focus': ('neck02', 0.42)},
 'chinlift': {'a': {'orient': SUP, 'bones': M(LIE, TUCK)}, 'b': {'orient': SUP, 'bones': M(LIE, {'neck01': (14, 0, 0), 'neck02': (0, 0, 0), 'head': (44, 0, 0)})},
              'props': ['mat'], 'yaw': -4, 'pitch': 4, 'g': 'neck02', 'focus': ('neck02', 0.45)},
 # --- Respiración ---
 'resp': {'a': {'orient': SUP, 'bones': M(KB, HANDS_BODY)}, 'b': {'orient': SUP, 'bones': M(KB, HANDS_BODY, sp(0, -3, -5, -3, 0))},
          'props': ['mat'], 'yaw': -10, 'pitch': 12, 'g': 'spine03'},
 'resp90': {'a': {'orient': SUP, 'bones': M(TABLE, HANDS_BODY)}, 'b': {'orient': SUP, 'bones': M(TABLE, HANDS_BODY, sp(0, -3, -5, -3, 0))},
            'props': ['mat', 'wall_feet'], 'yaw': -6, 'pitch': 14, 'g': 'spine03'},
 'sentado': {'a': {'orient': STAND, 'bones': M(SIT, both('lowerarm01', 40))}, 'props': ['chair'], 'yaw': -14, 'g': 'spine03'},
 # --- Escápulas ---
 'pared': {'a': {'orient': STAND, 'bones': arms(0, -90, 35, 95)}, 'm': {'orient': STAND, 'bones': arms(0, -90, 62, 55)},
           'b': {'orient': STAND, 'bones': arms(0, -90, 85, 15)}, 'props': ['mat', 'wall_back'], 'yaw': -82},
 'ytw': {'a': {'orient': PRO, 'bones': M(both('upperarm01', 160, 0, -35), STR)},
         'b': {'orient': PRO, 'bones': M(both('upperarm01', 186, 0, -35), STR, sp(0, 0, -3, -4, -4), {'neck01': (-4, 0, 0)})},
         'props': ['mat'], 'yaw': -12, 'pitch': 8, 'g': 'spine01'},
 'serrato': {'a': {'orient': (22, 0, 0), 'bones': M(both('upperarm01', 66, 0, -28), STR)},
             'm': {'orient': (30, 0, 0), 'bones': M(both('upperarm01', 40, 0, -40), both('lowerarm01', 105))},
             'b': {'orient': (22, 0, 0), 'bones': M(both('upperarm01', 70, 0, -26), STR, sp(0, 0, 4, 9, 8))},
             'props': ['mat', 'wall_hands'], 'yaw': 30, 'pitch': 10, 'g': 'breast.R'},
 'serratoq': {'a': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, sp(0, 0, -2, -4, -4), both('upperarm01', 70, 0, -6))},
              'b': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, sp(0, 0, 5, 10, 10), both('upperarm01', 105, 0, -6))},
              'props': ['mat'], 'yaw': -6, 'g': 'breast.L', 'plant': 1},
 'remo': {'a': {'orient': STAND, 'bones': M(both('upperarm01', 80, 0, -8), STR)}, 'b': {'orient': STAND, 'bones': M(both('upperarm01', -25, 0, -22), both('lowerarm01', 100))},
          'props': ['mat', 'band_mid'], 'yaw': 32, 'g': 'spine01'},
 'facepull': {'a': {'orient': STAND, 'bones': M(both('upperarm01', 100, 0, -8), STR)}, 'b': {'orient': STAND, 'bones': M(both('upperarm01', 40, 60, 40), both('lowerarm01', 110))},
              'props': ['mat', 'band_high'], 'yaw': 32, 'g': 'spine01'},
 # --- Glúteo y abdomen ---
 'puente': {'a': {'orient': SUP, 'bones': LIE}, 'b': {'orient': (-116, 0, 0), 'bones': M(AD, both('upperleg01', -2), both('lowerleg01', 112))},
            'props': ['mat'], 'g': 'pelvis.L'},
 'puente1': {'a': {'orient': SUP, 'bones': M(LIE, {'upperleg01.L': (-80, 0, 0), 'lowerleg01.L': (8, 0, 0)})},
             'b': {'orient': (-114, 0, 0), 'bones': M(AD, {'upperleg01.R': (-4, 0, 0), 'lowerleg01.R': (112, 0, 0), 'upperleg01.L': (-6, 0, 0), 'lowerleg01.L': (2, 0, 0)})},
             'props': ['mat'], 'g': 'pelvis.R'},
 'deadbug': {'a': {'orient': SUP, 'bones': M(TABLE, both('upperarm01', 92, 0, -8), STR)},
             'b': {'orient': SUP, 'bones': M(TABLE, both('upperarm01', 92, 0, -8), STR, {'upperleg01.L': (-12, 0, 0), 'lowerleg01.L': (4, 0, 0), 'upperarm01.R': (172, 0, 8)})},
             'props': ['mat'], 'g': 'spine04'},
 'birddog': {'a': {'orient': PRO, 'tilt': QT, 'bones': Q2},
             'b': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, {'upperleg01.L': (16, 0, 0), 'lowerleg01.L': (2, 0, 0), 'foot.L': (0, 0, 0), 'upperarm01.R': (158, 0, 6)})},
             'props': ['mat'], 'yaw': -14, 'g': 'pelvis.L', 'plant': 1},
 'plancha': {'a': {'orient': (82, 0, 0), 'bones': M(both('upperarm01', 88, 0, -10), both('lowerarm01', 92), {'neck01': (-12, 0, 0)})},
             'b': {'orient': (82, 0, 0), 'bones': M(both('upperarm01', 88, 0, -10), both('lowerarm01', 92), {'neck01': (-12, 0, 0)}, sp(-2, -2, 0, 0, 0))},
             'props': ['mat'], 'yaw': -10, 'g': 'spine04'},
 'lateral': {'a': {'orient': SIDE, 'bones': M(both('upperleg01', 0, 0, 6), {'upperarm01.L': (0, 0, 42), 'lowerarm01.L': (95, 0, 0), 'upperarm01.R': (-15, 0, 40), 'lowerarm01.R': (-40, 0, 0)})},
             'b': {'orient': SIDE, 'tilt': 20, 'bones': M(both('upperleg01', 0, 0, 6), {'upperarm01.L': (0, 0, 62), 'lowerarm01.L': (95, 0, 0), 'upperarm01.R': (-15, 0, 40), 'lowerarm01.R': (-40, 0, 0)})},
             'props': ['mat'], 'pitch': 14, 'g': 'spine04'},
 'almeja': {'a': {'orient': SIDE, 'bones': M(AD, both('upperleg01', -50), both('lowerleg01', 85))},
            'b': {'orient': SIDE, 'bones': M(AD, both('upperleg01', -50), both('lowerleg01', 85), {'upperleg01.R': (-50, 38, 0)})}, 'props': ['mat'], 'pitch': 30, 'g': 'pelvis.R'},
 'rumano': {'a': {'orient': STAND, 'bones': M(both('upperarm01', 0, 0, -48), STR, both('lowerleg01', 6))},
            'b': {'orient': (58, 0, 0), 'bones': M(both('upperarm01', 58, 0, -48), STR, both('upperleg01', -58), both('lowerleg01', 16))},
            'props': ['db2', 'mat'], 'yaw': -14, 'g': 'pelvis.L'},
 # --- Soltar ---
 'pect': {'a': {'orient': STAND, 'bones': M({'upperarm01.L': (-15, 0, -40), 'lowerarm01.L': (-40, 0, 0), 'upperarm01.R': (0, 90, -50), 'lowerarm01.R': (90, 0, 0)})},
          'b': {'orient': (6, 0, 0), 'bones': M({'upperarm01.L': (-15, 0, -40), 'lowerarm01.L': (-40, 0, 0), 'upperarm01.R': (-38, 90, -50), 'lowerarm01.R': (90, 0, 0),
                                              'upperleg01.L': (-32, 0, 0), 'lowerleg01.L': (28, 0, 0), 'upperleg01.R': (14, 0, 0)})},
          'props': ['mat', 'door'], 'pin': 'wrist.R', 'yaw': -112, 'pitch': 30, 'g': ('breast.R', 'shoulder01.R')},
 'trap': {'a': {'orient': STAND, 'bones': M(SIT)}, 'b': {'orient': STAND, 'bones': M(SIT, {'neck01': (6, 0, 22), 'neck02': (4, 0, 14), 'head': (8, 0, 10),
            'upperarm01.R': (10, 0, 80), 'lowerarm01.R': (140, 0, 0), 'upperarm01.L': (0, 0, -70), 'lowerarm01.L': (0, 0, 0)})},
          'props': ['chair'], 'yaw': -88, 'pitch': 4, 'g': ('neck02', 'shoulder01.L'), 'focus': ('neck01', 0.75)},
 'psoas': {'a': {'orient': STAND, 'bones': M(AD, {'upperleg01.R': (-88, 0, 0), 'lowerleg01.R': (88, 0, 0), 'upperleg01.L': (2, 0, 0), 'lowerleg01.L': (92, 0, 0)})},
           'b': {'orient': STAND, 'bones': M(AD, {'upperleg01.R': (-72, 0, 0), 'lowerleg01.R': (76, 0, 0), 'upperleg01.L': (20, 0, 0), 'lowerleg01.L': (92, 0, 0), 'spine05': (-3, 0, 0)})},
           'props': ['mat'], 'yaw': -6, 'g': 'upperleg01.L'},
 'nino': {'a': {'orient': PRO, 'tilt': -6, 'bones': M(both('upperleg01', -100), both('lowerleg01', 120), both('upperarm01', 135, 0, -12), STR, sp(2, 3, 4, 3, 1))},
          'b': {'orient': PRO, 'tilt': -6, 'bones': M(both('upperleg01', -135), both('lowerleg01', 160), both('upperarm01', 150, 0, -12), STR, sp(8, 10, 12, 8, 2), {'neck01': (10, 0, 0)})},
          'props': ['mat'], 'yaw': -10, 'g': 'spine04', 'plant': 1},
 'gato': {'a': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, sp(4, 6, 8, 7, 4), both('upperarm01', 98, 0, -6), {'neck01': (18, 0, 0), 'head': (10, 0, 0)})},
          'b': {'orient': PRO, 'tilt': QT, 'bones': M(Q2, sp(-6, -9, -9, -6, -2), both('upperarm01', 52, 0, -6), {'neck01': (-16, 0, 0), 'head': (-8, 0, 0)})},
          'props': ['mat'], 'yaw': -6, 'plant': 1},
 'foam': {'a': {'orient': SUP, 'tilt': 5, 'bones': M(KB, both('upperarm01', 150, 0, -25), both('lowerarm01', 130), sp(0, 0, 2, 6, 6))},
          'b': {'orient': SUP, 'tilt': 5, 'bones': M(KB, both('upperarm01', 150, 0, -25), both('lowerarm01', 130), sp(0, 0, -4, -14, -12))},
          'props': ['mat', 'roller'], 'yaw': -8, 'g': 'spine02'},
 # --- Pruebas ---
 'pared_test': {'a': {'orient': STAND, 'bones': AD}, 'props': ['mat', 'wall_back'], 'yaw': -4, 'g': 'neck02'},
 'thomas': {'a': {'orient': SUP, 'bones': M(AD, {'upperleg01.R': (-125, 0, 0), 'lowerleg01.R': (130, 0, 0), 'upperleg01.L': (14, 0, 0), 'lowerleg01.L': (80, 0, 0)}, both('upperarm01', 62, 0, -22), both('lowerarm01', 58))},
            'props': ['table'], 'yaw': -4, 'g': 'upperleg01.L'},
 'pecmin': {'a': {'orient': SUP, 'bones': AD}, 'props': ['mat'], 'yaw': -4, 'pitch': 4, 'g': 'shoulder01.L', 'focus': ('neck01', 0.7)},
}


def extra_static(kinds, rig, pts):
    made = []
    ys = [p.y for p in pts]
    gray = (0.90, 0.91, 0.91, 1)
    if 'wall_back' in kinds:
        made.append(box('wall', (1.4, 0.06, 2.3), (0, max(ys) + 0.04, 1.15), gray))
    if 'wall_front' in kinds:
        made.append(box('wall', (1.4, 0.06, 2.3), (0, min(ys) - 0.04, 1.15), gray))
    if 'wall_hands' in kinds:
        y = min(bone_world(rig, 'wrist.L').y, bone_world(rig, 'wrist.R').y) - 0.06
        made.append(box('wall', (1.4, 0.06, 2.3), (0, y, 1.15), gray))
    if 'wall_feet' in kinds:
        f = bone_world(rig, 'foot.L')
        h = bone_world(rig, 'head')
        y = (max(ys) + 0.03) if f.y > h.y else (min(ys) - 0.03)
        made.append(box('wall', (1.4, 0.06, 1.0), (0, y, 0.5), gray))
    if 'door' in kinds:
        w = bone_world(rig, 'wrist.R')
        wood = (0.75, 0.6, 0.45, 1)
        x1 = w.x + 0.06
        rx = bone_world(rig, 'root').x
        x2 = rx - (1 if x1 > rx else -1) * max(abs(x1 - rx), 0.45)          # el otro lado del marco (puerta de ~85 cm o más)
        for x in (x1, x2):
            made.append(box('door', (0.09, 0.09, 2.1), (x, w.y + 0.07, 1.05), wood))
        made.append(box('dintel', (abs(x1 - x2) + 0.09, 0.09, 0.09), ((x1 + x2) / 2, w.y + 0.07, 2.12), wood))
    if 'roller' in kinds:
        s = bone_world(rig, 'spine02')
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
    if 'db2' in kinds and not first:
        for side in ('wrist.L', 'wrist.R'):
            c = bone_world(rig, side)
            c = c + (bone_world(rig, side.replace('wrist', 'finger3-1')) - c) * 0.6
            made.append(cyl('db', 0.016, 0.16, c, PROP_COL['bar']))
            for dx in (-0.07, 0.07):
                made.append(cyl('dbw', 0.045, 0.04, c + Vector((dx, 0, 0)), PROP_COL['weight']))
    return made


def glow_point(rig, g):
    if isinstance(g, tuple):
        v = Vector((0, 0, 0))
        for b in g:
            v += bone_world(rig, b)
        return v / len(g)
    return bone_world(rig, g)


def low_near(pts, rig, names, r=0.13):
    cs = [bone_world(rig, n) for n in names]
    zs = [p.z for p in pts if any((p - c).length < r for c in cs)]
    return min(zs) if zs else None


def plant(rig, objs, ps):
    """Busca la inclinación (tilt) que deja manos y rodillas al mismo nivel del suelo."""
    if '_planted' in ps:
        return
    def f(t):
        ps['tilt'] = t
        set_pose(rig, ps)
        bpy.context.view_layer.update()
        pts = mesh_points(objs)
        return low_near(pts, rig, ['finger3-1.L', 'finger3-1.R', 'wrist.L', 'wrist.R']) - min(low_near(pts, rig, ['lowerleg01.L', 'lowerleg01.R']), low_near(pts, rig, ['foot.L', 'foot.R'], 0.2))
    t0 = ps.get('tilt', 0)
    lo, hi = t0 - 35, t0 + 35
    flo, fhi = f(lo), f(hi)
    if flo * fhi > 0:
        ps['tilt'] = lo if abs(flo) < abs(fhi) else hi
    else:
        for _ in range(14):
            mid = (lo + hi) / 2
            fm = f(mid)
            if fm * flo > 0:
                lo, flo = mid, fm
            else:
                hi = mid
        ps['tilt'] = (lo + hi) / 2
    ps['_planted'] = 1
    set_pose(rig, ps)


PIN = {}


def pose_at(rig, objs, ps, P):
    set_pose(rig, ps)
    if P.get('plant'):
        plant(rig, objs, ps)
    if P.get('pin'):
        bpy.context.view_layer.update()
        w = bone_world(rig, P['pin'])
        if 'xy' not in ps:
            if not PIN.get('set'):
                PIN['xy'] = (w.x, w.y); PIN['set'] = 1
            ps['xy'] = (PIN['xy'][0] - w.x, PIN['xy'][1] - w.y)
        rig.location.x += ps['xy'][0]; rig.location.y += ps['xy'][1]
    snap_to_floor(rig, objs)


def realism(objs):
    """Cuerpo suavizado y más muestras de render."""
    for o in objs:
        m = o.modifiers.new('suave', 'SUBSURF')
        m.levels, m.render_levels = 0, 1
        for p in o.data.polygons:
            p.use_smooth = True
    scn = bpy.context.scene
    scn.eevee.taa_render_samples = 80


def main():
    os.makedirs(OUT, exist_ok=True)
    human, rig = build_human()
    objs = [o for o in bpy.data.objects if o.type == 'MESH']
    cam = setup_scene()
    realism(objs)
    meta = {}
    for pid, P in POSES.items():
        if ONLY and pid not in ONLY:
            continue
        cam.rotation_euler = (D(90 - P.get('pitch', PITCH)), 0, D(90 + P.get('yaw', YAW)))
        bpy.context.view_layer.update()
        a = P['a']
        b = P.get('b', a)
        n = FRAMES if 'b' in P else 1
        if 'm' in P and n > 1:
            mid = P['m']
            poses = [lerp_pose(a, mid, 2 * i / (n - 1)) if i <= (n - 1) / 2 else lerp_pose(mid, b, 2 * i / (n - 1) - 1) for i in range(n)]
        else:
            poses = [lerp_pose(a, b, i / (n - 1)) if n > 1 else a for i in range(n)]
        R = cam.rotation_euler.to_matrix()
        Rt = R.transposed()
        kinds = P.get('props', [])
        PIN.clear()
        us, vs = [], []
        pose_at(rig, objs, poses[0], P)
        pts0 = mesh_points(objs)
        band_props(kinds, rig, True)
        fixed = static_props(kinds, rig, [p.y for p in pts0]) + extra_static(kinds, rig, pts0)
        for ps in poses:
            pose_at(rig, objs, ps, P)
            fc = P.get('focus')
            for p in mesh_points(objs):
                if fc and (p - bone_world(rig, fc[0])).length > fc[1]:
                    continue
                q = Rt @ p
                us.append(q.x); vs.append(q.y)
        for k in ANCH:
            if k in kinds:
                q = Rt @ ANCH[k]
                us.append(q.x); vs.append(q.y)
        cu, cv = (min(us) + max(us)) / 2, (min(vs) + max(vs)) / 2
        span = max(max(us) - min(us), (max(vs) - min(vs)) * W / H) * 1.14
        cam.data.ortho_scale = span
        cam.location = R @ Vector((cu, cv, 20))
        gl = []
        for i, ps in enumerate(poses):
            pose_at(rig, objs, ps, P)
            moving = band_props(kinds, rig, False)
            f = os.path.join(OUT, f'{pid}_{SEX}_{i}.png')
            bpy.context.scene.render.filepath = f
            bpy.ops.render.render(write_still=True)
            clear(moving)
            g = P.get('g')
            if g:
                c = world_to_camera_view(bpy.context.scene, cam, glow_point(rig, g))
                gl.append([round(c.x, 3), round(1 - c.y, 3)])
        clear(fixed)
        meta[pid] = {'n': n, 'pelvis': gl}
        print('RENDER', pid, n, flush=True)
    with open(os.path.join(OUT, f'meta_{SEX}.json'), 'w') as fh:
        json.dump(meta, fh)


if os.environ.get('EXTRA'):
    exec(open(os.environ['EXTRA'], encoding='utf-8').read())
main()
