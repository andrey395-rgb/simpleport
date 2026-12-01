import film from "../assets/me/film.jpg";
import singing from "../assets/me/singing.jpg";
import artEye from "../assets/me/art-eye.jpg";
import artSketch from "../assets/me/art-sketch.jpg";

const items = [
  { src: artEye, alt: "A colored pencil drawing of an eye", note: "I draw", tilt: -3 },
  { src: singing, alt: "Andrey singing on stage with a band", note: "I sing", tilt: 2 },
  { src: artSketch, alt: "Pencil studies of faces", note: "and sketch some more", tilt: -1.5 },
  { src: film, alt: "A still from a film", note: "I watch a lot of films", tilt: 3 },
];

function Life() {
  return (
    <section id="life" className="section">
      <div className="section__head" data-aos="fade-up">
        <h2 className="section__title">Off the clock</h2>
        <p className="section__sub">My friends call these my chobbies.</p>
      </div>
      <ul className="life">
        {items.map((it, i) => (
          <li key={it.note} style={{ "--tilt": `${it.tilt}deg` }}>
            <figure className="polaroid polaroid--small" data-aos="fade-up" data-aos-delay={i * 80}>
              <img src={it.src} alt={it.alt} loading="lazy" />
              <figcaption className="hand">{it.note}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Life;
