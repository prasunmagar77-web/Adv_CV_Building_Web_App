import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';
import Register from './Register';

export function Navbar() {
  const route = useResumeStore((s) => s.route);
  const navigate = useResumeStore((s) => s.navigate);
  const isSignedIn = useResumeStore((s) => s.isSignedIn);
  const setSignInModalOpen = useResumeStore((s) => s.setSignInModalOpen);
  const createResume = useResumeStore((s) => s.createResume);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavAnchor = (sectionId) => {
    setMobileMenuOpen(false);
    if (route !== 'landing') {
      navigate('landing');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 no-print ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-slate-200/90 shadow-2xs'
          : 'bg-[#FAFAFB]/85 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            navigate('landing');
          }}
          className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
        >
          Vellum
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleNavAnchor('hero')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('templates');
            }}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              route === 'templates' ? 'text-indigo-600 font-semibold' : 'hover:text-slate-900'
            }`}
          >
            Resume Templates
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('features')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('pricing')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pricing
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('about')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          {isSignedIn ? (
            <button
              type="button"
              onClick={() => navigate('dashboard', 'overview')}
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dashboard
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSignInModalOpen(true)}
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
              
            </button>
            
            
          )}

          <Button
            size="sm"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-sm"
            onClick={() => createResume('modern')}
          >
            Get Started
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="md:hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavAnchor('hero')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('templates');
            }}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700"
          >
            Resume Templates
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('features')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('pricing')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700"
          >
            Pricing
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('about')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700"
          >
            About
          </button>
          <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setMobileMenuOpen(false);
                if (isSignedIn) navigate('dashboard', 'overview');
                else setSignInModalOpen(true);
              }}
            >
              {isSignedIn ? 'Dashboard' : 'Sign In'}
            </Button>
            <Button
              className="flex-1 bg-indigo-600 hover:bg-indigo-700"
              onClick={() => {
                setMobileMenuOpen(false);
                createResume('modern');
              }}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
