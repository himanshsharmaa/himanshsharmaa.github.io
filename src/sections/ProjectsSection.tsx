import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import Container from '../components/Container';

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="w-full bg-transparent py-24">
      <Container>
        <SectionHeading id="projects-heading" title="Selected projects" description="Four projects spanning multimodal AI, compliance automation, NLP analytics, and online examinations." />
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            return (
              <ProjectCard key={project.title} project={project} index={index} />
            );
          })}
        </div>
      </Container>
    </section>
  );
}