import React from "react";
import {
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiPhp,
  SiMysql,
  SiGithub,
  SiXampp,
} from "react-icons/si";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaProjectDiagram,
  FaSitemap,
  FaWindows,
} from "react-icons/fa";
import { MdApi, MdDevices, MdDesignServices } from "react-icons/md";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import vsCode from "../../Assets/TechIcons/vscode.svg";
import { useLanguage } from "../../context/LanguageContext";
import "./Techstack.css";

function SkillIcon({ skill }) {
  if (skill.img) {
    return (
      <div className="skill-icon-box">
        <img
          src={skill.img}
          alt={skill.name}
          className="skill-icon-img"
          loading="lazy"
        />
      </div>
    );
  }

  const Icon = skill.Icon;
  return (
    <div className="skill-icon-box">
      <Icon
        className="skill-icon"
        style={{ color: skill.color || "currentColor" }}
        aria-hidden="true"
      />
    </div>
  );
}

function Techstack() {
  const { isRtl, t } = useLanguage();

  const categories = [
    {
      title: t.about.categories.frontend,
      icon: FaCode,
      accent: "#a855f7",
      skills: [
        { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", Icon: SiCss3, color: "#1572B6" },
        { name: "JavaScript", img: Javascript },
        { name: "React.js", img: ReactIcon },
        { name: "Tailwind CSS", img: Tailwind },
        { name: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
        { name: "Responsive Design", Icon: MdDevices, color: "#38BDF8" },
        { name: "UI/UX Design", Icon: MdDesignServices, color: "#F472B6" },
      ],
    },
    {
      title: t.about.categories.backend,
      icon: FaServer,
      accent: "#38bdf8",
      skills: [
        { name: "PHP", Icon: SiPhp, color: "#777BB4" },
        {
          name: "Conception et développement d'API REST",
          Icon: MdApi,
          color: "#10B981",
          fullWidth: true,
        },
      ],
    },
    {
      title: t.about.categories.database,
      icon: FaDatabase,
      accent: "#10b981",
      skills: [
        { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
        { name: "SQL", Icon: FaDatabase, color: "#F59E0B" },
        { name: "Merise", Icon: FaProjectDiagram, color: "#8B5CF6" },
        { name: "UML", Icon: FaSitemap, color: "#EC4899" },
      ],
    },
    {
      title: t.about.categories.tools,
      icon: FaTools,
      accent: "#f59e0b",
      skills: [
        { name: "Git", img: Git },
        { name: "GitHub", Icon: SiGithub, color: "#F8FAFC" },
        { name: "Visual Studio Code", img: vsCode },
        { name: "XAMPP", Icon: SiXampp, color: "#FB7A24" },
        { name: "WAMP", Icon: FaWindows, color: "#0078D6" },
      ],
    },
  ];

  return (
    <div className="techstack-container">
      <div className="skills-bento-grid">
        {categories.map((category) => {
          const CategoryIcon = category.icon;
          return (
            <section
              className="skills-card"
              key={category.title}
              style={{ "--card-accent": category.accent }}
            >
              <header
                className="skills-card-header"
                dir={isRtl ? "rtl" : "ltr"}
              >
                <span className="skills-card-header-icon" aria-hidden="true">
                  <CategoryIcon />
                </span>
                <h3 className="skills-card-title">{category.title}</h3>
              </header>

              <div className="skills-items-grid" dir="ltr">
                {category.skills.map((skill) => (
                  <div
                    className={`skill-item ${
                      skill.fullWidth ? "skill-item--full" : ""
                    }`}
                    key={skill.name}
                  >
                    <SkillIcon skill={skill} />
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default Techstack;
