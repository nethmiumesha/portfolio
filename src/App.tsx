import React from 'react';
import { OwnerProvider } from './context/OwnerContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OwnerAuthModal } from './components/OwnerAuthModal';
import { OwnerBar } from './components/OwnerBar';
import { ProjectEditorModal } from './components/ProjectEditorModal';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Research } from './sections/Research';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

export const App: React.FC = () => {
  return (
    <OwnerProvider>
      <div className="relative min-h-screen bg-background text-slate-100 selection:bg-lime-neon selection:text-background font-sans overflow-x-hidden">
        {/* Custom Spring Cursor */}
        <CustomCursor />

        {/* Global Navigation */}
        <Navbar />

        {/* Main Portfolio Sections */}
        <main className="relative z-10 flex flex-col">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Research />
          <Education />
          <Contact />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Owner-Only Studio Modals & Controls */}
        <OwnerAuthModal />
        <ProjectEditorModal />
        <OwnerBar />
      </div>
    </OwnerProvider>
  );
};

export default App;
