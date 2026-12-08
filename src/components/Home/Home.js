import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Home2 from "./Home2";
import Type from "./Type";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { personal } from "../../data/portfolioData";
import { useLanguage } from "../../context/LanguageContext";

function Home() {
  const { t } = useLanguage();

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                {t.home.greeting}{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                {t.home.iam}
                <strong className="main-name"> {t.home.name}</strong>
              </h1>

              <div style={{ padding: 50, textAlign: "start" }}>
                <Type />
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
              <img
                src={homeLogo}
                alt={t.home.heroImgAlt}
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />

      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <h1>{t.home.contactHeading}</h1>
            <p>
              {t.home.contactPrefix}{" "}
              <span className="purple">{t.home.contactPhone}</span>{" "}
              {t.home.contactOr}{" "}
              <span className="purple">{t.home.contactEmail}</span>
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href={personal.phoneHref}
                  className="icon-colour home-social-icons"
                  aria-label={t.home.phoneAria}
                >
                  <FaPhoneAlt />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href={personal.emailHref}
                  className="icon-colour home-social-icons"
                  aria-label={t.home.emailAria}
                >
                  <AiOutlineMail />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href={personal.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label={t.home.whatsappAria}
                >
                  <FaWhatsapp />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
