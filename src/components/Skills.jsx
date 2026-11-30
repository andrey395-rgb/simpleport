import { skills } from "../data/content";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section__title">What I work with</h2>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="skills__group">
            <h3 className="skills__name">{g.group}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
