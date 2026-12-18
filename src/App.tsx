/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { ProjectItem } from './data/portfolio';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProjectRef, setContactProjectRef] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const openContact = (projectName = '') => {
    setContactProjectRef(projectName);
    setContactOpen(true);
  };

  return (
    <main
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ backgroundColor: '#0C0C0C', overflowX: 'clip' }}
    >
      <HeroSection onOpenContact={() => openContact()} />
      <MarqueeSection />
      <AboutSection onOpenContact={() => openContact()} />
      <ServicesSection />
      <ProjectsSection onSelectProject={setSelectedProject} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectName) => openContact(projectName)}
      />

      <ContactModal
        isOpen={contactOpen}
        initialProject={contactProjectRef}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}
