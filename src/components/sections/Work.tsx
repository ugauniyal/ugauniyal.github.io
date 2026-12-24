import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getProjects } from '@/lib/case-studies';
import { countWord } from '@/lib/text';
import { revealDelay } from '@/lib/motion';

import styles from './Work.module.css';

export async function Work() {
  const projects = await getProjects();
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => project !== featuredProject);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          id="work-title"
          title={`${countWord(projects.length)} builds, in detail`}
          aside="What the problem was, what I decided, and what changed after."
        />

        {featuredProject && (
          <div className={styles.featured} data-reveal>
            <ProjectCard project={featuredProject} variant="featured" />
          </div>
        )}

        <ul role="list" className={styles.grid}>
          {otherProjects.map((project, index) => (
            <li key={project.slug} data-reveal style={revealDelay((index % 2) * 0.1)}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
