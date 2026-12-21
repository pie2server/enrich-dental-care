"""Original dental shapes for Enrich Dental Care, defined as implicit fields and meshed for Blender."""
import numpy as np
import bpy
from skimage import measure


def smax(a, b, k):
    h = np.clip(0.5 + 0.5 * (a - b) / k, 0, 1)
    return b + (a - b) * h + k * h * (1 - h)


def smin(a, b, k):
    return -smax(-a, -b, k)


def gauss(x, y, cx, cy, s):
    return np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s))


CUSPS = [(-0.47, -0.42, 0.30), (0.42, -0.45, 0.27), (-0.45, 0.42, 0.34), (0.40, 0.42, 0.30), (0.74, 0.02, 0.17)]


def crown(x, y, z, inset=0.0):
    """Molar crown: lobed outline, bulge above a narrow neck, five cusps and a branching fissure."""
    t = np.clip((z + 0.1) / 1.15, 0, 1)
    width = 0.76 + 0.30 * np.sin(np.pi * np.clip(t * 0.80 + 0.06, 0, 1)) ** 0.9
    ang = np.arctan2(y, x)
    lobes = 1 - 0.035 * np.cos(4 * ang) - 0.018 * np.cos(2 * ang + 0.5)
    r = (np.abs(x / 1.06) ** 2.7 + np.abs(y / 0.96) ** 2.7) ** (1 / 2.7)
    side = (r / lobes - width) * 0.9 + inset
    top = 0.80 - 0.10 * (x * x + y * y)
    for cx, cy, h in CUSPS:
        top = top + h * gauss(x, y, cx, cy, 0.235)
    fissure = np.exp(-((y - 0.05 * np.sin(5 * x)) / 0.075) ** 2) * np.exp(-((x / 0.62) ** 4))
    cross = np.exp(-((x + 0.02 - 0.10 * y) / 0.07) ** 2) * np.exp(-((y / 0.72) ** 4))
    cross2 = np.exp(-((x - 0.60 + 0.5 * np.abs(y)) / 0.06) ** 2) * np.exp(-(((np.abs(y) - 0.2) / 0.22) ** 4))
    top = top - 0.11 * fissure - 0.09 * cross - 0.05 * cross2 - 0.12 * gauss(x, y, 0, 0, 0.30)
    cap = (z - top) * 0.75 + inset
    base = -(z + 0.16)
    return smax(smax(side, cap, 0.20), base, 0.14)


def root(x, y, z, side, inset=0.0):
    t = np.clip((0.15 - z) / 2.15, 0, 1)
    cx = side * (0.36 + 0.22 * np.sin(t * 2.2) - 0.10 * t ** 3) + 0.16 * t * t
    rx = 0.40 * (1 - t) ** 0.62 + 0.055
    ry = 0.66 * (1 - t) ** 0.60 + 0.06
    d = (np.sqrt(((x - cx) / rx) ** 2 + (y / ry) ** 2) - 1) * np.minimum(rx, ry) * 0.85
    groove = 0.05 * np.exp(-((y / 0.13) ** 2)) * (1 - t)
    end = np.maximum(-(z + 1.95), z - 0.25)
    return smax(d + groove, end, 0.16) + inset


def tooth(x, y, z, inset=0.0):
    roots = smin(root(x, y, z, -1, inset), root(x, y, z, 1, inset), 0.10)
    return smin(crown(x, y, z, inset), roots, 0.16)


def detailed_tooth(x, y, z):
    """The hero molar: the same tooth with finer grooves and slight natural unevenness."""
    r, ang = np.hypot(x, y), np.arctan2(y, x)
    on_top = np.clip((z - 0.45) / 0.3, 0, 1)
    ridge = np.clip((r - 0.16) / 0.25, 0, 1) * np.clip((0.95 - r) / 0.3, 0, 1)
    grooves = 0.020 * np.abs(np.sin(4.5 * ang + 0.9 * np.sin(2 * ang + 0.6))) * ridge
    fine = 0.042 * np.exp(-((y - 0.05 * np.sin(5 * x)) / 0.050) ** 2) * np.exp(-((x / 0.66) ** 4))
    fine += 0.034 * np.exp(-((x + 0.02 - 0.10 * y) / 0.048) ** 2) * np.exp(-((y / 0.80) ** 4))
    wall = 0.035 * np.exp(-((x + 0.02 - 0.10 * y) / 0.09) ** 2) * np.clip((z - 0.15) / 0.5, 0, 1) * (np.abs(y) > 0.5)
    uneven = 0.010 * np.sin(2.7 * x + 1.1) * np.sin(2.3 * y + 1.6 * z) + 0.004 * np.sin(7.1 * z + 2.0 * x)
    return tooth(x, y, z) + on_top * (fine - grooves + 0.010) + wall + uneven


