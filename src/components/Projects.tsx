import { useState } from 'react';
import '../styles/Projects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  category: string;
  emoji: string;
  badge: string | null;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Config-STS — LNG Hose Transfer',
    description:
      'Enterprise-grade React application supporting ship-to-ship and ship-to-shore LNG hose transfer configuration for critical marine industrial operations.',
    bullets: [
      'Led end-to-end frontend development of business-critical React modules including large dynamic forms, dashboards, and workflow-driven UI.',
      'Built scalable, reusable React components using Tailwind CSS ensuring responsive behavior and UI consistency across all devices.',
      'Integrated frontend modules with backend REST APIs handling complex validations, loading states, and error boundaries.',
      'Collaborated with product owners, backend engineers, and QA teams in Agile sprints to deliver stable production-ready features.',
      'Mentored junior developers on React best practices, component design patterns, and code review standards.',
    ],
    tags: ['React', 'Tailwind CSS', 'REST APIs', 'Dynamic Forms', 'Agile'],
    category: 'React',
    emoji: '🛥',
    badge: 'Featured',
  },
  {
    id: 2,
    title: 'BSG — Bollard Specification Generator',
    description:
      'Engineering specification generator for bollard design with stepper-based multi-step workflows and calculation data visualisation.',
    bullets: [
      'Developed stepper-based multi-step forms for section-wise engineering inputs and specification generation.',
      'Implemented dynamic validations, conditional workflows, and specification generation modules.',
      'Integrated data visualization charts to display engineering calculation results and specification data.',
      'Designed reusable components and scalable form architecture integrated with backend report services.',
    ],
    tags: ['React', 'Chart.js', 'Stepper Forms', 'REST APIs'],
    category: 'React',
    emoji: '⚓',
    badge: null,
  },
  {
    id: 3,
    title: 'Fender Online Tools — PIANC',
    description:
      'Engineering calculation UI implementing PIANC guidelines for fender selection and energy absorption calculations in marine environments.',
    bullets: [
      'Built workflow-driven UI with multi-step forms and interactive calculation modules per PIANC standards.',
      'Developed reusable components and integrated calculation APIs with domain-specific validation logic.',
      'Collaborated with domain experts to accurately translate engineering calculations into UI workflows.',
    ],
    tags: ['React', 'Calculation APIs', 'Multi-step Forms', 'PIANC'],
    category: 'React',
    emoji: '🌊',
    badge: null,
  },
  {
    id: 4,
    title: 'HVC — Hose Variant Configurator',
    description:
      'Multi-role Angular platform for designing, configuring, and managing industrial hoses with five distinct user roles: Super Admin, Admin, Sales, Sales Admin, and Designer.',
    bullets: [
      'Implemented Role-Based Access Control (RBAC) for 5 distinct user roles each with tailored UI, data access, and workflows.',
      'Developed industrial hose configuration platform with complex reactive forms supporting 50+ field workflows.',
      'Built reusable Angular components and managed asynchronous data flows using RxJS observables.',
      'Implemented complex business logic and calculation engines ensuring accurate hose configuration generation.',
      'Translated intricate business requirements into scalable workflow-driven UI architecture.',
    ],
    tags: ['Angular', 'RxJS', 'RBAC', 'Reactive Forms', 'PrimeNG'],
    category: 'Angular',
    emoji: '🧵',
    badge: null,
  },
  {
    id: 5,
    title: 'S&P — Product DB Admin Portal',
    description:
      'Multi-module admin portal with role-based access for Super Admin, Admin, and Internal users managing product catalogue and notifications.',
    bullets: [
      'Developed multi-module admin portal with role-based access control for Super Admin, Admin, and Internal users.',
      'Implemented notification system, email template management, and product package generation with progress tracking.',
      'Designed modular Angular architecture supporting multiple product modules and integrated REST APIs.',
    ],
    tags: ['Angular', 'RBAC', 'REST APIs', 'PrimeNG'],
    category: 'Angular',
    emoji: '📊',
    badge: null,
  },
  {
    id: 6,
    title: 'TIS Marine — Underwater Tool System',
    description:
      'Angular-based interactive tool for marine engineers to visualise and manage underwater equipment, integrated with third-party simulation libraries for offline-first field environments.',
    bullets: [
      'Built feature-rich Angular frontend integrating third-party underwater marine simulation libraries for real-time subsea visualisation.',
      'Implemented offline-first capability using Service Workers enabling engineers to work in low-connectivity marine environments.',
      'Managed complex Angular reactive forms and RxJS observables for asynchronous data from integrated marine APIs.',
      'Contributed to architecture decisions on state management and offline data caching strategies.',
    ],
    tags: ['Angular', 'Service Workers', 'Offline PWA', 'RxJS'],
    category: 'Marine',
    emoji: '🤿',
    badge: null,
  },
];

const FILTERS = ['All', 'React', 'Angular', 'Marine'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id='projects' className='projects section'>
      <div className='container'>
        <h2 className='section-title'>
          My <span>Projects</span>
        </h2>
        <div className='section-divider' />
        <p className='section-subtitle'>
          A selection of things I&apos;ve built
        </p>

        {/* Filter buttons */}
        <div
          className='projects-filter'
          role='group'
          aria-label='Project filter'
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className='projects-grid'>
          {filtered.map((project, i) => (
            <article
              className='project-card'
              key={project.id}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className='project-thumb'>
                <div className='project-thumb-inner'>{project.emoji}</div>
                {project.badge && (
                  <span className='project-badge'>{project.badge}</span>
                )}
              </div>

              <div className='project-body'>
                <h3 className='project-title'>{project.title}</h3>
                <p className='project-desc'>{project.description}</p>
                <ul className='project-bullets'>
                  {project.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
                <div className='project-tags'>
                  {project.tags.map((tag) => (
                    <span className='project-tag' key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
