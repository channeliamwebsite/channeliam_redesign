import { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from '../components/Header/Header';
import { Navigation } from '../components/Navigation/Navigation';
import { HeroNews } from '../components/HeroNews/HeroNews';
import { BeyondChanneliam } from '../components/BeyondChanneliam/BeyondChanneliam';
import { FlagshipInitiatives } from '../components/FlagshipInitiatives/FlagshipInitiatives';
import { Founder } from '../components/Founder/Founder';
import { BusinessAdvisory } from '../components/BusinessAdvisory/BusinessAdvisory';
import { VideoStories } from '../components/VideoStories/VideoStories';
import { UpcomingEvents } from '../components/UpcomingEvents/UpcomingEvents';
import { Newsletter } from '../components/Newsletter/Newsletter';
import { Footer } from '../components/Footer/Footer';
import { fetchChanneliamNews } from '../services/newsService';
import { filterArticles } from '../utils/newsTransform';
import type {
  LanguageCode,
  NavigationItem,
  NewsArticle,
  NewsCategorySlug,
} from '../types/news';

export function HomePage() {
  const [selectedLanguage] = useState<LanguageCode>('en');

  const [activeNavId, setActiveNavId] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<NewsCategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined
  );

  const loadNews = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    const result = await fetchChanneliamNews({ forceRefresh });
    setArticles(result.articles);
    setErrorMessage(result.errorMessage);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadNews(false);
  }, [loadNews]);

  const filteredArticles = useMemo(
    () => filterArticles(articles, activeCategory, searchQuery),
    [articles, activeCategory, searchQuery]
  );

  const handleSelectNav = (
    item: NavigationItem,
    categoryOverride?: NewsCategorySlug,
    hrefOverride?: string
  ) => {
    setActiveNavId(item.id);
    const nextCategory = categoryOverride ?? item.categoryFilter;
    if (nextCategory) {
      setActiveCategory(nextCategory);
    }
    const targetHref = hrefOverride ?? item.href;
    if (targetHref && targetHref.startsWith('#')) {
      const el = document.getElementById(targetHref.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveNavId('home');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header
        selectedLanguage={selectedLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isSearchOpen={isSearchOpen}
        onToggleSearch={() => setIsSearchOpen((prev) => !prev)}
        isMobileMenuOpen={isDrawerOpen}
        onToggleMobileMenu={() => setIsDrawerOpen((prev) => !prev)}
        notifications={articles}
      />

      <Navigation
        activeNavId={activeNavId}
        activeCategory={activeCategory}
        onSelectNav={handleSelectNav}
        onSelectNewsCategory={(slug) => setActiveCategory(slug)}
        isDrawerOpen={isDrawerOpen}
        onCloseDrawer={() => setIsDrawerOpen(false)}
        selectedLanguage={selectedLanguage}
      />

      <main className="flex-1">
        {/* Section 02: Hero News Experience + Top Stories */}
        <HeroNews
          articles={filteredArticles}
          isLoading={isLoading}
          errorMessage={errorMessage}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
          onRetryFetch={() => void loadNews(true)}
        />

        {/* Section 03: Beyond Channeliam */}
        <BeyondChanneliam />

        {/* Section 04: Our Flagship Initiatives */}
        <FlagshipInitiatives />

        {/* Section 05: Meet Our Founder */}
        <Founder />

        {/* Section 06: Strategic Business Advisory by Channeliam */}
        <BusinessAdvisory />

        {/* Sections 07 & 08: Channeliam Video Stories (Left) & Upcoming Events (Right) Side-by-Side */}
        <section
          aria-label="Channeliam Video Stories and Upcoming Events"
          className="bg-white py-8 sm:py-10"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch">
              <div className="lg:col-span-7">
                <VideoStories />
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-neutral-200 lg:pl-8">
                <UpcomingEvents />
              </div>
            </div>
          </div>
        </section>

        {/* Section 09: Newsletter */}
        <Newsletter />
      </main>

      {/* Section 10: Footer */}
      <Footer
        onSelectCategory={(slug) => {
          setActiveCategory(slug);
        }}
      />
    </div>
  );
}
