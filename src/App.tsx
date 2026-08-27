import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Lightbox } from './components/Lightbox';
import { VRViewerModal } from './components/VRViewerModal';
import { VideoModal } from './components/VideoModal';

import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { StoryPage } from './pages/StoryPage';

export function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [storySlug, setStorySlug] = useState<string | null>(null);

  // Lightbox State
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageUrl: string;
    caption?: string;
  }>({
    isOpen: false,
    imageUrl: '',
    caption: ''
  });

  // VR Modal State
  const [isVRModalOpen, setIsVRModalOpen] = useState(false);

  // Video Modal State
  const [videoModalState, setVideoModalState] = useState<{
    isOpen: boolean;
    videoUrl: string;
  }>({
    isOpen: false,
    videoUrl: ''
  });

  // Handle URL hash or direct story clicks
  const handleSelectProject = (slug: string) => {
    setStorySlug(slug);
    setActivePage('story');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePage = (page: string) => {
    setActivePage(page);
    setStorySlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLightbox = (imageUrl: string, caption?: string) => {
    setLightboxState({
      isOpen: true,
      imageUrl,
      caption
    });
  };

  const handleOpenVideoModal = (videoUrl: string) => {
    setVideoModalState({
      isOpen: true,
      videoUrl
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFEE] text-[#580023] font-sans">
      {/* Navigation Header */}
      <Header
        activePage={activePage}
        setActivePage={handleNavigatePage}
        isTransparent={activePage === 'home'}
      />

      {/* Main Page View Router */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <HomePage
            onNavigatePage={handleNavigatePage}
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
            onOpenVRModal={() => setIsVRModalOpen(true)}
            onOpenVideoModal={handleOpenVideoModal}
          />
        )}

        {activePage === 'work' && (
          <WorkPage
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onNavigatePage={handleNavigatePage}
            onOpenVRModal={() => setIsVRModalOpen(true)}
            onOpenVideoModal={handleOpenVideoModal}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onNavigatePage={handleNavigatePage} />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'story' && storySlug && (
          <StoryPage
            slug={storySlug}
            onBackToWork={() => handleNavigatePage('work')}
            onOpenLightbox={handleOpenLightbox}
            onOpenVRModal={() => setIsVRModalOpen(true)}
            onOpenVideoModal={handleOpenVideoModal}
            onBookDate={() => handleNavigatePage('contact')}
          />
        )}
      </main>

      {/* Floating WhatsApp Quick Chat Badge */}
      <WhatsAppButton />

      {/* Interactive Lightbox Modal */}
      <Lightbox
        isOpen={lightboxState.isOpen}
        imageUrl={lightboxState.imageUrl}
        caption={lightboxState.caption}
        onClose={() => setLightboxState(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Interactive 360° VR Modal */}
      <VRViewerModal
        isOpen={isVRModalOpen}
        onClose={() => setIsVRModalOpen(false)}
      />

      {/* Embedded Video Modal */}
      <VideoModal
        isOpen={videoModalState.isOpen}
        videoUrl={videoModalState.videoUrl}
        onClose={() => setVideoModalState(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Editorial Minimal Footer */}
      <Footer setActivePage={handleNavigatePage} />
    </div>
  );
}

export default App;
