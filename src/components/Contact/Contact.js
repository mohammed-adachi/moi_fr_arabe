import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
} from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { personal } from "../../data/portfolioData";
import { useLanguage } from "../../context/LanguageContext";

function Contact() {
  const { t } = useLanguage();

  const contactItems = [
    {
      icon: <FaPhoneAlt />,
      label: t.contact.phone,
      value: personal.phone,
      href: personal.phoneHref,
    },
    {
      icon: <AiOutlineMail />,
      label: t.contact.email,
      value: personal.email,
      href: personal.emailHref,
    },
    {
      icon: <FaWhatsapp />,
      label: t.contact.whatsapp,
      value: personal.phone,
      href: personal.whatsappHref,
      external: true,
    },
    {
      icon: <FaMapMarkerAlt />,
      label: t.contact.city,
      value: t.contact.cityValue,
      href: "https://maps.google.com/?q=Sidi+Kacem,Morocco",
      external: true,
    },
    {
      icon: <FaRegCalendarAlt />,
      label: t.contact.birthDate,
      value: t.contact.birthDateValue,
    },
  ];

  return (
    <Container fluid className="contact-section" id="contact">
      <Container>
        <h1 className="project-heading">
          {t.contact.headingBefore}{" "}
          <strong className="purple">{t.contact.headingAccent}</strong>
        </h1>
        <p className="contact-intro">{t.contact.intro}</p>

        <Row className="contact-grid">
          {contactItems.map((item, index) => {
            const content = (
              <>
                <span className="contact-icon">{item.icon}</span>
                <span className="contact-label">{item.label}</span>
                <span className="contact-value">{item.value}</span>
              </>
            );

            return (
              <Col
                xs={12}
                sm={6}
                md={4}
                lg={4}
                key={index}
                className="contact-col"
              >
                {item.href ? (
                  <a
                    className="contact-card"
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="contact-card">{content}</div>
                )}
              </Col>
            );
          })}
        </Row>
      </Container>
    </Container>
  );
}

export default Contact;