def to_object(name, fn, bounds, res, smooth=2, target=None):
    (x0, x1), (y0, y1), (z0, z1) = bounds
    step = (z1 - z0) / res
    xs, ys, zs = np.arange(x0, x1, step), np.arange(y0, y1, step), np.arange(z0, z1, step)
    X, Y, Z = np.meshgrid(xs, ys, zs, indexing="ij")
    v, f, _, _ = measure.marching_cubes(fn(X, Y, Z), 0, spacing=(step,) * 3)
    v += (x0, y0, z0)
    me = bpy.data.meshes.new(name)
    me.from_pydata(v.tolist(), [], f[:, ::-1].tolist())
    me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    if smooth:
        m = ob.modifiers.new("s", "SMOOTH"); m.iterations = smooth; m.factor = 0.5
    if target and len(f) > target:
        m = ob.modifiers.new("d", "DECIMATE"); m.ratio = target / len(f)
    dg = bpy.context.evaluated_depsgraph_get()
    ob.data = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    import bmesh
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
    ob.data.polygons.foreach_set("use_smooth", [True] * len(ob.data.polygons))
    ob.data.name = name
    return ob


def dentin(x, y, z):
    roots = smin(root(x, y, z, -1, 0.012), root(x, y, z, 1, 0.012), 0.10)
    return smin(crown(x, y, z, 0.17), roots, 0.12)


def enamel(x, y, z):
    return np.maximum(crown(x, y, z), -dentin(x, y, z) + 0.004)


def pulp(x, y, z):
    chamber = np.sqrt((x / 0.40) ** 2 + (y / 0.34) ** 2 + ((z - 0.06) / 0.17) ** 2) - 1
    out = chamber * 0.16
    for sx in (-1, 1):
        horn = np.sqrt(((x - sx * 0.36) / 0.09) ** 2 + (y / 0.2) ** 2 + ((z - 0.20) / 0.24) ** 2) - 1
        out = smin(out, horn * 0.09, 0.08)
        t = np.clip((0.15 - z) / 2.15, 0, 1)
        cx = sx * (0.36 + 0.22 * np.sin(t * 2.2) - 0.10 * t ** 3) + 0.16 * t * t
        radius = 0.095 * (1 - 0.72 * t)
        canal = np.maximum(np.sqrt((x - cx) ** 2 + (y * 0.6) ** 2) - radius, np.maximum(-(z + 1.8), z - 0.1))
        out = smin(out, canal, 0.07)
    return out


def half(fn):
    """Keep the back half so the cut face looks toward the viewer."""
    return lambda x, y, z: np.maximum(fn(x, y, z), -y)


def prepared(x, y, z):
    """Tooth reduced to a tapered core, ready to take a crown."""
    roots = smin(root(x, y, z, -1), root(x, y, z, 1), 0.10)
    r = (np.abs(x / 1.06) ** 2.7 + np.abs(y / 0.96) ** 2.7) ** (1 / 2.7)
    core = smax((r - (0.70 - 0.16 * np.clip(z, 0, 1))) * 0.9, np.maximum(z - 0.62, -(z + 0.16)), 0.10)
    return smin(core, roots, 0.12)


def crown_shell(x, y, z):
    return np.maximum(np.maximum(crown(x, y, z), -(prepared(x, y, z) - 0.02)), -(z + 0.02))


def implant_screw(x, y, z):
    r, a = np.hypot(x, y), np.arctan2(y, x)
    t = np.clip((-0.25 - z) / 1.75, 0, 1)
    phase = (z / 0.19 - a / (2 * np.pi)) % 1.0
    tooth_profile = np.clip(1 - np.abs(phase - 0.5) * 2.6, 0, 1)
    threads = 0.085 * tooth_profile * np.clip((-0.42 - z) / 0.1, 0, 1)
    body = (r - (0.335 - 0.09 * t ** 2 + threads)) * 0.7
    return smax(body, np.maximum(-(z + 2.0), z + 0.25), 0.05)


def abutment(x, y, z):
    r = np.hypot(x, y)
    radius = 0.30 + 0.13 * np.exp(-(((z - 0.02) / 0.14) ** 2)) - 0.10 * np.clip(z - 0.1, 0, 1)
    return smax(r - radius, np.maximum(-(z + 0.23), z - 0.58), 0.05)


def implant_crown(x, y, z):
    return np.maximum(crown(x, y, z), -(abutment(x, y, z) - 0.025))


def front_tooth(width, height, depth, point, flat=3.2):
    """Upper front tooth crown. z=0 is the biting edge, z=height is the neck."""
    def field(x, y, z):
        t = np.clip(z / height, 0, 1)
        w = width * (0.94 + 0.14 * np.sin(np.pi * np.clip(t * 0.9 + 0.08, 0, 1)) - 0.30 * t ** 2.2)
        d = depth * (0.30 + 0.78 * np.sin(np.pi * np.clip(0.06 + t * 0.62, 0, 1)) ** 0.9)
        bow = 0.10 * width * (x / width) ** 2 - 0.10 * np.sin(np.pi * t)
        r = (np.abs(x / w) ** flat + np.abs((y - bow) / d) ** 2.3) ** (1 / 2.5)
        edge = -(z - point * np.abs(x / width) ** 1.5) + 0.012 * np.cos(x / width * 9)
        top = z - height
        ridges = 0.012 * np.cos(x / width * 5.5) * np.exp(-(((t - 0.3) / 0.3) ** 2)) * (y < 0)
        return smax(smax((r - 1) * np.minimum(w, d) * 0.8 - ridges, edge, 0.10), top, 0.12)
    return field


TOOTH_BOUNDS = ((-1.5, 1.5), (-1.4, 1.4), (-2.2, 1.5))
