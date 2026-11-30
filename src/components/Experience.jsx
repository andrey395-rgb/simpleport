import { experience } from "../data/content";

function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section__title">Where I've worked</h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org} className="timeline__item">
            <h3 className="timeline__org">{e.org}</h3>
            <p className="timeline__role">{e.role}</p>
            <ul className="timeline__points">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
