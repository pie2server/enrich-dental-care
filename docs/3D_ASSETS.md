# 3D assets

## Licences

| Asset or tool                                                   | Source                                                | Licence                              |
| --------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------ |
| Every model in `public/models`, every render in `public/images` | Original work, made from the code in `assets/blender` | Owned by this project                |
| three.js, React Three Fiber, drei, React Spring, Motion         | npm                                                   | MIT                                  |
| Blender                                                         | Used to make the models, not shipped                  | GPL, which does not cover its output |
| glTF Transform                                                  | Used to compress models, not installed in the project | MIT                                  |

No stock models, textures, HDR images or fonts are used in the scenes. If one is ever added, record its licence here first.

## Models

| File                         | Compressed size     |
| ---------------------------- | ------------------- |
| tooth.glb (30,000 triangles) | 137 KB, from 721 KB |
| alignment.glb                | 93 KB               |
| crown.glb                    | 114 KB              |
| anatomy.glb                  | 129 KB              |
| implant.glb                  | 201 KB              |

Limit: 250 KB each. Meshopt compression, no textures: colour and groove shading are stored in the vertices. Rebuild commands are in `ARCHITECTURE.md`.

## How it loads

1. The still image is part of the page. Nothing 3D downloads before the page's `load` event.
2. When the browser is idle and the frame is within 500px of the screen, `SceneFrame` checks the device and downloads the scene.
3. A fine line appears if that takes over half a second.
4. Shaders compile in the background, then the live scene fades in over the still.
5. A scene unloads once it is 500px off screen, so the homepage holds one canvas at a time.

The still stays for data saver, weak devices, no GPU, reduced motion (hero only), a failed download, a crash or a lost graphics context.

## Parts

| File in `src/components/3d`                    | Job                                               |
| ---------------------------------------------- | ------------------------------------------------- |
| `SceneCanvas.tsx`                              | The only place a canvas is created                |
| `scene-frame.tsx`                              | Decides when a scene loads and unloads            |
| `SceneFallback.tsx`, `SceneLoader.tsx`         | Still image, loading line                         |
| `scene-error-boundary.tsx`, `scene-quality.ts` | Errors, device check                              |
| `cameras.ts`, `lighting.tsx`                   | Camera settings per screen size, lighting presets |
| `ToothHero.tsx`                                | The hero                                          |

## Keeping it fast

- `lite` quality (phones, 4 GB or 4 cores): fewer objects, smaller shadow and reflection maps, at most 1.5 pixels per point.
- Under 24 frames a second for about 2.5 seconds, resolution drops. If still slow, the still returns.
- The ground shadow and glass are painted by small shaders, with no extra render passes.
- Model viewers draw only when something changes.
