import bpy, math
from mathutils import Vector

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def mat(name, color, rough=0.3, metal=0.0, coat=0.0, sss=0.0, trans=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.08
    b.inputs["Subsurface Weight"].default_value = sss
    b.inputs["Subsurface Radius"].default_value = (0.25, 0.18, 0.12)
    b.inputs["Transmission Weight"].default_value = trans
    return m

def area(loc, size, power, color=(1, 1, 1), target=(0, 0, 0)):
    l = bpy.data.lights.new("a", "AREA"); l.size = size; l.energy = power; l.color = color
    o = bpy.data.objects.new("a", l); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(o)
    return o

def studio(world=(0.5, 0.56, 0.53), strength=0.35):
    w = bpy.data.worlds.new("w"); w.use_nodes = True; bpy.context.scene.world = w
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs[0].default_value = (*world, 1); bg.inputs[1].default_value = strength
    area((-4, -4, 5), 3, 420, (1, 0.96, 0.9))
    area((5, -2, 2), 2.5, 160, (0.82, 1, 0.93))
    area((1, 5, 4), 3, 420, (1, 0.93, 0.82))

def shoot(path, loc, target, w, h, lens=70, samples=96, transparent=True):
    s = bpy.context.scene
    c = bpy.data.cameras.new("c"); c.lens = lens
    o = bpy.data.objects.new("c", c); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    s.collection.objects.link(o); s.camera = o
    s.render.engine = "CYCLES"; s.cycles.samples = samples; s.cycles.use_denoising = True
    try:
        p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "METAL"; p.get_devices()
        for d in p.devices: d.use = True
        s.cycles.device = "GPU"
    except Exception as e: print("cpu", e)
    s.render.resolution_x, s.render.resolution_y = w, h
    s.render.film_transparent = transparent
    s.view_settings.view_transform = "AgX"
    s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    s.render.filepath = path
    bpy.ops.render.render(write_still=True)
