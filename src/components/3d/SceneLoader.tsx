/** A fine line over the still image. It waits half a second, so quick loads never show it. */
export function SceneLoader() {
  return (
    <div aria-hidden data-scene-loader className="absolute inset-x-0 bottom-6 mx-auto h-px w-24 animate-in overflow-hidden bg-current/20 fill-mode-backwards delay-500 fade-in-0">
      <div className="scene-loader h-full w-1/2 bg-brass" />
    </div>
  );
}
