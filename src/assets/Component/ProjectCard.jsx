import { Helmet } from 'react-helmet-async';
import './Project.css';

const ProjectCard = ({ title, description, image, link, category = "WebApplication", tags = [], altText }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": title,
    "description": description,
    "url": link,
    "image": image,
    "applicationCategory": category,
    "operatingSystem": "Web",
    "author": {
      "@type": "Person",
      "name": "Bed Prasad Pokharel",
      "alternateName": "NabinCenth",
      "sameAs": [
        "https://github.com/NabinCenth",
        "https://www.linkedin.com/in/nabincenth"
      ]
    }
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <article className="project-card">
        <div className="card-image-wrapper">
          <img 
            src={image}
            alt={altText || `${title} interface`}
            className="card-image"
            loading="lazy"
          />
        </div>

        <div className="card-content">
          <p className="project-category">{category}</p>
          <h3 className="project-title">{title}</h3>
          <p className="project-desc">{description}</p>
          <ul className="project-tags" aria-label={`${title} technologies`}>
            {tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="view-btn"
          >
            Visit project <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </>
  );
};

export default ProjectCard;
