const MARQUEE_ITEMS = 8;

function About() {
  // The band is drawn twice so the loop is seamless.
  const band = Array.from({ length: MARQUEE_ITEMS }, (_, i) => (
    <span key={i} className="marquee__item">
      About me
      <svg className="marquee__mark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="currentColor" />
      </svg>
    </span>
  ));

  return (
    <section id="about" className="section about">
      <h2 className="sr-only">About me</h2>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <div className="marquee__group">{band}</div>
          <div className="marquee__group">{band}</div>
        </div>
      </div>

      <div className="about__grid">
        <div className="about__body" data-aos="fade-up">
          <p>
            I build web and mobile apps, from the screens people tap and click through to the
            backend that keeps their data in order. Most of my work is React on the frontend with
            Django, Laravel or Firebase behind it, and I've built mobile apps in Flutter too.
          </p>
          <p>
            So far that's a full-stack store and back-office for a local noodle business,
            university-wide tools with SAMAHAN Systems Development, and websites for a student
            council and a research convention. On team projects I usually set the milestones and
            write the docs as well, so the app is easy to hand over.
          </p>
        </div>
        <dl className="facts" data-aos="fade-up" data-aos-delay="120">
          <div>
            <dt>Focus</dt>
            <dd>Web and mobile app development</dd>
          </div>
          <div>
            <dt>Studying</dt>
            <dd>BS Computer Science, Ateneo de Davao University</dd>
          </div>
          <div>
            <dt>QPI</dt>
            <dd>3.68 / 4.00</dd>
          </div>
          <div>
            <dt>Looking for</dt>
            <dd>An internship in web or app development, from Davao City or remote</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default About;
