import React from 'react';
import { PortfolioDetail } from '../components/PortfolioDetail';
import { SEO } from '../components/SEO';
import { portfolioItems } from '../data/content';

interface StoryPageProps {
  slug: string;
  onBackToWork: () => void;
  onOpenLightbox: (imageUrl: string, caption: string) => void;
  onOpenVRModal: () => void;
  onOpenVideoModal: (url: string) => void;
  onBookDate: () => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({
  slug,
  onBackToWork,
  onOpenLightbox,
  onOpenVRModal,
  onOpenVideoModal,
  onBookDate
}) => {
  const item = portfolioItems.find(p => p.slug === slug) || portfolioItems[0];

  return (
    <>
      <SEO
        title={`${item.title} | The Kaathal Kampany`}
        description={item.shortDescription}
        image={item.coverImage}
      />
      <PortfolioDetail
        slug={slug}
        onBack={onBackToWork}
        onOpenLightbox={onOpenLightbox}
        onOpenVRModal={onOpenVRModal}
        onOpenVideoModal={onOpenVideoModal}
        onBookDate={onBookDate}
      />
    </>
  );
};
