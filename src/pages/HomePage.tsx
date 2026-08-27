import React from 'react';
import { Hero } from '../components/Hero';
import { Introduction } from '../components/Introduction';
import { Services } from '../components/Services';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { EmotionalStory } from '../components/EmotionalStory';
import { FeaturedStory } from '../components/FeaturedStory';
import { Process } from '../components/Process';
import { Coverage } from '../components/Coverage';
import { Testimonials } from '../components/Testimonials';
import { FinalCTA } from '../components/FinalCTA';
import { SEO } from '../components/SEO';

interface HomePageProps {
  onNavigatePage: (page: string) => void;
  onSelectProject: (slug: string) => void;
  onOpenLightbox: (imageUrl: string, caption: string) => void;
  onOpenVRModal: () => void;
  onOpenVideoModal: (url: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigatePage,
  onSelectProject,
  onOpenLightbox,
  onOpenVRModal,
  onOpenVideoModal
}) => {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEO />
      
      {/* 02. Cinematic Hero */}
      <Hero
        onExploreClick={() => scrollToSection('portfolio-section')}
        onBookClick={() => onNavigatePage('contact')}
      />

      {/* 03. Introduction Section */}
      <Introduction />

      {/* 04. Services Section */}
      <Services
        onSelectService={() => onNavigatePage('contact')}
        onOpenVRModal={onOpenVRModal}
        onOpenVideoModal={onOpenVideoModal}
      />

      {/* 05. Featured Work Grid */}
      <PortfolioGrid
        onSelectProject={onSelectProject}
        onOpenLightbox={onOpenLightbox}
      />

      {/* 06. Emotional Brand Story */}
      <EmotionalStory />

      {/* 07. Portfolio Preview / Featured Story */}
      <FeaturedStory onViewStory={onSelectProject} />

      {/* 08. Process / The Experience */}
      <Process />

      {/* 09. India-Wide Coverage */}
      <Coverage onTalkClick={() => onNavigatePage('contact')} />

      {/* 10. Testimonials */}
      <Testimonials />

      {/* 11. Final Homepage CTA */}
      <FinalCTA
        onStartConversation={() => onNavigatePage('contact')}
        onViewWork={() => onNavigatePage('work')}
      />
    </>
  );
};
