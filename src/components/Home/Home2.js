import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import { useLanguage } from "../../context/LanguageContext";

const myImg = `${process.env.PUBLIC_URL}/photo.png`;

function Home2() {
  const { t } = useLanguage();

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              {t.home.introTitleBefore}{" "}
              <span className="purple">{t.home.introTitleAccent}</span>
            </h1>
            <p className="home-about-body">
              {t.home.introP1Part1}{" "}
              <b className="purple">{t.home.name}</b>
              {t.home.introP1Part2}{" "}
              <b className="purple">{t.home.title}</b>{" "}
              {t.home.introP1Part3} <b className="purple">{t.home.city}</b>
              {t.home.introP1Part4}
              <br />
              <br />
              {t.home.introP2}
              <br />
              <br />
              {t.home.introP3Start}{" "}
              <i>
                <b className="purple">{t.home.introP3Accent}</b>
              </i>{" "}
              {t.home.introP3End}
              <br />
              <br />
              {t.home.introP4Start}{" "}
              <b className="purple">{t.home.introP4Accent}</b>{" "}
              {t.home.introP4End}
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.15}
              glareColor="#B967F5"
              glarePosition="all"
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
            >
              <div className="profile-photo-frame">
                <img
                  src={myImg}
                  className="profile-photo"
                  alt={t.home.name}
                />
              </div>
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
