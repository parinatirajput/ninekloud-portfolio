

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Award, BriefcaseBusiness,
  Cloud, Code2, Database, ExternalLink, Globe,
  GraduationCap, Mail, MapPin, Menu, Monitor, Network,
  Server, ShieldCheck, Terminal, X, Zap
} from "lucide-react";
import "./App.css";

const profile = {
  name: "Parinati Rajput",
  role: "Cloud & DevOps Engineer",
  email: "parinatirajput@gmail.com",
  location: "Indore, Madhya Pradesh, India",
  github: "https://github.com/parinatirajput",
  linkedin: "https://linkedin.com/in/parinatirajput",
  medium: "https://medium.com/@parinatirajput"
};

const skills = [
  { title: "Cloud Platforms", icon: Cloud, items: ["AWS", "EC2", "EKS", "ECS", "S3", "RDS", "IAM", "VPC", "Route 53"] },
  { title: "Infrastructure as Code", icon: Code2, items: ["Terraform", "CloudFormation", "Ansible", "Ansible Roles"] },
  { title: "Containers & Orchestration", icon: Server, items: ["Docker", "Kubernetes", "Helm", "kubectl"] },
  { title: "CI/CD & Version Control", icon: Zap, items: ["Jenkins", "Git", "GitHub", "GitHub Actions"] },
  { title: "Monitoring & Observability", icon: Monitor, items: ["Prometheus", "Grafana", "CloudWatch", "InfluxDB", "Telegraf"] },
  { title: "Programming & Scripting", icon: Terminal, items: ["Python", "Bash", "Shell Scripting", "YAML", "JavaScript"] },
  { title: "Networking & Systems", icon: Network, items: ["Linux", "RHEL", "AlmaLinux", "DNS", "SSH", "VLAN", "NIC Bonding", "Nginx"] },
  { title: "Databases & Repositories", icon: Database, items: ["MySQL", "PostgreSQL", "DynamoDB", "JFrog Artifactory", "Nexus"] }
];

const projects = [
  {
    number: "01",
    title: "Cloud-Native URL Shortener Platform",
    description: "Built a cloud-native URL shortener using Flask and DynamoDB, deployed on Amazon EKS with Terraform-managed infrastructure.",
    stack: ["Python", "Flask", "AWS EKS", "DynamoDB", "Terraform", "Docker", "Helm", "Jenkins"],
    category: "Cloud & DevOps",
    icon: Cloud,
    link: "https://github.com/parinatirajput/aws-eks-url-shortener"
  },
  {
    number: "02",
    title: "Automated TIG Stack Deployment",
    description: "Created reusable Ansible roles to automate deployment and configuration of Telegraf, InfluxDB and Grafana.",
    stack: ["Ansible", "Ansible Roles", "Linux", "Telegraf", "InfluxDB", "Grafana", "YAML"],
    category: "Automation",
    icon: Monitor,
    link: "https://github.com/parinatirajput/TIG_Role"
  },
  {
    number: "03",
    title: "Vehicle Number Plate Recognition",
    description: "Developed an application to detect vehicle registration numbers from images and retrieve vehicle information through an external RTO API.",
    stack: ["Python", "Flask", "OpenCV", "EasyOCR", "REST API", "HTML", "CSS", "JavaScript"],
    category: "AI & Computer Vision",
    icon: Code2,
    link: "https://github.com/parinatirajput/rto-app"
  },
  {
    number: "04",
    title: "Kubernetes and Docker Management Portal",
    description: "Developed a web-based Kubernetes management application that allows users to perform cluster operations. Integrated a Python CGI backend with a web interface.",
    stack: ["Python", "Python CGI", "Kubernetes", "Docker", "kubectl", "Linux", "JavaScript"],
    category: "Cloud & DevOps",
    icon: Server,
    link: "https://github.com/parinatirajput/docker_commandLine_Js"
  },
  {
    number: "05",
    title: "Face Recognition Automation",
    description: "Implemented face recognition automation that sends an email notification to the team when an authorized user is recognized.",
    stack: ["Python 3.8", "OpenCV", "NumPy", "LBPH", "Haar Cascade", "PyWhatKit"],
    category: "AI & Computer Vision",
    icon: ShieldCheck,
    link: "https://github.com/parinatirajput/face_recognization"
  },
  {
    number: "06",
    title: "AI Incident Response Platform",
    description: "Developing an AI-assisted incident response platform combining Kubernetes diagnostics, monitoring and intelligent incident analysis.",
    stack: ["React", "FastAPI", "AWS EKS", "Terraform", "LangChain", "Amazon Bedrock", "DynamoDB", "Prometheus", "Grafana"],
    category: "Cloud & DevOps",
    icon: Network,
    link: "",
    inProgress: true
  }
];

