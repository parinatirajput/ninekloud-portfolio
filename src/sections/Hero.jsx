
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowDown, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="hero-greeting">Hello, I'm</p>

        <h1>
          Parinati <span>Rajput</span>
        </h1>

        <h2>Linux System Administrator | Cloud & DevOps</h2>

        <p className="hero-description">
          Building reliable infrastructure, automating operations,
          and designing scalable cloud solutions using Linux,
          AWS, Kubernetes, and Terraform.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work <ArrowDown size={18} />
          </a>

          <a href="mailto:your-email@example.com" className="btn-outline">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <Github size={22} />
          </a>

          <a
            href="https://linkedin.com/in/parinatirajput"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={22} />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="terminal-card">
          <div className="terminal-header">
            <span />
            <span />
            <span />
            <p>macbook — terminal</p>
          </div>

          <div className="terminal-body">
            <p><Terminal size={15} /> parinati@portfolio ~ % whoami</p>
            <h3>Linux System Administrator</h3>
            <p>parinati@portfolio ~ % kubectl get skills</p>
            <p className="terminal-success">Linux · AWS · Kubernetes · Terraform</p>
            <p>parinati@portfolio ~ % status</p>
            <p className="terminal-success">Infrastructure Engineer | Available</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

