import Container from "../common/Container";
import { features } from "../../data/features";

function Features() {
  return (
    <section
      className="features"
      id="features"
    >
      <Container>
        <div className="features-heading">
          <span className="section-label">
            POWERFUL FEATURES
          </span>

          <h2>
            Everything your team needs to
            <span> work smarter.</span>
          </h2>

          <p>
            NexaMind combines intelligent search,
            AI-powered assistance, and organized knowledge
            into one modern workspace.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className="feature-card"
                key={feature.title}
              >
                <div className="feature-icon">
                  <Icon size={24} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="feature-number">
                  0
                  {features.indexOf(feature) + 1}
                </span>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Features;