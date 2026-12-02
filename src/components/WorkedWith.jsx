import { workedWith } from "../data/content";

function WorkedWith() {
  return (
    <section className="worked" aria-labelledby="worked-title" data-aos="fade-up">
      <h2 id="worked-title" className="worked__title">
        Worked with
      </h2>
      <ul className="worked__list">
        {workedWith.map((w) => (
          <li key={w.name} className="worked__item">
            <span className="worked__name">{w.name}</span>
            <span className="worked__role">{w.role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WorkedWith;
