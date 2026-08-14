import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";

import Container from "../common/Container";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <Container className="navbar-container">
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <span className="navbar-logo-icon">
            <Sparkles size={20} />
          </span>

          <span>
            NexaMind
            <strong>AI</strong>
          </span>
        </a>

        <nav
          className={`navbar-menu ${
            isMenuOpen ? "navbar-menu-open" : ""
          }`}
        >
          <a
            href="#home"
            onClick={closeMenu}
          >
            Home
          </a>

          <a
            href="#features"
            onClick={closeMenu}
          >
            Features
          </a>

          <a
            href="#how-it-works"
            onClick={closeMenu}
          >
            How It Works
          </a>

          <a
            href="#pricing"
            onClick={closeMenu}
          >
            Pricing
          </a>

          <a
            href="#faq"
            onClick={closeMenu}
          >
            FAQ
          </a>
        </nav>

        <div className="navbar-actions">
          <a
            href="#product"
            className="navbar-login"
          >
            Sign In
          </a>

          <a
            href="#pricing"
            className="navbar-cta"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </Container>
    </header>
  );
}

export default Navbar;