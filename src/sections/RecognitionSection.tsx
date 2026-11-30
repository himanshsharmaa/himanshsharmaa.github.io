import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Container from '../components/Container';
import { timelineTabs } from '../data/timeline';

const recognitionItems =
  timelineTabs.find((tab) => tab.id === 'certifications')?.items ?? [];

export default function RecognitionSection() {
  return (
    <section id="recognition" aria-labelledby="recognition-heading" className="w-full bg-transparent py-24">
      <Container>
        <SectionHeading
          id="recognition-heading"
          title="Recognition & Certifications"
          description="Hackathons, certifications, and credentials earned across AI, cloud, and machine learning."
        />

        <div className="mt-12 grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
          {recognitionItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass-panel flex h-full flex-col rounded-2xl p-6 text-left md:p-8"
            >
              <div className="mb-4 flex flex-col justify-between gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">{item.year}</span>
                {item.company && (
                  <span className="font-body text-[11px] font-medium text-silver">{item.company}</span>
                )}
              </div>
              <h3 className="mb-2 font-display text-xl font-medium tracking-tight text-main">{item.title}</h3>
              <span className="mb-3 inline-block font-body text-xs font-semibold uppercase tracking-[0.14em] text-glacier-cyan">
                {item.company ? 'Certification' : 'Hackathon'}
              </span>
              {item.bullets.length > 0 && (
                <p className="font-body text-sm leading-relaxed text-silver">{item.bullets[0]}</p>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
