# Architecture

Next.js App Router, TypeScript, Tailwind, shadcn/ui on Radix. All pages are static except `/book-appointment`,
which reads email settings and today's date on each request.

| Where                        | What                                                      |
| ---------------------------- | --------------------------------------------------------- |
| `src/config`                 | All clinic facts, treatments, FAQs and images             |
| `src/schemas/appointment.ts` | One set of validation rules, used by the form and the API |
| `src/app/api/appointments`   | Receives requests                                         |
| `src/lib/email/provider.ts`  | Email. Implement `EmailProvider` to replace SMTP          |
| `src/components/3d`          | WebGL scenes                                              |
| `assets/blender`             | Source of every 3D model and render                       |

## Audit, 20 December 2026

| Item                             | Found                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Framework                        | Next.js 16.5.3 App Router, React 19.3.1, TypeScript 5.9.3                                                                       |
| Styling                          | Tailwind 4.3.3, shadcn/ui on Radix 1.9.1                                                                                        |
| 3D                               | three 0.187.0, React Three Fiber 9.8.2, drei 10.7.9                                                                             |
| Size                             | About 3,400 lines of TypeScript and CSS, nine page routes, one API route                                                        |
| Unused packages or UI components | None                                                                                                                            |
| Outdated                         | Tailwind has a patch release. TypeScript 7 and newer Node types are major versions. No upgrade proposed                         |
| Repository                       | The folder has no git repository of its own. It sits untracked inside the one covering the home folder                          |
| 21st.dev MCP                     | Connected                                                                                                                       |
| shadcn MCP                       | Not connected. The shadcn command line reaches the same registry. `npx shadcn@latest mcp init --client claude` would connect it |

Verdict: the structure fits the job. No architectural change is proposed.

## 3D

See `3D_ASSETS.md` for loading, fallbacks, licences and limits.

## Rebuilding the 3D assets

```bash
python3.13 -m venv /tmp/blender && /tmp/blender/bin/pip install bpy numpy scikit-image
/tmp/blender/bin/python assets/blender/build.py /tmp/render models
# One still per process. Blender can crash if it builds many scenes in one run.
/tmp/blender/bin/python assets/blender/build.py /tmp/render stills still-macro
node assets/export-images.mjs /tmp/render
npx @gltf-transform/cli optimize /tmp/render/tooth.glb public/models/tooth.glb --compress meshopt \
  --texture-compress false --join false --flatten false --palette false --instance false --simplify false
```

## Not used

Zustand (no shared state), postprocessing (cost without a clear gain), GSAP, Spline.
