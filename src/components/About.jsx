function About() {
  return (
    <section id="about" className="section about">
      <h2 className="section__title" data-aos="fade-up">A bit about me</h2>
      <div className="about__grid">
        <div className="about__body" data-aos="fade-up">
          <p>
            I've built shops, obstacle courses and pets for Roblox and Minecraft players, and a
            commercial Minecraft add-on. These days most of what I make lives on the web: sites
            for student organizations, a research convention, and a small business.
          </p>
          <p>
            In student orgs I'm usually the one setting milestones and writing the docs, so the
            next team can pick things up. When I'm not coding, I'm drawing, singing, or watching
            something I'll talk about for a week.
          </p>
        </div>
        <dl className="facts" data-aos="fade-up" data-aos-delay="120">
          <div>
            <dt>Studying</dt>
            <dd>BS Computer Science, Ateneo de Davao University</dd>
          </div>
          <div>
            <dt>QPI</dt>
            <dd>3.68 / 4.00</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Davao City, Philippines</dd>
          </div>
          <div>
            <dt>Looking for</dt>
            <dd>An internship in web or software development</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default About;
