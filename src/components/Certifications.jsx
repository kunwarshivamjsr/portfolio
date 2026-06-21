import { certifications } from "../data";
import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";

export function Certifications() {
  return (
    <section className="section certifications" id="certifications">
      <div className="section-index">04</div>
      <div className="section-head">
        <div><p className="section-kicker">Credentials</p><h2>Always learning.<br /><em>Always applying.</em></h2></div>
        <a className="underlined-link" href={links.linkedin} target="_blank" rel="noreferrer">View on LinkedIn <ArrowIcon /></a>
      </div>
      <div className="credential-grid">
        {certifications.map((item) => (
          <article key={item.title}>
            <div className="credential-mark">{item.mark}</div>
            <div className="credential-copy">
              <span>{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.issuer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
