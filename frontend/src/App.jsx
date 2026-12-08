import React, { useState } from 'react';
import { portfolioData } from './data/portfolioData.js';
import { Navbar } from './components/Navbar.jsx';
import { ProfileAvatar, ProjectCover, SkillLogo } from './components/Icons.jsx';
import { CertificatesSection } from './components/CertificatesSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { MediaModal } from './components/MediaModal.jsx';

export default function App() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeMediaProject, setActiveMediaProject] = useState(null);

  const visibleProjects = showAllProjects
    ? portfolioData.projects
    : portfolioData.projects.slice(0, 3);

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        {/* Home / Hero Section */}
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="hero-eyebrow">{portfolioData.heroEyebrow}</p>
              <h1 className="hero-title">
                {portfolioData.fullName},{' '}
                <span className="hero-role">{portfolioData.role}</span>
              </h1>
              <p className="hero-summary">{portfolioData.heroSummary}</p>

              <div className="hero-actions">
                <a
                  href={portfolioData.resumeViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View Resume
                </a>
                <a
                  href={portfolioData.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Download Resume
                </a>
              </div>
            </div>

            <div className="hero-avatar-wrap">
              <ProfileAvatar
                imageSrc={portfolioData.profileImageSrc}
                name={portfolioData.fullName}
              />
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="section">
          <div className="container">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle about-summary">{portfolioData.aboutSummary}</p>

            <div className="stats-grid-3">
              {portfolioData.stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-value-accent">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <h3 className="subsection-title">Education</h3>
            <div className="timeline">
              {portfolioData.education.map((edu, index) => (
                <div key={`${edu.period}-${edu.title}`} className="timeline-item">
                  <span className={`timeline-dot ${index === 0 ? 'timeline-dot-active' : ''}`} />
                  <div className="timeline-card">
                    <span className="timeline-period">{edu.period}</span>
                    <h4 className="timeline-title">{edu.title}</h4>
                    <p className="timeline-meta">
                      {edu.institution} — {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <CertificatesSection />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="container">
            <h2 className="section-title">Skills</h2>
            <p className="section-subtitle">
              The technologies and tools used to build AI, full-stack web, and IoT projects.
            </p>

            <div className="skill-group">
              <h3 className="skill-group-label">Tech skills</h3>
              <div className="skills-grid">
                {portfolioData.techSkills.map((skill) => (
                  <div key={skill.name} className="skill-card">
                    <SkillLogo iconKey={skill.iconKey} />
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3 className="skill-group-label">Tools</h3>
              <div className="skills-grid">
                {portfolioData.tools.map((tool) => (
                  <div key={tool.name} className="skill-card">
                    <SkillLogo iconKey={tool.iconKey} />
                    <span className="skill-name">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fundamentals-row">
              <div className="fundamentals-group">
                <h3 className="skill-group-label">CS Fundamentals</h3>
                <div className="chip-row">
                  {portfolioData.csFundamentals.map((item) => (
                    <span key={item} className="soft-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="fundamentals-group">
                <h3 className="skill-group-label">Soft Skills</h3>
                <div className="chip-row">
                  {portfolioData.softSkills.map((item) => (
                    <span key={item} className="soft-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="container">
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">
              Best projects across AI, full-stack Python web apps, and IoT. Each card shows everything at first glance.
            </p>

            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <ProjectCover
                    coverImage={project.coverImage}
                    variant={project.coverVariant}
                    title={project.title}
                  />

                  <div className="project-card-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    <ul className="tech-chips" aria-label="Tech stack">
                      {project.techStack.map((tech) => (
                        <li key={tech} className="tech-chip">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="project-actions">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline btn-card"
                      >
                        GitHub
                      </a>

                      {project.mediaItems && project.mediaItems.length > 0 ? (
                        <button
                          type="button"
                          className="btn-primary btn-card"
                          onClick={() => setActiveMediaProject(project)}
                        >
                          {project.secondaryLabel}
                        </button>
                      ) : (
                        <a
                          href={project.secondaryUrl || '#home'}
                          target={project.secondaryUrl?.startsWith('#') ? undefined : '_blank'}
                          rel={project.secondaryUrl?.startsWith('#') ? undefined : 'noopener noreferrer'}
                          className="btn-primary btn-card"
                        >
                          {project.secondaryLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {portfolioData.projects.length > 3 && (
              <div className="view-more-wrap">
                <button
                  type="button"
                  className="btn-outline view-more-btn"
                  aria-expanded={showAllProjects}
                  onClick={() => setShowAllProjects((prev) => !prev)}
                >
                  {showAllProjects ? 'View fewer projects' : 'View more projects'}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            Designed and built by {portfolioData.fullName}. {portfolioData.contact.location}.
          </p>
        </div>
      </footer>

      {activeMediaProject && activeMediaProject.mediaItems && (
        <MediaModal
          title={activeMediaProject.title}
          items={activeMediaProject.mediaItems}
          onClose={() => setActiveMediaProject(null)}
        />
      )}
    </div>
  );
}
