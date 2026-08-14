import {
  Layers3,
  MonitorSmartphone,
  Sparkles,
  Workflow,
} from "lucide-react";

import Container from "../common/Container";

function Stats() {
  const stats = [
    {
      icon: Layers3,
      value: "1",
      label: "Unified Workspace",
      description:
        "Documents, knowledge search, conversations, and insights in one place.",
    },
    {
      icon: Workflow,
      value: "3",
      label: "Simple Workflow Steps",
      description:
        "Upload knowledge, ask naturally, and receive AI-powered insights.",
    },
    {
      icon: Sparkles,
      value: "4",
      label: "Core Product Modules",
      description:
        "AI Search, Knowledge, Conversations, and Workspace Insights.",
    },
    {
      icon: MonitorSmartphone,
      value: "100%",
      label: "Responsive Interface",
      description:
        "Designed to adapt across desktop, tablet, and mobile screens.",
    },
  ];

  return (
    <section className="stats-section">
      <Container>
        <div className="stats-heading">
          <span className="section-label">
            BUILT FOR MODERN TEAMS
          </span>

          <h2>
            Simple by design.
            <span> Powerful in practice.</span>
          </h2>

          <p>
            NexaMind brings essential knowledge workflows
            together in a focused and responsive product
            experience.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                className="stat-card"
                key={stat.label}
              >
                <div className="stat-icon">
                  <Icon size={22} />
                </div>

                <strong className="stat-value">
                  {stat.value}
                </strong>

                <h3>
                  {stat.label}
                </h3>

                <p>
                  {stat.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Stats;