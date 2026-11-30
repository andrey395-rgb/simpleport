import { projects } from "../data/content";

function Projects({ onOpen }) {
  return (
    <section id="work" className="section">
      <div className="section__head">
        <h2 className="section__title">Things I've built</h2>
        <p className="section__sub">Click a project for the story, screenshots and links.</p>
      </div>
      <ul className="projects">
        {projects.filter((p) => !p.hidden).map((p) => (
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
                <img src={p.icon} alt="" loading="lazy" />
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
    </section>
  );
}

export default Projects;
