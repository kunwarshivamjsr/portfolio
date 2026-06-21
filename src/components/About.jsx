import { skills } from "../data";
import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";

export function About() {
  return (
    <section className="section about" id="about">
      <div className="section-index">01</div>
      <div className="about-title">
        <p className="section-kicker">A little about me</p>
        <h2>Code is the tool.<br /><em>Impact is the goal.</em></h2>
      </div>
      <div className="about-copy">
        <p className="lead">I’m an aspiring cloud and software engineer committed to innovation, community service and nation-building.</p>
        <p>Currently pursuing a B.Tech in Computer Science Engineering at Rungta College of Engineering & Technology, I specialize in cloud computing while building practical software with Java, C++, web technologies and AI.</p>
        <p>Outside the editor, you’ll find me contributing to open source, helping developer communities and representing student initiatives.</p>
        <div className="profile-links">
          <a href={links.microsoft} target="_blank" rel="noreferrer">Microsoft profile <ArrowIcon /></a>
          <a href={links.myBharat} target="_blank" rel="noreferrer">MY Bharat profile <ArrowIcon /></a>
          <a href={links.gssoc} target="_blank" rel="noreferrer">GSSoC ’26 profile <ArrowIcon /></a>
        </div>
      </div>
      <div className="skill-strip">
        {skills.map((skill) => <span key={skill}>{skill}</span>)}
      </div>
    </section>
  );
}
