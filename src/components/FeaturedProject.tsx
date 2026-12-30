import React from "react";
import { ArrowUpRight, Github, Play } from "lucide-react";
import type { Project } from "../data";
import type { Translations } from "../i18n";

interface FeaturedProjectProps {
  project: Project;
  labels: Translations["projects"];
  onSelect: (project: Project) => void;
}

/** Caso de estudo: imagem real do produto ao lado do problema e da contribuição. */
export function FeaturedProject({ project, labels, onSelect }: FeaturedProjectProps) {
  const mobileShot = project.galleryImages?.find((src) => /-mobile\.\w+$/.test(src));
  const inDevelopment = project.status === "in_development";

  return (
    <article className="case reveal-card">
      <button
        type="button"
        className={`case-media ${mobileShot ? "has-phone" : ""}`}
        onClick={() => onSelect(project)}
        aria-label={`${labels.viewDetails}: ${project.name}`}
      >
        {project.coverImage && (
          <img className="case-shot" src={project.coverImage} alt="" loading="lazy" width={1440} height={900} />
        )}
        {mobileShot && (
          <img className="case-phone" src={mobileShot} alt="" loading="lazy" width={600} height={1298} />
        )}
      </button>

      <div className="case-body">
        <h3 className="case-title">{project.name}</h3>
        <p className="case-subtitle">{project.subtitle}</p>
        {inDevelopment && <p className="case-status">{labels.inDevelopment}</p>}
        <p className="case-summary">{project.summary}</p>

        {project.contribution && project.contribution.length > 0 && (
          <>
            <h4 className="case-label">{labels.contribution}</h4>
            <ul className="case-list">
              {project.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}

        <p className="case-tech">{project.tech.join(", ")}</p>

        <div className="case-links">
          {project.demo && (
            <a className="btn solid" href={project.demo} target="_blank" rel="noopener noreferrer">
              {inDevelopment ? labels.visitRestricted : labels.visit} <ArrowUpRight size={15} />
            </a>
          )}
          {project.github && (
            <a className="btn outline" href={project.github} target="_blank" rel="noopener noreferrer">
              <Github size={15} /> {labels.code}
            </a>
          )}
          <button type="button" className="btn text" onClick={() => onSelect(project)}>
            {project.videoUrl && <Play size={14} />}
            {project.videoUrl ? labels.detailsAndVideo : labels.viewDetails}
          </button>
        </div>
      </div>
    </article>
  );
}
