import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useResumeStore } from './store/resumeStore';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SignInModal } from './components/layout/SignInModal';
import { Toast } from './components/ui/Toast';
import { Hero } from './components/landing/Hero';
import { Templates } from './components/landing/Templates';
import { Features } from './components/landing/Features';
import { HowItWorks } from './components/landing/HowItWorks';
import { Pricing } from './components/landing/Pricing';
import { Testimonials } from './components/landing/Testimonials';
import { FinalCTA } from './components/landing/FinalCTA';
import { DashboardShell } from './components/dashboard/DashboardShell';
import { ResumeEditor } from './components/editor/ResumeEditor';
import { TemplatesPage } from './pages/TemplatesPage';

export default function App() {
  const route = useResumeStore((s) => s.route);

  return (
    <>
      <AnimatePresence mode="wait">
        {route === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="min-h-screen flex flex-col bg-[#FAFAFB]"
          >
            <Navbar />
            <main className="flex-1">
              <Hero />
              <Templates />
              <Features />
              <HowItWorks />
              <Pricing />
              <Testimonials />
              <FinalCTA />
            </main>
            <Footer />
          </motion.div>
        )}

        {route === 'templates' && (
          <motion.div
            key="templates"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <TemplatesPage />
          </motion.div>
        )}

        {route === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DashboardShell />
          </motion.div>
        )}

        {route === 'editor' && (
          <motion.div
            key="editor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ResumeEditor />
          </motion.div>
        )}
      </AnimatePresence>

      <SignInModal />
      <Toast />
    </>
  );
}
