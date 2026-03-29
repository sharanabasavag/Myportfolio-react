import './styles/global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function Footer() {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '32px 24px',
        borderTop: '1px solid var(--border)',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        background: 'var(--bg-dark)',
      }}
    >
      <p>
        Designed &amp; Built by{' '}
        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>
          Sharana Basava G
        </span>{' '}
        · {new Date().getFullYear()}
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
