import portrait from "../assets/me/portrait.jpg";
import CV from "../assets/assets/RamirezResumé2026.docx.pdf";
import { socials } from "../data/content";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__text">
        <p className="hero__hello">Hi, I'm</p>
        <h1 className="hero__name">
          Andrey
          <br />
          Ramirez
        </h1>
        <p className="hero__lede">
          I'm a computer science student at Ateneo de Davao who builds websites, web apps and
          the occasional Minecraft golem. I like leading the team as much as writing the code.
        </p>
        <div className="hero__actions">
          <a className="btn btn--solid" href="#work">
            See my work
          </a>
          <a className="btn btn--ghost" href={CV} target="_blank" rel="noreferrer">
            Open my resume
          </a>
        </div>
        <ul className="hero__socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <figure className="hero__photo">
        <div className="polaroid">
          <img src={portrait} alt="Portrait of Andrey Ramirez" width="800" height="1000" />
          <figcaption className="hand">friends call me Chubs</figcaption>
        </div>
        <p className="hand hero__note hero__note--top" aria-hidden="true">
          based in Davao City
          <svg viewBox="0 0 60 40" width="54" height="36">
            <path d="M4 6 C 22 4, 40 12, 50 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M42 28 L 51 32 L 52 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>
        <p className="hand hero__note hero__note--side" aria-hidden="true">
          open to internships!
        </p>
      </figure>
    </section>
  );
}

export default Hero;
