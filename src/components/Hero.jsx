import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="kicker"><span /> Cloud computing · Software development</p>
        <h1>
          Microsoft Learn Student Ambassador<br />
          <em>Engineering Student</em> | Full Stack Developer | Cloud Enthusiast
        </h1>
        <p className="hero-intro">
          Hey, I’m Shivam—an engineering student from India specializing in
          cloud computing, software development and open-source communities.
        </p>
        <div className="hero-actions">
          <a className="button dark-button" href="#work">See my work <ArrowIcon /></a>
          <a className="button instagram-button" href={links.instagram} target="_blank" rel="noreferrer">
            Connect on Instagram <ArrowIcon />
          </a>
          <a className="underlined-link" href={links.email}>Email me</a>
        </div>
        <div className="proof-row">
          <div><strong>25+</strong><span>public repositories</span></div>
          <div><strong>350+</strong><span>GitHub contributions</span></div>
          <div><strong>5</strong><span>community roles</span></div>
        </div>
      </div>
      <div className="hero-photo-column">
        <div className="photo-frame">
          <img src="/shivam-riverside.jpeg" alt="Shivam Kumar Kunwar standing by a riverside at night" />
          <div className="photo-note">Prayagraj, India<br /><span>2026</span></div>
        </div>
        <div className="floating-badge">OPEN FOR<br />INTERNSHIP</div>
      </div>
      <div className="hero-marquee" aria-hidden="true">
        <span>CLOUD COMPUTING</span><i>✦</i><span>SOFTWARE</span><i>✦</i><span>OPEN SOURCE</span><i>✦</i><span>COMMUNITY</span>
      </div>
    </section>
  );
}
