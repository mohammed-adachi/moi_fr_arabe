import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { personal } from "../data/portfolioData";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>{t.footer.credit}</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>{t.footer.copyright(year)}</h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a href={personal.phoneHref} aria-label={t.footer.phoneAria}>
                <FaPhoneAlt />
              </a>
            </li>
            <li className="social-icons">
              <a href={personal.emailHref} aria-label={t.footer.emailAria}>
                <AiOutlineMail />
              </a>
            </li>
            <li className="social-icons">
              <a
                href={personal.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsappAria}
              >
                <FaWhatsapp />
              </a>
            </li>
            <li className="social-icons">
              <a
                href="https://maps.google.com/?q=Sidi+Kacem,Morocco"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.locationAria}
              >
                <FaMapMarkerAlt />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
