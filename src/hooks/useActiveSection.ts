import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    let activeId = sectionIds[0];
    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;
      const marker = window.scrollY + 96;
      let nextId = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= marker + 2
        ) {
          nextId = id;
        } else {
          break;
        }
      }

      if (nextId !== activeId) {
        activeId = nextId;
        setActiveSection(nextId);
      }
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [sectionIds]);

  return activeSection;
}