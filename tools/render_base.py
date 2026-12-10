"""Genera las figuras de los ejercicios con Blender + MPFB (persona 3D libre, CC0).

Uso:  blender -b --python tools/render_figs.py -- <carpeta_salida> <sexo h|m> [ids...]
Cada ejercicio se renderiza en N cuadros (inicio -> final) con la misma cámara,
y se guarda como tira WebP (un cuadro al lado del otro) + un JSON con la posición
de la pelvis en cada cuadro (para el brillo del piso pélvico en la app).
"""
import bpy, sys, os, math, json
from mathutils import Vector, Euler, Matrix
from bl_ext.blender_org.mpfb.services.humanservice import HumanService
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[sys.argv.index('--') + 1:]
OUT, SEX = argv[0], argv[1]
ONLY = set(argv[2:])
FRAMES = int(os.environ.get('FRAMES', 13))
W, H = 1080, 720
ASSETS = os.environ.get('MPFB_ASSETS', '')
YAW, PITCH = -24, 9   # cámara de tres cuartos, un poco desde arriba

D = math.radians
AD = {'upperarm01.L': (-15, 0, -40), 'upperarm01.R': (-15, 0, 40), 'lowerarm01.L': (-40, 0, 0), 'lowerarm01.R': (-40, 0, 0)}          # brazos a los lados
KB = {'upperleg01.L': (-55, 0, 0), 'upperleg01.R': (-55, 0, 0), 'lowerleg01.L': (105, 0, 0), 'lowerleg01.R': (105, 0, 0)}  # rodillas dobladas


def M(*ds):
    r = {}
    for d in ds:
        r.update(d)
    return r


def both(bone, x=0, y=0, z=0, zr=None):
    """Misma rotación en ambos lados (la abducción Z va con signo opuesto)."""
    return {bone + '.L': (x, y, z), bone + '.R': (x, y, -z if zr is None else zr)}


STR = {'lowerarm01.L': (0, 0, 0), 'lowerarm01.R': (0, 0, 0)}       # codos rectos
TABLE = M(both('upperleg01', -90), both('lowerleg01', 90))           # piernas en mesa (90/90)
QUAD = M(both('upperleg01', -90), both('lowerleg01', 90), both('upperarm01', 80, 0, -6), STR)  # cuatro apoyos
SIT = M(both('upperleg01', -90), both('lowerleg01', 90), both('upperarm01', 14, 0, -40), both('lowerarm01', 12))   # manos sobre los muslos
SUP, PRO, SIDE = (-90, 0, 0), (90, 0, 0), (-90, 90, 0)
STAND = (0, 0, 0)

#@@POSES@@
COL = {'eyes': (0.15, 0.12, 0.1, 1), 'skin': (0.86, 0.69, 0.58, 1), 'shirt': (0.05, 0.61, 0.56, 1), 'pants': (0.13, 0.17, 0.20, 1), 'shoes': (0.92, 0.92, 0.92, 1), 'hair': (0.16, 0.11, 0.08, 1)}


DATA = os.path.join(os.environ['APPDATA'], 'Blender Foundation', 'Blender', '5.2', 'extensions', '.user', 'blender_org', 'mpfb', 'data')
OUTFIT = {
    'h': [('clothes', 'elvs_crude_t-shirt_male', 'shirt'), ('clothes', 'cortu_jeans_shorts', 'pants'), ('clothes', 'shoes01', 'shoes'),
          ('hair', 'short02', 'hair'), ('eyebrows', 'eyebrow001', 'hair'), ('eyes', 'low-poly', 'eyes')],
    'm': [('clothes', 'female_sportsuit01', 'shirt'), ('clothes', 'shoes01', 'shoes'),
          ('hair', 'ponytail01', 'hair'), ('eyebrows', 'eyebrow002', 'hair'), ('eyes', 'low-poly', 'eyes')],
}
TYPES = {'clothes': 'Clothes', 'hair': 'Hair', 'eyebrows': 'Eyebrows', 'eyes': 'Eyes'}


def find_mhclo(kind, name):
    d = os.path.join(DATA, kind, name)
    for f in os.listdir(d):
        if f.endswith('.mhclo'):
            return os.path.join(d, f)
    raise FileNotFoundError(d)


