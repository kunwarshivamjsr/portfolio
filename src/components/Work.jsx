import { projects } from "../data";
import { links } from "../links";
import { ArrowIcon } from "./ArrowIcon";

export function Work() {
  return (
    <section className="section projects" id="work">
      <div className="section-index">02</div>
      <div className="section-head">
        <div><p className="section-kicker">Selected projects</p><h2>Made with intent,<br /><em>not just code.</em></h2></div>
        <a className="underlined-link" href={links.github} target="_blank" rel="noreferrer">All repositories <ArrowIcon /></a>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <a href={project.href} target="_blank" rel="noreferrer" className="project-row" key={project.title}>
            <span className="project-number">0{index + 1}</span>
            <div><h3>{project.title}</h3><p>{project.description}</p></div>
            <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="round-arrow"><ArrowIcon /></div>
          </a>
        ))}
      </div>
    </section>
  );
}
