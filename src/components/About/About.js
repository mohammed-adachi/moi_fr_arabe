import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <>
      {" "}
      <Container fluid className="about-section">
        <Container>
          <Row style={{ justifyContent: "center", padding: "10px" }}>
            <Col
              md={7}
              style={{
                justifyContent: "center",
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
                {t.about.headingBefore}{" "}
                <strong className="purple">{t.about.headingAccent}</strong>
              </h1>
              <Aboutcard />
            </Col>
            <Col
              md={5}
              style={{ paddingTop: "120px", paddingBottom: "50px" }}
              className="about-img"
            >
              <img
                src={laptopImg}
                alt={t.about.imgAlt}
                className="img-fluid"
              />
            </Col>
          </Row>
          <h1 className="project-heading">
            <strong className="purple">{t.about.skillsAccent}</strong>{" "}
            {t.about.skillsAfter}
          </h1>

          <Techstack />
        </Container>
      </Container>
    </>
  );
}

export default About;
