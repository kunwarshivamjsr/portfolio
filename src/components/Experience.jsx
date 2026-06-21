import { experiences } from "../data";
import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="section-index">03</div>
      <div className="section-head">
        <div><p className="section-kicker">Experience & community</p><h2>Learning in public.<br /><em>Growing together.</em></h2></div>
      </div>
      <div className="experience-list">
        {experiences.map((item) => (
          <article key={`${item.role}-${item.organization}`}>
            <p className="experience-period">{item.period}</p>
            <div><h3>{item.role}</h3><p>{item.organization}</p></div>
            <span className="type-pill">{item.type}</span>
          </article>
        ))}
      </div>
      <a className="gssoc-card" href={links.gssoc} target="_blank" rel="noreferrer">
        <div className="gssoc-intro">
          <span>GSSoC ’26 · Open Source Track</span>
          <h3>Top 6% globally</h3>
          <p>Contributor and campus ambassador building an active open-source journey.</p>
        </div>
        <div className="gssoc-score">
          <small>Leaderboard score</small>
          <strong>1,435</strong>
          <span>Global rank #2,268</span>
        </div>
        <div className="gssoc-metrics">
          <div><strong>1</strong><span>PR merged</span></div>
          <div><strong>1</strong><span>project</span></div>
          <div><strong>3</strong><span>referrals</span></div>
          <div><strong>9</strong><span>badges</span></div>
        </div>
        <div className="gssoc-arrow"><ArrowIcon /></div>
      </a>
      <div className="education-card">
        <span>EDUCATION</span>
        <div>
          <h3>B.Tech · Computer Science Engineering</h3>
          <p>Rungta College of Engineering & Technology, Bhilai</p>
        </div>
        <strong>2025 — 2029</strong>
      </div>
    </section>
  );
}
