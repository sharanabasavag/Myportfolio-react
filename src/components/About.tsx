import { useRef, useEffect, useState } from 'react';
import '../styles/About.css';

interface Stat {
  number: string;
  label: string;
}

const stats: Stat[] = [
  { number: '7+', label: 'Years Experience' },
  { number: '10+', label: 'Projects Delivered' },
  { number: '2', label: 'Industry Domains' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id='about' className='about section' ref={sectionRef}>
      <div className='container'>
        <h2 className='section-title'>
          About <span>Me</span>
        </h2>
        <div className='section-divider' />
        <p className='section-subtitle'>A little background on who I am</p>

        <div className={`about-grid${visible ? ' animate' : ''}`}>
          {/* Image */}
          <div
            className='about-image-wrapper'
            style={{
              animation: visible ? 'slideInLeft 0.8s ease both' : 'none',
            }}
          >
            <div className='about-image-frame'>
              <div className='avatar-placeholder'>
                <div className='avatar-icon'>👨‍💻</div>
                <p>Profile Photo</p>
              </div>
            </div>
            <div className='about-accent' />
            <div className='about-accent-2' />
          </div>

          {/* Info */}
          <div
            className='about-info'
            style={{
              animation: visible ? 'slideInRight 0.8s 0.15s ease both' : 'none',
              opacity: visible ? undefined : 0,
            }}
          >
            <span className='about-label'>Who I Am</span>
            <h2>
              Frontend Specialist &amp;
              <br />
              <span>Enterprise Architect</span>
            </h2>
            <p>
              Hi! I&apos;m <strong>Sharana Basava G</strong>, a Senior Software
              Engineer with 7+ years of experience building scalable enterprise
              web applications using React and Angular. I specialize in
              workflow-driven applications, large dynamic forms, role-based
              platforms, and offline-capable PWAs.
            </p>
            <p>
              I&apos;ve delivered production-grade applications across
              industrial and marine domains at Trelleborg AB, and I&apos;m
              passionate about clean component architecture, reusable design
              systems, and mentoring junior developers to raise team-wide code
              quality.
            </p>

            <div className='about-stats'>
              {stats.map((s) => (
                <div className='stat-item' key={s.label}>
                  <div className='stat-number'>{s.number}</div>
                  <div className='stat-label'>{s.label}</div>
                </div>
              ))}
            </div>

            <button
              className='btn btn-primary'
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/SharanaBasava_Resume.pdf';
                link.download = 'SharanaBasava_Resume.pdf';
                link.click();
              }}
            >
              📄 Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
