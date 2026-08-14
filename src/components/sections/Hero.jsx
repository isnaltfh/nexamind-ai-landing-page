import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
    >
      <Container className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />

            <span>
              AI-powered workspace for modern teams
            </span>
          </div>

          <h1 className="hero-title">
            Turn your team's
            <span> knowledge into answers.</span>
          </h1>

          <p className="hero-description">
            NexaMind helps teams search, understand, and organize
            information using an intelligent AI-powered workspace.
          </p>

          <div className="hero-actions">
            <a
              href="#product"
              className="hero-primary-button"
            >
              Explore NexaMind
              <ArrowRight size={18} />
            </a>

            <a
              href="#features"
              className="hero-secondary-button"
            >
              View Features
            </a>
          </div>

          <div className="hero-benefits">
            <span>
              <CheckCircle2 size={16} />
              No credit card
            </span>

            <span>
              <CheckCircle2 size={16} />
              Easy setup
            </span>

            <span>
              <CheckCircle2 size={16} />
              Team-ready
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="dashboard-card">
            <div className="dashboard-header">
              <div>
                <span className="dashboard-dot red"></span>
                <span className="dashboard-dot yellow"></span>
                <span className="dashboard-dot green"></span>
              </div>

              <span className="dashboard-label">
                NexaMind Workspace
              </span>
            </div>

            <div className="dashboard-body">
              <aside className="dashboard-sidebar">
                <div className="sidebar-logo">
                  <Sparkles size={18} />
                </div>

                <div className="sidebar-item active">
                  <Search size={17} />
                </div>

                <div className="sidebar-item">
                  <FileText size={17} />
                </div>
              </aside>

              <div className="dashboard-content">
                <span className="dashboard-small-label">
                  AI KNOWLEDGE SEARCH
                </span>

                <h3>
                  What would you like to know?
                </h3>

                <div className="dashboard-search">
                  <Search size={18} />

                  <span>
                    Search your team's knowledge...
                  </span>
                </div>

                <div className="dashboard-answer">
                  <div className="answer-icon">
                    <Sparkles size={17} />
                  </div>

                  <div>
                    <strong>
                      AI-generated answer
                    </strong>

                    <p>
                      NexaMind found the most relevant
                      information across your workspace
                      and summarized it instantly.
                    </p>
                  </div>
                </div>

                <div className="dashboard-sources">
                  <div>
                    <FileText size={15} />
                    Product Strategy.pdf
                  </div>

                  <div>
                    <FileText size={15} />
                    Research Notes.pdf
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;