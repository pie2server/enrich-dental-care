"""Builds every 3D model and still for the site. Usage: python build.py <out_dir> [models|stills]

All shapes are original (shapes.py). Run with Blender's Python module: pip install bpy numpy scikit-image
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from studio import *
from shapes import *

OUT, WHAT = os.path.abspath(sys.argv[1]), (sys.argv[2] if len(sys.argv) > 2 else "all")
ONLY = sys.argv[3:]
os.makedirs(OUT, exist_ok=True)

ENAMEL, ROOT = (0.90, 0.85, 0.75), (0.80, 0.66, 0.47)
GREEN, SAGE, IVORY, BRASS = (0.009, 0.072, 0.056), (0.70, 0.81, 0.75), (0.92, 0.91, 0.86), (0.48, 0.32, 0.16)
TEETH = {"Central": (0.50, 1.35, 0.36, 0.05), "Lateral": (0.39, 1.18, 0.33, 0.10),
         "Canine": (0.45, 1.36, 0.42, 0.34), "Premolar": (0.42, 1.08, 0.50, 0.26)}


def tint(ob, field):
    """Bake root colour, warm shading in the grooves and cooler cusp tips into vertex colours."""
    n = len(ob.data.vertices)
    co, no = np.empty(n * 3), np.empty(n * 3)
    ob.data.vertices.foreach_get("co", co); ob.data.vertices.foreach_get("normal", no)
    co, no = co.reshape(-1, 3), no.reshape(-1, 3)
    # How open the surface is: step outward and see how far the tooth has fallen away.
    here = field(*co.T)
    ao = np.mean([np.clip((field(*(co + no * d).T) - here) / (d * 0.8), 0, 1) for d in (0.06, 0.14, 0.28)], axis=0)
    mix = lambda a, b, t: np.asarray(a) + (np.asarray(b) - np.asarray(a)) * t[:, None]
    ease = lambda t: (lambda c: c * c * (3 - 2 * c))(np.clip(t, 0, 1))
    c = mix(ENAMEL, (0.87, 0.87, 0.82), ease((co[:, 2] - 0.72) / 0.35) * 0.8)
    c = mix(c, ROOT, ease((0.12 - co[:, 2]) / 0.5))
    c = c * mix((0.80, 0.73, 0.62), (1, 1, 1), ease(ao * 1.3))
    col = ob.data.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    col.data.foreach_set("color", np.column_stack([c, np.ones(n)]).ravel())


def enamel_mat(vertex=False):
    m = mat("Enamel", ENAMEL, 0.2, coat=0.7, sss=0.12)
    if vertex:
        nt = m.node_tree
        b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
        a = nt.nodes.new("ShaderNodeVertexColor"); a.layer_name = "Color"
        nt.links.new(a.outputs["Color"], b.inputs["Base Color"])
    return m


def molar(res=240, target=30000):
    ob = to_object("Tooth", detailed_tooth, TOOTH_BOUNDS, res, target=target)
    tint(ob, detailed_tooth); ob.data.materials.append(enamel_mat(True))
    return ob


def part(name, fn, material, bounds=TOOTH_BOUNDS, res=150, target=12000, smooth=1):
    ob = to_object(name, fn, bounds, res, smooth=smooth, target=target)
    ob.data.materials.append(material)
    return ob


def titanium():
    return mat("Titanium", (0.62, 0.63, 0.62), 0.28, metal=1.0)


def anatomy_parts():
    return [part("Enamel", half(enamel), enamel_mat(), smooth=0),
            part("Dentin", half(lambda x, y, z: np.maximum(dentin(x, y, z), -pulp(x, y, z) + 0.004)), mat("Dentin", (0.80, 0.58, 0.32), 0.5), smooth=0),
            part("Pulp", half(pulp), mat("Pulp", (0.62, 0.16, 0.13), 0.38, coat=0.3), target=5000, smooth=0)]


def implant_parts():
    return [part("Screw", implant_screw, titanium(), ((-.6, .6), (-.6, .6), (-2.1, -.1)), 190, 26000, 1),
            part("Abutment", abutment, mat("Brass", (0.75, 0.58, 0.34), 0.25, metal=1.0), ((-.6, .6), (-.6, .6), (-.4, .75)), 80, 5000, 1),
            part("Crown", implant_crown, enamel_mat(), ((-1.4, 1.4), (-1.3, 1.3), (-.4, 1.5)), 110, 14000, 1)]


def crown_parts():
    return [part("Prepared", prepared, mat("Dentin", (0.82, 0.66, 0.44), 0.45), target=12000),
            part("Crown", crown_shell, enamel_mat(), ((-1.4, 1.4), (-1.3, 1.3), (-.4, 1.5)), 110, 14000, 1)]


def front_parts():
    return [part(n, front_tooth(*p), enamel_mat(), ((-.75, .75), (-.75, .75), (-.2, 1.6)), 90, 5000, 2) for n, p in TEETH.items()]


def export(name, build):
    reset(); build()
    bpy.ops.export_scene.gltf(filepath=f"{OUT}/{name}.glb", export_format="GLB", export_vertex_color="MATERIAL", export_yup=True, export_texcoords=False)


def glass():
    m = mat("Glass", (0.80, 0.95, 0.88), 0.03, trans=1.0)
    next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["IOR"].default_value = 1.33
    return m


def ball(loc, r, material):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=96, ring_count=48)
    o = bpy.context.object; o.data.materials.append(material)
    o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons)); return o


def disc(loc, r, h, material):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, vertices=160)
    o = bpy.context.object; o.data.materials.append(material)
    b = o.modifiers.new("b", "BEVEL"); b.width = 0.035; b.segments = 5
    bpy.ops.object.shade_auto_smooth(); return o


def backdrop(color, z=-2.15):
    """Seamless curved studio paper."""
    prof = [(-14, z), (9.0, z)] + [(9.0 + 3 * math.sin(a), z + 3 - 3 * math.cos(a)) for a in [i * math.pi / 40 for i in range(1, 21)]] + [(12.0, 24)]
    v = [(x, y, zz) for x in (-22, 22) for y, zz in prof]; n = len(prof)
    me = bpy.data.meshes.new("bd"); me.from_pydata(v, [], [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)])
    o = bpy.data.objects.new("bd", me); bpy.context.collection.objects.link(o)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); me.materials.append(mat("paper", color, 0.75))


def place(ob, loc=(0, 0, 0), rot=(0, 0, 0), s=1.0):
    ob.location = loc; ob.rotation_euler = [math.radians(a) for a in rot]; ob.scale = (s,) * 3; return ob


def arch(parts, crooked=0.0):
    names = ["Central", "Lateral", "Canine", "Premolar"]; src = {p.name: p for p in parts}
    xs = [0.50, 1.38, 2.16, 2.84]
    jitter = [(0.10, -0.16, 14), (-0.05, 0.22, -20), (0.06, -0.18, 12), (0, 0.10, -14)]
    for side in (-1, 1):
        for i, n in enumerate(names):
            o = bpy.data.objects.new(f"{n}{side}", src[n].data); bpy.context.collection.objects.link(o)
            x = xs[i]; j = jitter[i if side > 0 else (i + 1) % 4]
            o.location = (side * x, 0.13 * x * x + j[1] * crooked, j[0] * crooked)
            o.rotation_euler = (0, 0, math.radians(side * math.degrees(math.atan(0.26 * x)) + j[2] * crooked))
    for p in parts: p.hide_render = True


S = {}
def still(f): S[f.__name__.replace("_", "-")] = f; return f


@still
def poster_tooth():
    reset(); studio(); place(molar(220, 60000), rot=(8, -10, 24))
    shoot(f"{OUT}/poster-tooth.png", (0, -9.2, 1.9), (0, 0, -0.3), 1100, 1300, 72, 128)

@still
def poster_anatomy():
    reset(); studio(); anatomy_parts()
    shoot(f"{OUT}/poster-anatomy.png", (1.6, -9, 1.9), (0, 0, -0.35), 1000, 1000, 70)

@still
def poster_implant():
    reset(); studio(); s, a, c = implant_parts(); place(a, (0, 0, .25)); place(c, (0, 0, .85)); place(s, (0, 0, -.1))
    shoot(f"{OUT}/poster-implant.png", (2.4, -9, 1.9), (0, 0, 0), 1000, 1000, 64)

@still
def poster_crown():
    reset(); studio(); p, c = crown_parts(); place(c, (0, 0, .75)); place(p, (0, 0, -.15))
    shoot(f"{OUT}/poster-crown.png", (2.4, -9, 2.4), (0, 0, 0), 1000, 1000, 62)

@still
def poster_alignment():
    reset(); studio(); arch(front_parts(), 0.0)
    shoot(f"{OUT}/poster-alignment.png", (0, -11, 1.2), (0, 0.4, .65), 1000, 1000, 58)

@still
def still_portrait():
    reset(); studio((0.1, 0.3, 0.24), 0.25); backdrop(GREEN)
    place(molar(220, 60000), (0, 0, 0.1), (6, -8, 28)); disc((0, 0, -2.0), 1.7, 0.3, mat("p", (0.02, 0.12, 0.095), 0.4))
    ball((1.55, -0.6, -1.55), 0.45, glass()); ball((-1.75, 0.6, 0.9), 0.28, mat("brass", BRASS, 0.2, metal=1))
    shoot(f"{OUT}/still-portrait.png", (0, -10.5, 1.2), (0, 0, -0.2), 1200, 1500, 62, 128, False)

@still
def still_macro():
    reset(); studio((0.75, 0.72, 0.65), 0.3); place(molar(260, 90000), rot=(38, 0, 30))
    backdrop((0.80, 0.78, 0.71), -2.6)
    shoot(f"{OUT}/still-macro.png", (0.4, -5.2, 2.1), (0.1, 0, 0.55), 1600, 1100, 78, 128, False)

@still
def still_implant():
    reset(); studio((0.8, 0.8, 0.75), 0.3); backdrop(SAGE, -1.9); s, a, c = implant_parts()
    place(s, (-1.5, 0, 0.1)); place(a, (0.0, 0, -1.66)); place(c, (1.55, 0, -1.6), (0, 0, 25))
    disc((-1.5, 0, -1.95), 0.75, 0.16, mat("p", IVORY, 0.5))
    shoot(f"{OUT}/still-implant.png", (0, -10, 2.0), (0, 0, -0.85), 1600, 1100, 58, 128, False)

@still
def still_arch():
    reset(); studio((0.1, 0.3, 0.24), 0.3); backdrop(GREEN, -0.04); arch(front_parts(), 0.0)
    shoot(f"{OUT}/still-arch.png", (-4.2, -8, 2.6), (0.1, 0.6, .6), 1600, 1100, 62, 128, False)

@still
def still_crown():
    reset(); studio((0.8, 0.76, 0.68), 0.3); backdrop((0.74, 0.60, 0.42), -2.1); p, c = crown_parts()
    place(p, (0, 0, -0.1)); place(c, (0, 0, 0.85), (0, 12, 0))
    shoot(f"{OUT}/still-crown.png", (2.2, -10, 1.8), (0, 0, -0.05), 1200, 1500, 62, 128, False)

@still
def still_section():
    reset(); studio((0.8, 0.8, 0.75), 0.3); backdrop(IVORY, -2.1); anatomy_parts()
    shoot(f"{OUT}/still-section.png", (1.8, -10, 1.6), (0, 0, -0.35), 1200, 1500, 66, 128, False)

@still
def still_glass():
    reset(); studio((0.8, 0.8, 0.75), 0.35); backdrop(SAGE, -0.6); g = glass()
    ball((0, 0, 0.2), 0.8, g); ball((1.5, 0.4, -0.12), 0.48, mat("cer", ENAMEL, 0.2, coat=.7)); ball((-1.4, -0.3, -0.25), 0.35, mat("brass", BRASS, 0.2, metal=1)); ball((0.9, -0.9, -0.38), 0.22, mat("gr", GREEN, 0.25, coat=.5))
    shoot(f"{OUT}/still-glass.png", (0, -8, 2.2), (0, 0, 0), 1600, 1100, 62, 128, False)


if WHAT in ("all", "models"):
    export("tooth", lambda: molar()); export("anatomy", anatomy_parts); export("implant", implant_parts)
    export("crown", crown_parts); export("alignment", front_parts)
if WHAT in ("all", "stills"):
    for name, fn in S.items():
        if not ONLY or name in ONLY: fn(); print("done", name, flush=True)
