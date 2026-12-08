import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { useLanguage } from "../../context/LanguageContext";

const cvUrl = `${process.env.PUBLIC_URL}/cv.pdf`;

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

function ResumeNew() {
  const { t } = useLanguage();
  const [numPages, setNumPages] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [pageWidth, setPageWidth] = useState(760);

  useEffect(() => {
    function updateWidth() {
      const width = Math.min(window.innerWidth - 80, 820);
      setPageWidth(Math.max(width, 280));
    }

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div>
      <Container fluid className="resume-section">
        <Container>
          <Row style={{ justifyContent: "center", paddingBottom: "40px" }}>
            <Col md={9} className="resume-empty">
              <Card className="quote-card-view">
                <Card.Body>
                  <h2 className="resume-empty-title">
                    {t.resume.titleBefore}{" "}
                    <span className="purple">{t.resume.titleAccent}</span>
                  </h2>
                  <p>{t.resume.subtitle}</p>
                  <div className="cv-actions">
                    <a
                      className="cv-btn cv-btn-view"
                      href={cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaFilePdf aria-hidden="true" />
                      <span>{t.resume.viewBtn}</span>
                    </a>
                    <a
                      className="cv-btn cv-btn-download"
                      href={cvUrl}
                      download="CV_Abdellah_Bouziane.pdf"
                    >
                      <FaDownload aria-hidden="true" />
                      <span>{t.resume.downloadBtn}</span>
                    </a>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
            <Col md={9} className="resume-empty">
              <div className="cv-preview-wrapper">
                {loadError ? (
                  <p className="cv-preview-fallback">
                    {t.resume.fallbackPrefix}{" "}
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.resume.fallbackLink}
                    </a>
                    .
                  </p>
                ) : (
                  <Document
                    file={cvUrl}
                    className="cv-document"
                    onLoadSuccess={({ numPages: total }) =>
                      setNumPages(total)
                    }
                    onLoadError={() => setLoadError(true)}
                    loading={
                      <p className="cv-preview-loading">{t.resume.loading}</p>
                    }
                    error={
                      <p className="cv-preview-fallback">{t.resume.error}</p>
                    }
                  >
                    {numPages &&
                      Array.from({ length: numPages }, (_, index) => (
                        <Page
                          key={`page_${index + 1}`}
                          pageNumber={index + 1}
                          width={pageWidth}
                          className="cv-page"
                        />
                      ))}
                  </Document>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
    </div>
  );
}

export default ResumeNew;
