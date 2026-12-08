import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import { useLanguage } from "../../context/LanguageContext";

function AboutCard() {
  const { t } = useLanguage();

  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            {t.about.cardHello} <span className="purple">{t.home.name}</span>{" "}
            {t.about.cardFrom} <span className="purple">{t.home.city}</span>.
            <br />
            {t.about.cardWorkIntro}{" "}
            <span className="purple">{t.about.cardWorkField}</span>
            {t.about.cardWorkDesc}
            <br />
            {t.about.cardRolePrefix}{" "}
            <span className="purple">{t.about.cardRoleTitle}</span>.
            <br />
            <br />
            {t.about.cardFocusIntro}
          </p>

          <ul>
            {t.about.activities.map((activity, idx) => (
              <li className="about-activity" key={idx}>
                <ImPointRight /> {activity}
              </li>
            ))}
          </ul>

          <p style={{ color: "#64748b" }}>{t.about.quote}</p>
          <footer className="blockquote-footer">{t.home.name}</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