const certifications = [
  {
    title: "Certified Kubernetes Administrator",
    short: "CKA",
    issuer: "The Linux Foundation",
    image: "/certificates/cka.png",
    verify: "https://www.credly.com/badges/6eebc180-0a1a-4377-bed7-d38084caf0c7/public_url"
  },
  {
    title: "AWS Solutions Architect – Associate",
    short: "SAA-C03",
    issuer: "Amazon Web Services",
    image: "/certificates/aws-saa.png",
    verify: "https://www.credly.com/badges/4dfe5da7-8279-43b1-b718-0e6cf667e10e/public_url"
  },
  {
    title: "Red Hat Certified System Administrator",
    short: "RHCSA",
    issuer: "Red Hat",
    image: "/certificates/rhcsa.png",
    verify: "https://rhtapps.redhat.com/verify?certId=220-015-879"
  }
];

const experience = [
  {
    date: "May 2022 – Oct 2025",
    role: "Linux System Administrator",
    company: "Digivalet",
    location: "Indore, India",
    details: [
      "Automated 85% of provisioning and configuration activities across 80+ servers using Ansible, reducing setup time from days to approximately 1.5 hours.",
      "Built Jenkins CI/CD pipelines and provisioned AWS infrastructure using Terraform.",
      "Deployed and managed Kubernetes workloads using Docker and Helm.",
      "Modernized 30+ CentOS 7 servers to AlmaLinux 9 and supported production backup and recovery using Bacula.",
      "Implemented monitoring with Grafana and CloudWatch and troubleshot Linux networking, DNS, VLANs and NIC bonding."
    ]
  },
  {           
    date: "Dec 2021 – Jan 2022",
    role: "RHCE Training Intern",
    company: "IPSR Solutions Ltd.",
    location: "Kottayam",
    details: [        
      "Created Ansible playbooks and roles to automate user provisioning, package management and system updates.",
      "Worked with variables, templates, loops, handlers and task control."
    ]               
  }, 
  {
    date: "Mar 2021 – Sep 2021",
    role: "DevOps Intern",
    company: "LinuxWorld Informatics Pvt. Ltd.",
    location: "Jaipur",
    details: [
      "Worked on a vehicle number plate recognition application using web technologies and RTO API integration."
    ]
  }
    
];

const filters = ["All", "Cloud & DevOps", "Automation", "AI & Computer Vision"];

