import {
  Quote,
  Sparkles,
} from "lucide-react";

import Container from "../common/Container";
import { testimonials } from "../../data/testimonials";

function Testimonials() {
  return (
    <section
      className="testimonials"
      id="testimonials"
    >
      <Container>
        <div className="testimonials-heading">
          <span className="section-label">
            CONCEPT FEEDBACK
          </span>

          <h2>
            Designed around
            <span> real team challenges.</span>
          </h2>

          <p>
            These fictional user personas illustrate how
            NexaMind could support different roles in a
            modern workplace.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article
              className="testimonial-card"
              key={testimonial.name}
            >
              <div className="testimonial-top">
                <div className="testimonial-quote-icon">
                  <Quote size={22} />
                </div>

                <Sparkles
                  className="testimonial-sparkle"
                  size={17}
                />
              </div>

              <blockquote>
                “{testimonial.quote}”
              </blockquote>

              <div className="testimonial-person">
                <div className="testimonial-avatar">
                  {testimonial.initials}
                </div>

                <div>
                  <strong>
                    {testimonial.name}
                  </strong>

                  <span>
                    {testimonial.role}
                    {" · "}
                    Fictional Persona
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="testimonial-note">
          Testimonials shown are fictional personas created
          solely to demonstrate the product interface and
          landing-page experience.
        </p>
      </Container>
    </section>
  );
}

export default Testimonials;