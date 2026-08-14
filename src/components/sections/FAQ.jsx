import { useState } from "react";
import { ChevronDown } from "lucide-react";

import Container from "../common/Container";
import { faqs } from "../../data/faqs";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section
      className="faq"
      id="faq"
    >
      <Container className="faq-container">
        <div className="faq-heading">
          <span className="section-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Questions?
            <span> We have answers.</span>
          </h2>

          <p>
            Learn more about the NexaMind concept,
            product experience, and the purpose behind
            this portfolio project.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                className={
                  isActive
                    ? "faq-item active"
                    : "faq-item"
                }
                key={faq.question}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                >
                  <span>
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className="faq-chevron"
                  />
                </button>

                <div className="faq-answer">
                  <div>
                    <p>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default FAQ;