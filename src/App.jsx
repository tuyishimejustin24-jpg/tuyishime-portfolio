import { useState, useEffect } from "react";

import {
  Code2,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowRight,
  ExternalLink,
  Menu,
  X,
  BriefcaseBusiness,
  GraduationCap,
  Laptop,
  Sparkles,
  House,
  UserRound,
  FolderGit2,
} from "lucide-react";

import profileImage from "./assets/profile.jpg";
import profileImage2 from "./assets/profile2.jpg";
import profileImage3 from "./assets/profile3.jpg";

import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
import thierryLogo from "./assets/thierry-logo.png";
const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git & GitHub",
];

const projects = [
  {
    title: "ImpanoLink",
    category: "Web Application",
    description:
      "A platform designed to connect talented people with opportunities, helping users discover skills, share ideas, and grow professionally.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://impanolink-b79x.vercel.app",
  },
  {
    title: "E-commerce API",
    category: "Backend Development",
    description:
      "A backend API project that supports product management, including creating, retrieving, and deleting products.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    link: "#contact",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const profileImages = [
    profileImage,
    profileImage2,
    profileImage3,
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % profileImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="header">
        <div className="container nav-container">
     <a href="#home" className="logo" onClick={closeMenu}>
     <img
       src={thierryLogo}
      alt="Thierry Developer Logo"
      className="logo-image"
    />
     </a>

    

<button
  className="menu-toggle"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle navigation"
>
  {menuOpen ? <X /> : <Menu />}
</button>

<nav className={`nav-links ${menuOpen ? "active" : ""}`}>
  {[
    { name: "Home", icon: <House />, color: "home" },
    { name: "About", icon: <UserRound />, color: "about" },
    { name: "Experience", icon: <BriefcaseBusiness />, color: "experience" },
    { name: "Projects", icon: <FolderGit2 />, color: "projects" },
    { name: "Contact", icon: <Mail />, color: "contact" },
  ].map((item) => (
    <a
      key={item.name}
      href={`#${item.name.toLowerCase()}`}
      onClick={closeMenu}
      className={`nav-item nav-${item.color}`}
    >
      {item.icon}
      <span>{item.name}</span>
    </a>
  ))}

 <a
  href="/cv.pdf"
  className="nav-cv"
  target="_blank"
  rel="noopener noreferrer"
  onClick={closeMenu}
>
  <Download size={18} />
  <span>Download My CV</span>
  </a>
</nav>
</div>
</header>



      <main>
        <section className="hero section" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="eyebrow">
                <Sparkles size={16} /> Welcome to my portfolio
              </span>

              <h1>
                Hello, I'm <span>Tuyishime Justin</span>
              </h1>

              <h2>Software Developer</h2>

              <p className="hero-description">
                I build modern digital experiences and practical software
                solutions. I am passionate about technology, learning, and
                turning ideas into useful products.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  Explore My Work <ArrowRight size={18} />
                </a>

                <a href="#contact" className="secondary-button">
                  Hire Me
                </a>
              </div>

              <div className="social-links">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Code2 />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <BriefcaseBusiness />
                </a>

                <a href="mailto:tuyishimejustin24@gmail.com" aria-label="Email">
                  <Mail />
                </a>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <div className="hero-image-background"></div>
              <img
                key={currentImage}
                src={profileImages[currentImage]}
                alt="Tuyishime Justin"
                className="profile-image"
              />

              <div className="floating-card">
                <Code2 size={23} />
                <div>
                  <strong>Software Development</strong>
                  <small>Building digital solutions</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">Get to know me</span>
              <h2>About Me</h2>
              <p>A little introduction about who I am and what I do.</p>
            </div>

            <div className="about-content">
              <div className="about-icon">
                <Laptop size={42} />
              </div>

              <div>
                <h3>Passionate About Technology</h3>
                <p>
                  My name is Tuyishime Justin. I am an aspiring software
                  developer who enjoys building websites, learning programming,
                  and solving problems through technology.
                </p>
                <p>
                  I am continuously improving my skills in frontend and backend
                  development while working on practical projects that can
                  create opportunities and make a positive difference.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">My background</span>
              <h2>Experience & Skills</h2>
              <p>Technologies and skills I am developing.</p>
            </div>

            <div className="experience-grid">
              <div className="info-card">
                <div className="card-icon">
                  <GraduationCap size={26} />
                </div>
                <h3>Education</h3>
                <p>
                  Completed Advanced Level secondary education at G.S
                  Nyamuduha.
                </p>
                <span>Software Development Learning</span>
              </div>

              <div className="info-card">
                <div className="card-icon">
                  <BriefcaseBusiness size={26} />
                </div>
                <h3>Development Journey</h3>
                <p>
                  Building practical projects and gaining experience in web
                  development and backend programming.
                </p>
                <span>Continuous Learning</span>
              </div>
            </div>

            <div className="skills-area">
              <h3>Technical Skills</h3>
              <div className="skills-list">
                {skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">What I have built</span>
              <h2>My Projects</h2>
              <p>Some of my software development projects.</p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-icon">
                    <Code2 size={32} />
                  </div>

                  <span className="project-category">{project.category}</span>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="project-link"
                    target={project.link.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

<section className="section contact-section" id="contact">
  <div className="container">

    <div className="contact-layout">
      <span className="section-label">LET'S CONNECT</span>
      <h2>
        Let's Connect and <span>Collaborate</span>
      </h2>
      <p>
        Have a project, opportunity, or idea? I would love to hear from
        you.
      </p>
    </div>

    <div className="contact-grid">

      {/* GET IN TOUCH */}
      <a
        href="mailto:tuyishimejustin24@gmail.com"
        className="contact-card"
      >
        <Mail size={25} />
        <div>
          <h3>Get In Touch</h3>
          <p>tuyishimejustin24@gmail.com</p>
        </div>
      </a>

      {/* PHONE */}
      <a href="tel:+250723083227" className="contact-card">
        <Phone size={25} />
        <div>
          <h3>Phone</h3>
          <p>+250 723 083 227</p>
        </div>
      </a>

      {/* LOCATION */}
      <div className="contact-card">
        <MapPin size={25} />
        <div>
          <h3>Location</h3>
          <p>Rwanda</p>
        </div>
      </div>

      {/* FOLLOW ME */}
      <div className="contact-card">
        <div>
          <h3>Follow Me</h3>
          <p>Connect with me on social media.</p>

          <div className="social-links">

            <a href="FACEBOOK_PROFILE_LINK" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF size={22} />
            </a>

            <a href="GITHUB_PROFILE_LINK" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub size={22} />
            </a>

            <a href="INSTAGRAM_PROFILE_LINK" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram size={22} />
            </a>

            <a href="WHATSAPP_LINK" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <FaWhatsapp size={22} />
            </a>

            <a href="TIKTOK_PROFILE_LINK" target="_blank" rel="noreferrer" aria-label="TikTok">
              <FaTiktok size={22} />
            </a>

            <a href="X_PROFILE_LINK" target="_blank" rel="noreferrer" aria-label="X">
              <FaXTwitter size={22} />
            </a>

          </div>
        </div>
      </div>

      {/* BOOK A CALL */}
      <div className="contact-card book-call">
        <div>
          <h3>Book a Call</h3>
          <p>Let's discuss your ideas and work together.</p>

          <a
            href="mailto:tuyishimejustin24@gmail.com?subject=Book%20a%20Call"
            className="primary-button"
          >
            Book a Call <ArrowRight size={18} />
          </a>
        </div>
      </div>

    </div>

    {/* SEND EMAIL */}
    <a
      href="mailto:tuyishimejustin24@gmail.com"
      className="primary-button contact-button"
    >
      Send Me an Email <ArrowRight size={18} />
    </a>

  </div>
</section>
</main>


<footer className="footer">
  <div className="container footer-content">

 <a href="#home" className="logo">
  <img
    src={thierryLogo}
    alt="Thierry Developer Logo"
    className="logo-image"
  />
</a>
    <p>
      © {new Date().getFullYear()} Tuyishime Justin.
      All rights reserved.
    </p>

    <a href="#home" className="back-to-top">
      Back to top ↑
    </a>

  </div>
</footer>
</div>
);
}

export default App;
