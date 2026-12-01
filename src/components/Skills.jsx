import { skills } from "../data/content";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section__title" data-aos="fade-up">What I work with</h2>
      <div className="skills">
        {skills.map((g, i) => (
          <div key={g.group} className="skills__group" data-aos="fade-up" data-aos-delay={i * 60}>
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
