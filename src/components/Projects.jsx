import { useRef, useState } from "react";
import { projects } from "../data/content";

const PER_PAGE = 3;

function Projects({ onOpen }) {
  const visible = projects.filter((p) => !p.hidden);
  const featured = visible.find((p) => p.featured);
  const rest = visible.filter((p) => p !== featured);

  const pageCount = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const [page, setPage] = useState(0);
  const gridRef = useRef(null);
  const shown = rest.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const goTo = (next) => {
    if (next < 0 || next >= pageCount || next === page) return;
    setPage(next);
    // Keep the grid in view if the page change moved it above the fold.
    const top = gridRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) gridRef.current.scrollIntoView({ block: "start" });
  };

  return (
    <section id="work" className="section">
      <div className="section__head" data-aos="fade-up">
        <h2 className="section__title">Things I've built</h2>
        <p className="section__sub">Click a project for the story, screenshots and links.</p>
      </div>

      {featured && (
        <button
          type="button"
          className="project project--featured"
          data-aos="fade-up"
          onClick={() => onOpen(featured)}
          aria-haspopup="dialog"
        >
          <span className="project__shot">
            <img src={featured.shots[0]} alt="" />
          </span>
          <span className="project__meta">
            <span className="project__kind">My latest project</span>
            <span className="project__title">{featured.title}</span>
            <span className="project__summary">{featured.summary}</span>
            <span className="project__role">{featured.role}</span>
            <span className="project__more">See the project</span>
          </span>
        </button>
      )}

      <div ref={gridRef} className="projects-wrap" data-aos="fade-up">
        <ul className="projects" key={page} aria-live="polite">
          {shown.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="project"
                onClick={() => onOpen(p)}
                aria-haspopup="dialog"
              >
                <span
                  className={`project__tile${p.cover ? " project__tile--cover" : ""}`}
                  style={{ backgroundColor: p.tile }}
                >
                  <img src={p.icon} alt="" />
                </span>
                <span className="project__meta">
                  <span className="project__kind">{p.kind}</span>
                  <span className="project__title">{p.title}</span>
                  <span className="project__summary">{p.summary}</span>
                  <span className="project__role">{p.role}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {pageCount > 1 && (
          <nav className="pager" aria-label="Project pages">
            <button
              type="button"
              className="pager__step"
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
            >
              Previous
            </button>
            <ol className="pager__pages">
              {Array.from({ length: pageCount }, (_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className="pager__num"
                    aria-current={i === page ? "page" : undefined}
                    aria-label={`Page ${i + 1} of ${pageCount}`}
                    onClick={() => goTo(i)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="pager__step"
              onClick={() => goTo(page + 1)}
              disabled={page === pageCount - 1}
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

export default Projects;
