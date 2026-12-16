import { ArrowUpRight, Layers3 } from 'lucide-react';

function ProjectArtwork({ project }) {
  return (
    <div className={`project-art project-art-${project.visual}`} aria-hidden="true">
      <div className="art-window">
        <div className="art-window-bar">
          <span />
          <span />
          <span />
          <i>{project.visual === 'resume' ? 'resume.studio' : project.visual === 'weather' ? 'forecast / today' : project.visual === 'proctor' ? 'proctorx / exam' : 'ankan.adak / portfolio'}</i>
        </div>
        <div className="art-content">
          {project.visual === 'resume' && (
            <>
              <div className="resume-preview">
                <b />
                <span />
                <span />
                <span className="short-line" />
                <hr />
                <span />
                <span className="short-line" />
              </div>
              <div className="art-orbit orbit-resume"><Layers3 size={22} /></div>
              <div className="art-chip">RESUME / 01</div>
            </>
          )}
          {project.visual === 'weather' && (
            <>
              <div className="weather-sun" />
              <div className="weather-reading">WEATHER<small>REAL-TIME DATA</small></div>
              <div className="weather-bars"><i /><i /><i /><i /><i /><i /><i /></div>
            </>
          )}
          {project.visual === 'portfolio' && (
            <>
              <div className="portfolio-type">Selected<br /><em>work.</em></div>
              <div className="portfolio-orb" />
              <div className="art-chip">PORTFOLIO / 01</div>
            </>
          )}
          {project.visual === 'proctor' && (
            <>
              <div className="proctor-mark">P<span>.</span></div>
              <div className="proctor-copy"><b>PROCTORX</b><small>ONLINE EXAMINATION SYSTEM</small></div>
              <div className="proctor-grid" />
            </>
          )}
        </div>
      </div>
      <span className="art-index">PROJECT / {String(project.visual === 'resume' ? 1 : project.visual === 'weather' ? 2 : project.visual === 'portfolio' ? 3 : 4).padStart(2, '0')}</span>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  return (
    <article className={`project-card${project.visual === 'proctor' ? ' project-card-featured' : ''}`}>
      <ProjectArtwork project={project} />
      <div className="project-content">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-counter">0{index + 1}</span>
        </div>
        <h3>
          {project.name}
          {project.subtitle && <span className="project-subtitle"> — {project.subtitle}</span>}
        </h3>
        <p className="project-summary">{project.summary}</p>
        <div className="project-detail">
          <h4>Problem statement</h4>
          <p>{project.problem}</p>
        </div>
        <div className="project-detail">
          <h4>Main features</h4>
          {project.features.length > 0
            ? <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            : <p>Not specified in the resume.</p>}
        </div>
        <div className="project-tech" aria-label="Technologies used">
          {project.technologies.length > 0
            ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
            : <span>Technologies not specified</span>}
        </div>
        <div className="project-links">
          <span className="project-link-unavailable">Project links not listed in resume</span>
          <span className="project-link-icon" aria-hidden="true"><ArrowUpRight size={17} /></span>
        </div>
      </div>
    </article>
  );
}
