import { useEffect, useRef, useState } from "react";

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [shot, setShot] = useState(0);
  const shots = project.shots;

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog.showModal();
    document.body.classList.add("no-scroll");
    return () => {
      document.body.classList.remove("no-scroll");
      if (opener && opener.focus) opener.focus();
    };
  }, []);

  useEffect(() => {
    if (shots.length < 2) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") setShot((s) => (s + 1) % shots.length);
      if (e.key === "ArrowLeft") setShot((s) => (s - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shots.length]);

  const handleClick = (e) => {
    // A click on the backdrop lands on the dialog element itself.
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleClick}
    >
      <div className="modal__panel">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close project">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="modal__media">
          {shots.length > 0 ? (
            <>
              <img
                key={shot}
                className="modal__shot"
                src={shots[shot]}
                alt={`${project.title}, screenshot ${shot + 1} of ${shots.length}`}
              />
              {shots.length > 1 && (
                <div className="modal__thumbs" role="group" aria-label="Screenshots">
                  {shots.map((s, i) => (
                    <button
                      key={s}
                      type="button"
                      className="modal__thumb"
                      aria-pressed={i === shot}
                      aria-label={`Show screenshot ${i + 1}`}
                      onClick={() => setShot(i)}
                    >
                      <img src={s} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div
              className={`modal__tile${project.cover ? " project__tile--cover" : ""}`}
              style={{ backgroundColor: project.tile }}
            >
              <img src={project.icon} alt="" />
            </div>
          )}
        </div>

        <div className="modal__body">
          <p className="project__kind">{project.kind}</p>
          <h2 id="modal-title" className="modal__title">
            {project.title}
          </h2>
          <p className="modal__role">{project.role}</p>
          <p className="modal__desc">{project.description}</p>

          <h3 className="modal__h3">What I did</h3>
          <ul className="modal__did">
            {project.did.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <h3 className="modal__h3">Built with</h3>
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className="modal__links">
            {project.links.map((l, i) => (
              <a
                key={l.href}
                className={`btn ${i === 0 ? "btn--solid" : "btn--ghost"}`}
                href={l.href}
                target="_blank"
                rel="noreferrer"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default ProjectModal;
