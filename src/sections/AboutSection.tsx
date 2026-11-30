import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Container from '../components/Container';

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="w-full bg-transparent py-24">
      <Container>
        <SectionHeading
          id="about-heading"
          title="About"
          description="Computer Science student at Punjab Technical University, expected to graduate in June 2027. Building production AI/ML pipelines, computer-vision workflows, LLM/RAG agents, and full-stack applications."
        />

        <div className="mt-12 grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel flex h-full flex-col rounded-2xl p-6 text-left md:p-8"
          >
            <h3 className="mb-4 font-display text-2xl font-medium tracking-tight text-text-main md:text-3xl">
              Open to relocation & remote
            </h3>
            <p className="mb-6 font-body text-sm leading-relaxed text-text-secondary">
              Open to relocation across Bengaluru, Pune, Mumbai, Chandigarh, Delhi NCR & Remote.
            </p>
            <div className="space-y-3 font-body text-sm text-text-secondary">
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>B.Tech Computer Science & Engineering — Punjab Technical University (Main Campus), Jalandhar, Punjab · Expected June 2027</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>Diploma Computer Science & Engineering — Government Polytechnic, Nilokheri, Karnal, Haryana</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>Contact: +91 7678609018 · himanshsharma046@gmail.com</span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel flex h-full flex-col rounded-2xl p-6 text-left md:p-8"
          >
            <h3 className="mb-4 font-display text-2xl font-medium tracking-tight text-text-main md:text-3xl">
              What I build
            </h3>
            <p className="mb-6 font-body text-sm leading-relaxed text-text-secondary">
              Production AI/ML pipelines, low-latency multimodal assistants, computer vision workflows, and full-stack web applications.
            </p>
            <div className="space-y-3 font-body text-sm text-text-secondary">
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>YOLOv8 fine-tuning across 5,000+ annotated images — 20% faster inference</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>LLM/RAG agents with Whisper STT and Edge-TTS — sub-200ms voice latency</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>IBM Granite financial literacy agent — 35% reduction in simulated query-resolution time</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="shrink-0 mt-0.5 text-glacier-cyan">→</span>
                <span>Online examination portal with RBAC — 70% higher admin result-processing efficiency</span>
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
