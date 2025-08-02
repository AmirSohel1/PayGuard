import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-bg-secondary text-text-secondary py-8 mt-10 border-t border-border-dark animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Branding Section */}
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            PayGuard
          </h2>
          <p className="mt-2 text-text-secondary text-base leading-relaxed">
            Secure your transactions with PayGuard — fast, safe, and seamless.
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Quick Links
          </h3>
          <Link
            to="/about"
            className="text-text-secondary hover:text-accent-blue transition-colors duration-200"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-text-secondary hover:text-accent-blue transition-colors duration-200"
          >
            Contact
          </Link>
          <Link
            to="/faq"
            className="text-text-secondary hover:text-accent-blue transition-colors duration-200"
          >
            FAQs
          </Link>
          <Link
            to="/terms"
            className="text-text-secondary hover:text-accent-blue transition-colors duration-200"
          >
            Terms of Service
          </Link>
          <Link
            to="/privacy"
            className="text-text-secondary hover:text-accent-blue transition-colors duration-200"
          >
            Privacy Policy
          </Link>
        </div>

        {/* Social Media Section */}
        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-4">
            Follow Us
          </h3>
          <div className="flex space-x-6">
            <a
              href="https://github.com/amirsoheldev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent-blue text-2xl transition-colors duration-200"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/amirsohel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent-blue text-2xl transition-colors duration-200"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/amirsohel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent-blue text-2xl transition-colors duration-200"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 text-sm text-text-secondary opacity-70">
        &copy; {new Date().getFullYear()} PayGuard. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
