import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import {
  FaShoppingCart,
  FaTasks,
  FaLaptopCode,
  FaLayerGroup,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

const projectIcons = {
  cart: FaShoppingCart,
  tasks: FaTasks,
  portfolio: FaLaptopCode,
};

function ProjectCards(props) {
  const { t } = useLanguage();
  const Icon = projectIcons[props.iconKey] || FaLayerGroup;
  const technologies = props.technologies || [];
  const features = props.features || [];

  return (
    <Card className="project-card-view">
      <div className="project-card-icon" aria-hidden="true">
        <Icon />
      </div>
      <Card.Body>
        <Card.Title className="project-card-title">{props.title}</Card.Title>
        <Card.Text className="project-card-description">
          {props.description}
        </Card.Text>

        {features.length > 0 && (
          <ul className="project-features">
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        )}

        {technologies.length > 0 && (
          <div className="project-tech-badges">
            {technologies.map((tech, index) => (
              <span className="project-tech-badge" key={index}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {(props.ghLink || (!props.isBlog && props.demoLink)) && (
          <div className="project-actions">
            {props.ghLink && (
              <Button variant="primary" href={props.ghLink} target="_blank">
                <BsGithub /> &nbsp;
                {props.isBlog ? t.projects.blogBtn : t.projects.sourceBtn}
              </Button>
            )}

            {!props.isBlog && props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                style={{ marginInlineStart: "10px" }}
              >
                <CgWebsite /> &nbsp;
                {t.projects.demoBtn}
              </Button>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
