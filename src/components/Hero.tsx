import '../styles/Hero.css';

// Roles to cycle through — driven entirely by CSS animation, no JS timers
const ROLES: string[] = [
  'Senior Software Engineer',
  'React Specialist',
  'Angular Developer',
  'Frontend Architect',
];

export default function Hero() {
  const scrollToSection = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const downloadResume = (): void => {
    const link = document.createElement('a');
    link.href = '/SharanaBasava_Resume.pdf';
    link.download = 'SharanaBasava_Resume.pdf';
    link.click();
  };

  return (
    <section id='home' className='hero'>
      <div className='hero-bg'>
        <div className='orb orb-1' />
        <div className='orb orb-2' />
        <div className='orb orb-3' />
      </div>

      <div className='container'>
        <div className='hero-content'>
          <p className='hero-greeting'>Hello, World 👋</p>

          <h1 className='hero-name'>
            I&apos;m <span className='highlight'>Sharana Basava G</span>
          </h1>

          <div className='hero-title'>
            <span className='typing-prefix'>I am a&nbsp;</span>
            <span className='roles-wrapper' aria-live='polite'>
              {ROLES.map((role, i) => (
                <span key={role} className={`role role-${i + 1}`}>
                  {role}
                </span>
              ))}
            </span>
            <span className='typing-cursor' aria-hidden='true' />
          </div>

          <p className='hero-description'>
            Senior Frontend Developer with 7 years of experience building
            scalable enterprise web applications using React and Angular.
            Specialized in workflow-driven apps, RBAC platforms, and complex
            form architectures in industrial and marine domains.
          </p>

          <div className='hero-actions'>
            <button className='btn btn-primary' onClick={downloadResume}>
              📄 Download Resume
            </button>
            <button
              className='btn btn-outline'
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
          </div>
        </div>
      </div>

      <div
        className='scroll-indicator'
        onClick={() => scrollToSection('about')}
      >
        <div className='scroll-mouse'>
          <div className='scroll-wheel' />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
