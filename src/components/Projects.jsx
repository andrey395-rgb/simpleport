import { projects } from "../data/content";

function Projects({ onOpen }) {
  const visible = projects.filter((p) => !p.hidden);
  const featured = visible.find((p) => p.featured);
  const rest = visible.filter((p) => p !== featured);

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

      <ul className="projects">
        {rest.map((p, i) => (
          <li key={p.id} data-aos="fade-up" data-aos-delay={i * 80}>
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
