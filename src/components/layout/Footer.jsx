import Container from "../common/Container";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-mark">✦</span>

              <span>
                NexaMind
                <strong>AI</strong>
              </span>
            </a>

            <p>
              A fictional AI-powered workspace concept designed
              to demonstrate modern frontend development,
              responsive UI, and interactive React components.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/isnaltfh"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/dede-latifa-isnaini-3837542a4/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://isnaltfh.github.io/Portofolio_Dede-Latifa-Isnaini/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h3>Product</h3>

              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#product">Product Preview</a>
              <a href="#pricing">Pricing</a>
            </div>

            <div className="footer-column">
              <h3>Resources</h3>

              <a href="#faq">FAQ</a>
              <a href="#testimonials">Concept Feedback</a>
              <a href="#cta">Explore Product</a>
            </div>

            <div className="footer-column">
              <h3>Developer</h3>

              <a
                href="https://github.com/isnaltfh"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/dede-latifa-isnaini-3837542a4/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://isnaltfh.github.io/Portofolio_Dede-Latifa-Isnaini/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>
            © {currentYear} NexaMind AI. Portfolio Concept Project.
          </p>

          <p>
            Designed & developed by{" "}
            <a
              href="https://isnaltfh.github.io/Portofolio_Dede-Latifa-Isnaini/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dede Latifa Isnaini
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;