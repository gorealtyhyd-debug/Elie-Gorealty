/** After the page: the full-screen plan viewer. */
export default function ProjectExtras() {
  return (
    <dialog className="pz" aria-label="Floor plan">
      <div className="pz-in" data-lenis-prevent></div>
      <button type="button" className="pz-x" aria-label="Close">
        ×
      </button>
    </dialog>
  );
}
