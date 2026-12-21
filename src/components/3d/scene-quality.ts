export type Quality = "lite" | "full";

type Hints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

let webgl: boolean | undefined;

function hasWebGL() {
  if (webgl === undefined) {
    // Software renderers report a major performance caveat, so this returns null for them.
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    webgl = Boolean(gl);
  }
  return webgl;
}

/** How much 3D this device should get. Null means keep the still image. */
export function sceneQuality(): Quality | null {
  const { deviceMemory = 8, hardwareConcurrency = 8, connection } = navigator as Hints;
  if (connection?.saveData || deviceMemory <= 2 || hardwareConcurrency <= 2 || !hasWebGL()) return null;
  return window.innerWidth < 768 || deviceMemory <= 4 || hardwareConcurrency <= 4 ? "lite" : "full";
}
