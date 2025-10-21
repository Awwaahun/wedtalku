import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import TemplateGallery from './components/TemplateGallery';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import InvitationBuilder from './components/InvitationBuilder';
import InvitationView from './components/InvitationView';
import { Template } from './lib/supabase';

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [viewMode, setViewMode] = useState<'home' | 'view'>('home');
  const [invitationSlug, setInvitationSlug] = useState<string | null>(null);

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/invitation/')) {
      const slug = path.replace('/invitation/', '');
      setInvitationSlug(slug);
      setViewMode('view');
    }
  }, []);

  const handleTemplateClick = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleBuilderSuccess = (slug: string) => {
    setSelectedTemplate(null);
    setInvitationSlug(slug);
    setViewMode('view');
    window.history.pushState({}, '', `/invitation/${slug}`);
  };

  const handleBackToHome = () => {
    setViewMode('home');
    setInvitationSlug(null);
    window.history.pushState({}, '', '/');
  };

  if (viewMode === 'view' && invitationSlug) {
    return (
      <div>
        <button
          onClick={handleBackToHome}
          className="fixed top-4 left-4 z-50 bg-white text-gray-700 px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all font-medium"
        >
          ← Kembali
        </button>
        <InvitationView slug={invitationSlug} />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <TemplateGallery onTemplateSelect={handleTemplateClick} />
      <Pricing />
      <Footer />

      {selectedTemplate && (
        <InvitationBuilder
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
          onSuccess={handleBuilderSuccess}
        />
      )}
    </div>
  );
}

export default App;
