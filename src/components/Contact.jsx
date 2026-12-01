import { useState } from "react";
import { EMAIL } from "../data/content";

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Hi Andrey!")}`;

function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailto;
    }
  };

  return (
    <section id="contact" className="section contact">
      <h2 className="contact__title" data-aos="fade-up">Work with me</h2>
      <p className="contact__text">
        Have an internship, a project, or just want to say hi? My inbox is open.
      </p>
      <a className="contact__email" href={mailto} data-aos="fade-up" data-aos-delay="100">
        {EMAIL.split("@")[0]}
        <wbr />@{EMAIL.split("@")[1]}
      </a>
      <div className="contact__actions">
        <a className="btn btn--solid" href={mailto}>
          Email me
        </a>
        <button type="button" className="btn btn--ghost" onClick={copy}>
          {copied ? "Email copied" : "Copy email"}
        </button>
        <span className="sr-only" role="status">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>
    </section>
  );
}

export default Contact;
