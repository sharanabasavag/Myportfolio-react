import { useEffect, useRef, useState } from 'react';
import '../styles/Skills.css';

interface Skill {
  name: string;
  percent: number;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills?: Skill[];
  tags?: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Frameworks',
    icon: '⚛️',
    skills: [
      { name: 'React.js', percent: 92 },
      { name: 'Angular', percent: 85 },
      { name: 'JavaScript (ES6+)', percent: 92 },
      { name: 'TypeScript', percent: 87 },
      { name: 'HTML5 & CSS3', percent: 93 },
    ],
  },
  {
    title: 'State & Forms',
    icon: '🗂️',
    skills: [
      { name: 'Redux Toolkit (RTK)', percent: 85 },
      { name: 'RxJS', percent: 80 },
      { name: 'React Context API', percent: 84 },
      { name: 'Reactive / Dynamic Forms', percent: 88 },
    ],
  },
  {
    title: 'UI & Visualization',
    icon: '🎨',
    tags: [
      'PrimeReact',
      'PrimeNG',
      'Tailwind CSS',
      'Bootstrap',
      'Chart.js',
      'PrimeReact Charts',
      'PrimeNG Charts',
    ],
  },
  {
    title: 'Tools & Practices',
    icon: '🛠️',
    tags: [
      'Git / GitHub',
      'GitHub Copilot',
      'JIRA',
      'REST APIs',
      'Jest',
      'React Testing Library',
      'Service Workers',
      'Offline PWA',
      'CI/CD',
      'RBAC',
      'Agile / Scrum',
    ],
  },
];

interface SkillBarProps {
  name: string;
  percent: number;
  animate: boolean;
}

function SkillBar({ name, percent, animate }: SkillBarProps) {
  return (
    <div className='skill-item'>
      <div className='skill-header'>
        <span className='skill-name'>{name}</span>
        <span className='skill-percent'>{percent}%</span>
      </div>
      <div className='skill-bar-bg'>
        <div
          className='skill-bar-fill'
          style={{ width: animate ? `${percent}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id='skills' className='skills section' ref={sectionRef}>
      <div className='container'>
        <h2 className='section-title'>
          My <span>Skills</span>
        </h2>
        <div className='section-divider' />
        <p className='section-subtitle'>Technologies and tools I work with</p>

        <div className='skills-grid'>
          {skillCategories.map((cat) => (
            <div className='skills-category' key={cat.title}>
              <h3>
                <span>{cat.icon}</span>
                {cat.title}
              </h3>
              {cat.skills ? (
                cat.skills.map((s) => (
                  <SkillBar key={s.name} {...s} animate={animate} />
                ))
              ) : (
                <div className='tech-tags'>
                  {cat.tags?.map((tag) => (
                    <span className='tech-tag' key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
