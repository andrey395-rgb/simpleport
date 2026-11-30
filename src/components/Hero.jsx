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
      </figure>
    </section>
  );
}

export default Hero;
