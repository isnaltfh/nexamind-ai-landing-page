import {
  BarChart3,
  FileText,
  FolderOpen,
  MessageSquareText,
  Search,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";

function ProductPreview() {
  return (
    <section
      className="product-preview"
      id="product"
    >
      <Container>
        <div className="product-heading">
          <span className="section-label">
            PRODUCT EXPERIENCE
          </span>

          <h2>
            One intelligent workspace for
            <span> your team's knowledge.</span>
          </h2>

          <p>
            Search documents, explore information,
            and get AI-powered insights from one
            centralized workspace.
          </p>
        </div>

        <div className="product-window">
          <div className="product-window-header">
            <div className="window-dots">
              <span className="window-dot red"></span>
              <span className="window-dot yellow"></span>
              <span className="window-dot green"></span>
            </div>

            <div className="product-window-title">
              NexaMind Workspace
            </div>

            <div className="product-status">
              <span></span>
              Online
            </div>
          </div>

          <div className="product-dashboard">
            <aside className="product-sidebar">
              <div className="product-brand">
                <Sparkles size={20} />
              </div>

              <nav className="product-sidebar-menu">
                <button className="product-nav-item active">
                  <Search size={18} />
                  <span>AI Search</span>
                </button>

                <button className="product-nav-item">
                  <FolderOpen size={18} />
                  <span>Knowledge</span>
                </button>

                <button className="product-nav-item">
                  <MessageSquareText size={18} />
                  <span>Conversations</span>
                </button>

                <button className="product-nav-item">
                  <BarChart3 size={18} />
                  <span>Insights</span>
                </button>
              </nav>
            </aside>

            <div className="product-main">
              <div className="product-main-header">
                <div>
                  <span className="product-eyebrow">
                    AI KNOWLEDGE SEARCH
                  </span>

                  <h3>
                    Search your workspace
                  </h3>
                </div>

                <button className="new-chat-button">
                  <Sparkles size={16} />
                  New Chat
                </button>
              </div>

              <div className="product-search-box">
                <Search size={19} />

                <span>
                  Ask anything about your team's knowledge...
                </span>

                <kbd>⌘ K</kbd>
              </div>

              <div className="product-question">
                <span>
                  How can we improve our onboarding process?
                </span>
              </div>

              <div className="product-answer-card">
                <div className="product-answer-heading">
                  <div className="product-ai-icon">
                    <Sparkles size={18} />
                  </div>

                  <div>
                    <strong>
                      NexaMind AI
                    </strong>

                    <small>
                      Generated from your workspace
                    </small>
                  </div>
                </div>

                <p>
                  Based on the available documentation,
                  the onboarding process can be improved
                  by centralizing training materials,
                  standardizing initial workflows, and
                  giving new team members faster access
                  to internal knowledge.
                </p>

                <div className="product-source-list">
                  <div className="product-source">
                    <FileText size={16} />

                    <div>
                      <strong>
                        Employee Onboarding Guide.pdf
                      </strong>

                      <span>
                        Relevant source
                      </span>
                    </div>
                  </div>

                  <div className="product-source">
                    <FileText size={16} />

                    <div>
                      <strong>
                        Team Operations Handbook.pdf
                      </strong>

                      <span>
                        Relevant source
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <aside className="product-insights">
              <span className="product-eyebrow">
                WORKSPACE INSIGHTS
              </span>

              <div className="insight-card">
                <span>
                  Documents
                </span>

                <strong>
                  128
                </strong>

                <small>
                  Demo workspace
                </small>
              </div>

              <div className="insight-card">
                <span>
                  Knowledge Sources
                </span>

                <strong>
                  24
                </strong>

                <small>
                  Demo workspace
                </small>
              </div>

              <div className="insight-card">
                <span>
                  AI Queries
                </span>

                <strong>
                  1.2K
                </strong>

                <small>
                  Demo metric
                </small>
              </div>
            </aside>
          </div>
        </div>

        <p className="product-demo-note">
          Product interface and metrics shown above are
          conceptual demo content created for this project.
        </p>
      </Container>
    </section>
  );
}

export default ProductPreview;