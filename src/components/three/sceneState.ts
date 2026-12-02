// Shared mutable state between GSAP (DOM side) and the R3F render loop.
// `progress` is read every frame (no React re-render). `active` toggles the
// render loop on/off and notifies subscribers only when it actually changes.
type Listener = (active: boolean) => void;
const listeners = new Set<Listener>();

export const sceneState = {
  progress: 0,
  active: true,
  setProgress(p: number) {
    this.progress = p;
    const next = p < 0.999;
    if (next !== this.active) {
      this.active = next;
      listeners.forEach((l) => l(next));
    }
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};
