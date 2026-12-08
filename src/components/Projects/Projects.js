import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCards";
import { projects } from "../../data/portfolioData";
import { useLanguage } from "../../context/LanguageContext";

function Projects() {
  const { lang, t } = useLanguage();
  const isFr = lang === "fr";

  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          {t.projects.headingBefore}{" "}
          <strong className="purple">{t.projects.headingAccent}</strong>
        </h1>
        <p className="project-intro">{t.projects.intro}</p>

        {projects.length > 0 ? (
          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            {projects.map((project, index) => (
              <Col xs={12} md={6} lg={4} className="project-card" key={index}>
                <ProjectCard
                  iconKey={project.iconKey}
                  isBlog={project.isBlog ?? false}
                  title={isFr && project.titleFr ? project.titleFr : project.title}
                  description={
                    isFr && project.descriptionFr
                      ? project.descriptionFr
                      : project.description
                  }
                  features={
                    isFr && project.featuresFr
                      ? project.featuresFr
                      : project.features
                  }
                  technologies={project.technologies}
                  ghLink={project.ghLink}
                  demoLink={project.demoLink}
                />
              </Col>
            ))}
          </Row>
        ) : (
          <Row style={{ justifyContent: "center", paddingBottom: "60px" }}>
            <Col md={8} className="projects-empty">
              <h3>{t.projects.emptyTitle}</h3>
              <p>{t.projects.emptyDesc}</p>
              <Link className="btn btn-primary" to="/contact">
                {t.projects.emptyCta}
              </Link>
            </Col>
          </Row>
        )}
      </Container>
    </Container>
  );
}

export default Projects;
