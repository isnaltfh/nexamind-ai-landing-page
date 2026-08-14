import {
  FileUp,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: FileUp,
      title: "Upload Your Knowledge",
      description:
        "Bring documents, notes, and important workspace information into one centralized knowledge hub.",
    },
    {
      number: "02",
      icon: MessageSquareText,
      title: "Ask Naturally",
      description:
        "Ask questions using natural language without manually searching through multiple files.",
    },
    {
      number: "03",
      icon: Sparkles,
      title: "Get AI-Powered Insights",
      description:
        "Receive concise answers and useful insights based on the knowledge available in your workspace.",
    },
  ];

  return (
    <section
      className="how-it-works"
      id="how-it-works"
    >
      <Container>
        <div className="how-heading">
          <span className="section-label">
            HOW IT WORKS
          </span>

          <h2>
            From knowledge to insight
            <span> in three simple steps.</span>
          </h2>

          <p>
            NexaMind helps teams turn scattered information
            into accessible knowledge without adding complexity
            to their daily workflow.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                className="step-wrapper"
                key={step.number}
              >
                <article className="step-card">
                  <span className="step-number">
                    {step.number}
                  </span>

                  <div className="step-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>

                {index < steps.length - 1 && (
                  <div className="step-connector">
                    <span></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default HowItWorks;