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

  return (
    <HelmetProvider>
      <div className="App">
        <Helmet>
          <title>Nabin Pokharel | Full Stack Developer Portfolio</title>
          <meta name="description" content="Portfolio of Nabin Pokharel (NabinCenth). Expert in React, Node.js, and engineering high-performance web applications like ChatVibes and VedDrop." />
          <link rel="canonical" href={portfolioUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={portfolioUrl} />
          <meta property="og:title" content="Nabin Pokharel | Engineering Precision" />
          <meta property="og:description" content="Explore my projects and web engineering work." />
          <meta property="og:image" content={`${portfolioUrl}og-image.png`} />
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
          <p>Designed and built by Nabin Pokharel.</p>
          <a href="#home">Back to the top</a>
        </footer>
      </div>
    </HelmetProvider>
  );
}

export default App;
