import { motion } from 'framer-motion';

interface SectionHeadingProps {
  id?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
      className="mb-12 flex w-full flex-col items-start bg-transparent text-left"
    >
      <h2 id={id} className="mb-6 font-['EB_Garamond'] text-balance text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">{title}</h2>
      {description ? <p className="max-w-2xl text-pretty font-['Inter'] text-base font-medium text-slate-300 md:text-lg">{description}</p> : null}
    </motion.div>
  );
}
