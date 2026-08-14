import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";

function CTA() {
  return (
    <section
      className="cta-section"
      id="cta"
    >
      <Container>
        <div className="cta-card">
          <div className="cta-glow cta-glow-one"></div>
          <div className="cta-glow cta-glow-two"></div>

          <div className="cta-content">
            <div className="cta-badge">
              <Sparkles size={16} />
              AI-powered knowledge workspace
            </div>

            <h2>
              Turn scattered knowledge into
              <span> smarter decisions.</span>
            </h2>

            <p>
              Explore how NexaMind combines intelligent
              search, centralized knowledge, and AI-powered
              insights in one modern workspace.
            </p>

            <div className="cta-actions">
              <a
                href="#product"
                className="cta-primary-button"
              >
                Explore Product
                <ArrowRight size={18} />
              </a>

              <a
                href="#features"
                className="cta-secondary-button"
              >
                View Features
              </a>
            </div>

            <div className="cta-benefits">
              <span>
                <CheckCircle2 size={16} />
                Responsive Design
              </span>

              <span>
                <CheckCircle2 size={16} />
                Interactive UI
              </span>

              <span>
                <CheckCircle2 size={16} />
                Built with React
              </span>
            </div>
          </div>

          <div className="cta-visual">
            <div className="cta-orbit orbit-one">
              <span></span>
            </div>

            <div className="cta-orbit orbit-two">
              <span></span>
            </div>

            <div className="cta-ai-core">
              <Sparkles size={38} />

              <span>
                NexaMind
              </span>

              <small>
                AI Workspace
              </small>
            </div>
          </div>
        </div>

        <p className="cta-project-note">
          NexaMind AI is a fictional product concept created
          as a frontend portfolio project.
        </p>
      </Container>
    </section>
  );
}

export default CTA;