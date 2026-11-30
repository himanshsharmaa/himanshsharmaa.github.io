import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Container from '../components/Container';

export default function EngineeringFocusSection() {
  return (
    <section id="engineering-focus" aria-labelledby="engineering-focus-heading" className="w-full bg-transparent py-24">
      <Container>
        <SectionHeading
          id="engineering-focus-heading"
          title="Engineering Focus"
          description="Core technical domains and the systems I’ve shipped across internships, projects, and certifications."
        />

        <div className="mt-12 grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          {[
            {
              title: 'AI/ML & Computer Vision',
              items: ['YOLOv8 fine-tuning', 'OpenCV pipelines', 'TensorFlow', 'PyTorch', 'Model fine-tuning'],
              context: 'Astor AI — real-time object detection across 5,000+ images',
            },
            {
              title: 'LLM/RAG & Voice AI',
              items: ['LangChain', 'RAG pipelines', 'Whisper STT', 'Edge-TTS', 'Llama 2'],
              context: 'Aura — sub-200ms multimodal voice assistant',
            },
            {
              title: 'Full-Stack & Cloud',
              items: ['FastAPI', 'React.js', 'Three.js / WebGL', 'Tailwind CSS', 'AWS', 'Docker'],
              context: 'Keplor Tech — full-stack web apps and AI inference workflows',
            },
          ].map((focus, index) => (
            <motion.div
              key={focus.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-panel flex h-full flex-col rounded-2xl p-6 text-left md:p-8"
            >
              <h4 className="mb-3 font-display text-xl font-medium tracking-tight text-text-main md:text-2xl">
                {focus.title}
              </h4>
              <ul className="mb-5 space-y-2 font-body text-sm text-text-secondary">
                {focus.items.map((item, i) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-text-secondary/70">
                {focus.context}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