function Reveal({ children, className = "", delay = 0 }) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`reveal-pending ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function CountUp({ value, suffix = "", duration = 1800 }) {
  const elementRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let animationFrame;
    let startTime;

    const target = Number(value);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;

        const progress = Math.min(
          (timestamp - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setCount(Math.floor(easedProgress * target));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.5 });

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value, duration]);

  return (
    <strong ref={elementRef}>
      {count}{suffix}
    </strong>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState(0);

  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="background-grid" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">PR.</span>
          <span>Parinati Rajput</span>
        </a>

        <button
          className="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          {["About", "Experience", "Skills", "Projects", "Certifications", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href={`mailto:${profile.email}`} onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-pill">
              <span className="status-dot" />
              CLOUD · DEVOPS · AUTOMATION
            </div>
            <p className="hero-intro">Hello, I'm {profile.name}</p>
            <h1>
              Building reliable
              <span> cloud infrastructure </span>
              and smarter systems.
            </h1>
            <p className="hero-description">
              A Cloud & DevOps Engineer focused on cloud infrastructure,
              automation, Kubernetes and reliable production systems.
              I turn complex operations into scalable solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={16} /> {profile.location}</span>
              <span><BriefcaseBusiness size={16} /> 4 years experience</span>
            </div>
          </div>
           
<div className="hero-art">
  <div className="portrait-card">
    <img src="/profile-colour.jpg" alt="Parinati Rajput" />
  </div>

  <div className="hero-badge badge-aws">
    <img src="/badges/badge-aws.png" alt="AWS Certified Solutions Architect Associate" />
  </div>

  <div className="hero-badge badge-cka">
    <img src="/badges/badge-cka.png" alt="Certified Kubernetes Administrator" />
  </div>

  <div className="hero-badge badge-rhcsa">
    <img src="/badges/badge-rhcsa.png" alt="Red Hat Certified System Administrator" />
  </div>
</div>
</section>

        <section className="about-section section-wrap section-line" id="about">
          <Reveal>
            <SectionHeading
              eyebrow="01 / ABOUT"
              title={<>Engineering with <span>purpose and precision.</span></>}
            />
          </Reveal>
          <div className="about-content">
            <Reveal className="about-copy">
              <p className="large-copy">
    I build <strong>reliable cloud infrastructure</strong> and
automate operations to create scalable, efficient systems.
  </p>
	      <p>
                With 4 years of experience, I've worked across Linux
                administration, AWS, infrastructure as code, CI/CD, container
                orchestration and monitoring. I enjoy solving operational
                challenges and building systems that make engineering teams
                more effective.
              </p>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                Connect on LinkedIn <ArrowUpRight size={16} />
              </a>
            </Reveal>
            <div className="stats-grid">
              {[
 		 [350, "+", "Servers automated", Server],
		 [300, "+", "Servers networking", Network],
  		 [50, "+", "Servers backed up", Database],
 		 [85, "%", "Provisioning automated", Zap]
	      ].map(([value,suffix, label, Icon], index) => (
                <Reveal key={label} delay={index * 80}>
                  <div className="stat-card">
                    <Icon size={23} />
                    <CountUp value={value} suffix={suffix} />
                    <span>{label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap section-line" id="experience">
          <Reveal>
            <SectionHeading
              eyebrow="02 / EXPERIENCE"
              title={<>Experience that keeps <span>systems moving.</span></>}
              description="My professional journey across Linux administration, automation and DevOps."
            />
          </Reveal>
          <div className="experience-list">
            {experience.map((item, index) => (
              <Reveal key={item.role} delay={index * 80}>
                <article className={`experience-item ${activeExperience === index ? "experience-active" : ""}`}>
                  <div className="experience-date">{item.date}</div>
                  <button
                    className="experience-toggle"
                    onClick={() => setActiveExperience(activeExperience === index ? -1 : index)}
                    aria-expanded={activeExperience === index}
                  >
                    <span>
                      <strong>{item.role}</strong>
                      <span className="experience-company"> — {item.company}, {item.location}</span>
                    </span>
                    <ArrowDownRight size={18} />
                  </button>
                  {activeExperience === index && (
                    <ul className="experience-details">
                      {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="skills-section section-wrap section-line" id="skills">
          <Reveal>
            <SectionHeading
              eyebrow="03 / TOOLKIT"
              title={<>Technologies I work <span>with every day.</span></>}
              description="A practical toolkit for building, automating, deploying and operating modern infrastructure."
            />
          </Reveal>
          <div className="skills-grid">
            {skills.map((group, index) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.title} delay={(index % 4) * 65}>
                  <article className="skill-card">
                    <div className="skill-card-head">
                      <span className="skill-icon"><Icon size={21} /></span>
                      <span className="skill-number">0{index + 1}</span>
                    </div>
                    <h3>{group.title}</h3>
                    <div className="tag-list">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="projects-section section-wrap section-line" id="projects">
          <Reveal>
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title={<>Projects built to solve <span>real-world problems.</span></>}
              description="A selection of cloud, automation, Kubernetes and AI projects."
            />
          </Reveal>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter-active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Reveal key={project.number} delay={(index % 3) * 75}>
                  <article className="project-card">
                    <div className="project-topline">
                      <span>PROJECT / {project.number}</span>
                      {project.inProgress && <span className="project-status">IN PROGRESS</span>}
                    </div>
                    <div className="project-icon"><Icon size={28} /></div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-stack">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                        View project <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <span className="project-link project-link-muted">Currently developing</span>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="certifications-section section-wrap section-line" id="certifications">
          <Reveal>
            <SectionHeading
              eyebrow="05 / CERTIFICATIONS"
              title={<>Learning, validated <span>by certification.</span></>}
              description="Professional certifications and credentials earned along the way."
            />
          </Reveal>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <Reveal key={cert.short} delay={index * 75}>
                <article className="cert-card">
                  <div className="cert-image-wrap">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.nextElementSibling.style.display = "flex";
                      }}
                    />
                    <div className="cert-placeholder">
                      <Award size={34} />
                      <strong>{cert.short}</strong>
                      <span>{cert.issuer}</span>
                      <small>Certificate image to be added</small>
                    </div>
                  </div>
                  <div className="cert-info">
                    <span className="cert-code">{cert.short}</span>
                    <h3>{cert.title}</h3>
                    <p>{cert.issuer}</p>
                    {cert.verify ? (
                      <a href={cert.verify} target="_blank" rel="noreferrer" className="text-link">
                        Verify credential <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="cert-pending">Certificate details to be added</span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="education-section section-wrap section-line" id="education">
          <div className="education-label"><span className="eyebrow">EDUCATION</span></div>
          <div className="education-main">
            <GraduationCap size={30} />
            <div>
              <h3>Bachelor of Engineering</h3>
              <p>Computer Science · Indore Institute of Science & Technology</p>
            </div>
          </div>
          <span className="education-year">2016 – 2020</span>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal>
            <div className="contact-panel">
              <div>
                <span className="eyebrow">06 / CONTACT</span>
                <h2>Let's build something <span>reliable together.</span></h2>
              </div>
              <div className="contact-message">
                <p>Have an opportunity, a project idea or just want to talk about cloud and DevOps? I'd love to hear from you.</p>
                <a className="button button-primary" href={`mailto:${profile.email}`}>
                  <Mail size={17} /> Say hello <ArrowUpRight size={16} />
                </a>
                <span className="contact-email">{profile.email}</span>
              </div>
              <div className="contact-socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={19} /> GitHub <ArrowUpRight size={14} /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={19} /> LinkedIn <ArrowUpRight size={14} /></a>
                <a href={profile.medium} target="_blank" rel="noreferrer"><Globe size={19} /> Medium <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">PR.</span><span>Parinati Rajput</span></a>
        <span>Designed with curiosity. Built with purpose.</span>
        <span>© {new Date().getFullYear()} Parinati Rajput</span>
      </footer>
    </div>
  );
}

export default App;

