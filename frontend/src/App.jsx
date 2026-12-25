import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import { Experience } from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
     <footer className="footer">
  <p>
    © {new Date().getFullYear()} Wilson Sérgio Nuvunga
  </p>
  <p style={{ marginTop: '0.5rem' }}>
    <a href="mailto:wilsonnuvunga90@gmail.com">wilsonnuvunga90@gmail.com</a>
    {' · '}
    <a
      href="https://www.linkedin.com/in/wilson-sérgio-b4210734a"
      target="_blank"
      rel="noopener noreferrer"
    >
      LinkedIn
    </a>
    {' · '}
    <a href="https://wa.me/258833353590" target="_blank" rel="noopener noreferrer">
      WhatsApp
    </a>
  </p>
</footer>
    </>
  );
}