def material(name, col, rough=0.6, sss=0.0, sheen=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = col
    b.inputs['Roughness'].default_value = rough
    if sss and 'Subsurface Weight' in b.inputs:
        b.inputs['Subsurface Weight'].default_value = sss
        b.inputs['Subsurface Radius'].default_value = (0.9, 0.45, 0.3)
    if sheen and 'Sheen Weight' in b.inputs:
        b.inputs['Sheen Weight'].default_value = sheen
    return m


def paint(o, col_key):
    rough = {'skin': 0.48, 'hair': 0.42, 'eyes': 0.2, 'shoes': 0.55}.get(col_key, 0.78)
    m = material('m_' + col_key, COL.get(col_key, (0.1, 0.1, 0.1, 1)), rough, 0.12 if col_key == 'skin' else 0.0, 0.3 if col_key in ('shirt', 'pants') else 0.0)
    o.data.materials.clear()
    o.data.materials.append(m)


def build_human():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    macro = {"gender": 1.0 if SEX == 'h' else 0.0, "age": 0.5, "muscle": 0.6, "weight": 0.45, "height": 0.5,
             "proportions": 0.5, "cupsize": 0.5, "firmness": 0.5, "race": {"african": 0.2, "asian": 0.2, "caucasian": 0.6}}
    human = HumanService.create_human(macro_detail_dict=macro)
    rig = HumanService.add_builtin_rig(human, "default")
    human.color = COL['skin']
    paint(human, 'skin')
    for kind, name, col in OUTFIT[SEX]:
        before = set(bpy.data.objects)
        try:
            HumanService.add_mhclo_asset(find_mhclo(kind, name), human, asset_type=TYPES[kind], subdiv_levels=0)
        except Exception as e:
            print('ASSET FAIL', kind, name, e)
            continue
        for o in set(bpy.data.objects) - before:
            o.color = COL.get(col, (0.1, 0.1, 0.1, 1))
            if o.type == 'MESH':
                paint(o, col)
    return human, rig


def set_pose(rig, pose):
    for pb in rig.pose.bones:
        pb.rotation_mode = 'XYZ'
        pb.rotation_euler = (0, 0, 0)
    for b, (x, y, z) in pose['bones'].items():
        if b in rig.pose.bones:
            rig.pose.bones[b].rotation_euler = (D(x), D(y), D(z))
    rot = Euler([D(v) for v in pose['orient']]).to_matrix().to_4x4()
    if pose.get('tilt'):
        rot = Matrix.Rotation(D(pose['tilt']), 4, 'X') @ rot
    rig.matrix_world = rot


def lerp_pose(a, b, t):
    keys = set(a['bones']) | set(b['bones'])
    bones = {k: tuple(a['bones'].get(k, (0, 0, 0))[i] + (b['bones'].get(k, (0, 0, 0))[i] - a['bones'].get(k, (0, 0, 0))[i]) * t for i in range(3)) for k in keys}
    orient = tuple(a['orient'][i] + (b['orient'][i] - a['orient'][i]) * t for i in range(3))
    tilt = a.get('tilt', 0) + (b.get('tilt', 0) - a.get('tilt', 0)) * t
    return {'bones': bones, 'orient': orient, 'tilt': tilt}


def mesh_points(objs):
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for o in objs:
        ev = o.evaluated_get(dg)
        me = ev.to_mesh()
        mw = ev.matrix_world
        vs = me.vertices
        pts += [mw @ vs[i].co for i in range(0, len(vs), 7)]
        ev.to_mesh_clear()
    return pts


def snap_to_floor(rig, objs):
    bpy.context.view_layer.update()
    z = min(p.z for p in mesh_points(objs))
    rig.location.z -= z
    bpy.context.view_layer.update()


def setup_scene():
    scn = bpy.context.scene
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    scn.collection.objects.link(cam)
    cam.data.type = 'ORTHO'
    cam.rotation_euler = (D(90 - PITCH), 0, D(90 + YAW))
    scn.camera = cam
    scn.render.engine = 'BLENDER_EEVEE'
    ev = scn.eevee
    ev.taa_render_samples = 64
    ev.use_shadows = True
    ev.shadow_ray_count = 3
    ev.shadow_step_count = 8
    ev.use_raytracing = True
    ev.use_fast_gi = True
    scn.view_settings.view_transform = 'Standard'
    scn.view_settings.look = 'None'
    # luz ambiente suave
    world = bpy.data.worlds.new('w')
    world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs['Color'].default_value = (0.82, 0.86, 0.88, 1)
    bg.inputs['Strength'].default_value = 0.28
    scn.world = world
    # luz principal (área grande, sombra suave), relleno y contraluz
    def area(name, energy, size, loc, rot, col=(1, 1, 1)):
        L = bpy.data.lights.new(name, 'AREA')
        L.energy, L.size, L.color = energy, size, col
        o = bpy.data.objects.new(name, L)
        o.location, o.rotation_euler = loc, [D(v) for v in rot]
        scn.collection.objects.link(o)
    area('key', 420, 2.4, (4.5, -3.0, 5.0), (40, 0, 55), (1, 0.97, 0.93))
    area('fill', 90, 4.0, (4.0, 3.5, 2.0), (70, 0, 130), (0.9, 0.95, 1))
    area('rim', 260, 1.6, (-4.0, 0.5, 4.0), (-45, 0, 95), (0.85, 1, 0.97))
    scn.render.resolution_x, scn.render.resolution_y = W, H
    scn.render.film_transparent = True
    scn.render.image_settings.file_format = 'PNG'
    scn.render.image_settings.color_mode = 'RGBA'
    return cam


PROP_COL = {'mat': (0.72, 0.87, 0.84, 1), 'chair': (0.58, 0.61, 0.63, 1), 'weight': (0.9, 0.5, 0.13, 1), 'bar': (0.35, 0.37, 0.4, 1), 'board': (0.9, 0.55, 0.2, 1)}


def box(name, size, loc, col, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    o.scale = size
    o.color = col
    o.data.materials.append(material('p_' + name, col, 0.7))
    return o


def cyl(name, r, depth, loc, col, rot=(0, D(90), 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, location=loc, rotation=rot, vertices=32)
    o = bpy.context.object
    o.name = name
    o.color = col
    o.data.materials.append(material('p_' + name, col, 0.45))
    return o


def bone_world(rig, name):
    return rig.matrix_world @ rig.pose.bones[name].head


def hands(rig):
    a, b = bone_world(rig, 'wrist.L'), bone_world(rig, 'wrist.R')
    return (a + b) / 2


def static_props(kinds, rig, ys):
    made = []
    if 'mat' in kinds:
        y0, y1 = min(ys), max(ys)
        made.append(box('mat', (0.62, (y1 - y0) + 0.25, 0.016), (0, (y0 + y1) / 2, -0.008), PROP_COL['mat']))
    if 'chair' in kinds:
        pv = bone_world(rig, 'root')
        top = pv.z - 0.07
        cy = pv.y + 0.06
        made.append(box('seat', (0.46, 0.44, 0.04), (0, cy, top - 0.02), PROP_COL['chair']))
        for dx in (-0.2, 0.2):
            for dy in (-0.19, 0.19):
                made.append(box('leg', (0.03, 0.03, top - 0.04), (dx, cy + dy, (top - 0.04) / 2), PROP_COL['chair']))
        made.append(box('back', (0.46, 0.03, 0.45), (0, cy + 0.215, top + 0.22), PROP_COL['chair']))
    return made


def frame_props(kinds, rig, pose):
    made = []
    if 'dumbbell' in kinds:
        c = hands(rig) + Vector((0, -0.05, 0))
        made.append(cyl('db', 0.022, 0.22, c, PROP_COL['bar']))
        for dx in (-0.1, 0.1):
            made.append(cyl('dbw', 0.06, 0.05, c + Vector((dx, 0, 0)), PROP_COL['weight']))
    if 'barbell' in kinds:
        c = hands(rig)
        made.append(cyl('bar', 0.016, 1.4, c, PROP_COL['bar']))
        for dx in (-0.56, 0.56):
            made.append(cyl('plate', 0.13, 0.04, c + Vector((dx, 0, 0)), PROP_COL['weight']))
    if 'board' in kinds:
        t = D(pose.get('tilt', 0))
        made.append(box('board', (0.36, 0.62, 0.03), (0, 0, 0.075), PROP_COL['board'], rot=(t, 0, 0)))
        made.append(cyl('pivot', 0.06, 0.34, (0, 0, 0.03), PROP_COL['chair']))
    return made


def clear(objs):
    for o in objs:
        bpy.data.objects.remove(o, do_unlink=True)


