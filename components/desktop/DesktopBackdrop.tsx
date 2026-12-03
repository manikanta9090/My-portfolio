export function DesktopBackdrop() {
  return (
    <div className="mj-backdrop" aria-hidden="true">
      <div className="mj-backdrop__glow" />
      <div className="mj-backdrop__grid" />
      <div className="mj-backdrop__vignette" />
      <span className="mj-backdrop__mark">MJ</span>
    </div>
  );
}
