import { Link } from "react-router";
import ScrollArrow from "../components/ScrollArrow";
import LinkArrow from "../components/LinkArrow";
import ProjectImage from "../components/ProjectImage";
import projects from "../data/projects";

function HomePage() {
  return (
    <div className="page home-page">
      <section className="hero-section">
        <div className="home-intro">
          <p className="eyebrow">
            Portfolio 2026
          </p>
          <h1>Martin Hammerum Ærensgaard</h1>
          <p className="hero-text">
            Multimediedesign-studerende med fokus på digitale løsninger,
            brugeroplevelser og visuel identitet.
          </p>
        </div>
        <ScrollArrow />
        <img
          src={`${import.meta.env.BASE_URL}portrait-lossless.webp`}
          alt="Portræt af Martin Hammerum Ærensgaard"
          className="home-portrait"
          loading="lazy"
          fetchPriority="high"
        />
      </section>

      <section className="section" id="projekter">
        <div className="section-heading">
          <h2>Mine projekter</h2>
          <p>Gå på opdagelse i mit arbejde.</p>
        </div>

        <div className="featured-work">
          {projects.map((project) => (
            <article key={project.slug}>
              <Link className="work-link" to={`/projects/${project.slug}`}>
                <ProjectImage
                  src={project.image}
                  alt=""
                  loading="lazy"
                  sizes="(max-width: 600px) calc(100vw - 2rem), (max-width: 900px) 48vw, (max-width: 1152px) 32vw, 360px"
                />
                <div className="work-caption">
                  <span className="eyebrow">{project.year}</span>
                  <h3>{project.title}</h3>
                  <LinkArrow className="work-arrow" />
                </div>
              </Link>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className="home-contact" id="kontakt">
        <h2>Lad os kreere sammen.</h2>
        <div className="home-contact-links">
          <a className="home-contact-email" href="mailto:martinhammerum2@gmail.com">
            martinhammerum2<wbr />@gmail.com
          </a>
          <ul>
            <li><a href="https://www.linkedin.com/in/martin-%C3%A6rensgaard-a649a026b/" target="_blank" rel="noreferrer">LinkedIn <LinkArrow /></a></li>
            <li><a href="https://github.com/25maae" target="_blank" rel="noreferrer">GitHub <LinkArrow /></a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
