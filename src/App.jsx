import { Helmet, HelmetProvider } from 'react-helmet-async';
import ReactGA from "react-ga4";
import './App.css';
import projectimg from './assets/project1.png';
import Nav from './assets/Component/Nav.jsx';
import Card from './assets/Component/Card.jsx';
import ProjectCard from './assets/Component/ProjectCard.jsx';
import veddropImg from './assets/VedDrop-Preview.png';

ReactGA.initialize("G-3Q8DEXJ2VE");
ReactGA.send("pageview");

function App() {
  const portfolioUrl = "https://bedprasadpokharel.com.np/";
  const socialProfiles = [
    "https://github.com/NabinCenth",
    "https://www.linkedin.com/in/nabincenth",
  ];
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bed Prasad Pokharel",
    alternateName: "NabinCenth",
    url: portfolioUrl,
    sameAs: socialProfiles,
    jobTitle: "Full Stack Developer",
  };

  return (
    <HelmetProvider>
      <div className="App">
        <Helmet>
          <title>Bed Prasad Pokharel | Full Stack Developer</title>
          <meta name="description" content="Bed Prasad Pokharel (NabinCenth) is a full-stack developer in Nepal building thoughtful web applications with React and Node.js." />
          <link rel="canonical" href={portfolioUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={portfolioUrl} />
          <meta property="og:site_name" content="Bed Prasad Pokharel" />
          <meta property="og:title" content="Bed Prasad Pokharel | Full Stack Developer" />
          <meta property="og:description" content="Explore the projects and work of Bed Prasad Pokharel (NabinCenth), a full-stack developer based in Nepal." />
          <meta property="og:image" content={`${portfolioUrl}og-image.png`} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Bed Prasad Pokharel | Full Stack Developer" />
          <meta name="twitter:description" content="Full-stack developer in Nepal building thoughtful web applications with React and Node.js." />
          <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
        </Helmet>

        <Nav />
        <main>
          <Card />
          <section className="projects" id="projects" aria-labelledby="project-heading">
            <div className="projects-heading">
              <h2 id="project-heading">Selected work</h2>
              <p>Small collection of products built with care, from real-time communication to private file sharing.</p>
            </div>
            <div className="projectslist" aria-label="Portfolio projects">
              <ProjectCard
                title="ChatVibes"
                image={projectimg}
                altText="ChatVibes real-time messaging application"
                description="A real-time chat app built with React, Node.js, and Socket.io, designed to make joining a conversation feel effortless."
                link="https://chat-vibes.netlify.app/"
                category="Real-time communication"
                tags={["React", "Socket.io", "Node.js", "Express"]}
              />
              <ProjectCard
                title="VedDrop"
                image={veddropImg}
                altText="VedDrop temporary PIN-based file sharing interface"
                description="A privacy-minded way to send files. Share with a temporary PIN, without asking people to create an account."
                link="https://veddrop.netlify.app/"
                category="Private file sharing"
                tags={["Privacy", "File transfer", "Web security"]}
              />
            </div>
          </section>
        </main>
        <footer className="site-footer">
          <p>Designed and built by Bed Prasad Pokharel.</p>
          <div className="footer-links" aria-label="Profile links">
            <a href={socialProfiles[0]} target="_blank" rel="me noopener noreferrer">GitHub</a>
            <a href={socialProfiles[1]} target="_blank" rel="me noopener noreferrer">LinkedIn</a>
            <a href="#home">Back to the top</a>
          </div>
        </footer>
      </div>
    </HelmetProvider>
  );
}

export default App;
