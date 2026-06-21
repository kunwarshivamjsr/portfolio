import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";

export function Contact() {
  const socialLinks = [
    ["GitHub", links.github],
    ["LinkedIn", links.linkedin],
    ["Microsoft", links.microsoft],
    ["MY Bharat", links.myBharat],
    ["GSSoC ’26", links.gssoc],
    ...(links.instagram ? [["Instagram", links.instagram]] : []),
  ];

  return (
    <section className="contact" id="contact">
      <p className="section-kicker">Have an idea or opportunity?</p>
      <h2>Let’s build something<br /><em>worth remembering.</em></h2>
      <a className="big-email" href={links.email}>shivamjsrcg@gmail.com <ArrowIcon /></a>
      <div className="contact-bottom">
        <div className="social-links">
          {socialLinks.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={label}>{label} <ArrowIcon /></a>)}
        </div>
        <div className="availability"><i /> Available for collaborations & internships</div>
      </div>
      <footer><span>© 2026 Shivam Kumar Kunwar</span><span>Built with care in India.</span></footer>
    </section>
  );
}
