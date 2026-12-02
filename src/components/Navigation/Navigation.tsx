import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, ArrowUpRight } from 'lucide-react';
import {
  NAVIGATION_ITEMS,
  LANGUAGE_OPTIONS,
  DRAWER_NEWS_CATEGORIES,
} from '../../data/navigation';
import { ChanneliamLogo } from '../common/ChanneliamLogo';
import type {
  LanguageCode,
  NavigationItem,
  NewsCategorySlug,
} from '../../types/news';

interface NavigationProps {
  activeNavId: string;
  activeCategory: NewsCategorySlug;
  onSelectNav: (
    item: NavigationItem,
    categoryOverride?: NewsCategorySlug,
    hrefOverride?: string
  ) => void;
  onSelectNewsCategory: (slug: NewsCategorySlug) => void;
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
  selectedLanguage: LanguageCode;
}

export function Navigation({
  activeNavId,
  activeCategory,
  onSelectNav,
  onSelectNewsCategory,
  isDrawerOpen,
  onCloseDrawer,
  selectedLanguage,
}: NavigationProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
        onCloseDrawer();
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onCloseDrawer]);

  const handleLinkClick = (
    item: NavigationItem,
    categoryOverride?: NewsCategorySlug,
    hrefOverride?: string
  ) => {
    setOpenDropdownId(null);
    onCloseDrawer();
    onSelectNav(item, categoryOverride, hrefOverride);
  };

  const handleDrawerCategoryClick = (slug: NewsCategorySlug) => {
    onCloseDrawer();
    onSelectNewsCategory(slug);
    document.getElementById('hero-news')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Horizontal Landing Page Navigation (moved into hamburger menu on mobile) */}
      <nav
        ref={navRef}
        aria-label="Primary sections"
        className="hidden md:block sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <ul className="flex items-center justify-between w-full max-w-6xl gap-4 lg:gap-6">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                const hasDropdown = Boolean(item.dropdown?.length);
                const isDropdownOpen = openDropdownId === item.id;

                return (
                  <li
                    key={item.id}
                    className="relative shrink-0"
                    onMouseEnter={() => {
                      if (hasDropdown) setOpenDropdownId(item.id);
                    }}
                    onMouseLeave={() => {
                      if (hasDropdown) setOpenDropdownId(null);
                    }}
                  >
                    <div className="flex items-center">
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`relative py-3 text-[13.5px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 inline-flex items-center gap-1 ${
                          isActive
                            ? 'text-[#D71920]'
                            : 'text-[#111111] hover:text-[#D71920]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D71920] rounded-full"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                      {hasDropdown && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDropdownId(isDropdownOpen ? null : item.id)
                          }
                          aria-expanded={isDropdownOpen}
                          aria-label={`Toggle ${item.label} submenu`}
                          className="ml-0.5 p-1 text-neutral-500 hover:text-[#D71920] transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${
                              isDropdownOpen ? 'rotate-180 text-[#D71920]' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {hasDropdown && isDropdownOpen && (
                      <div className="absolute left-0 top-full w-64 rounded-xl border border-neutral-200 bg-white shadow-lg py-2 z-50">
                        {item.dropdown!.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(
                                item,
                                sub.categoryFilter,
                                sub.href
                              );
                            }}
                            className="block px-4 py-2.5 hover:bg-[#FAF9F7] transition-colors group"
                          >
                            <span className="block text-xs font-semibold text-[#111111] group-hover:text-[#D71920]">
                              {sub.label}
                            </span>
                            {sub.description && (
                              <span className="mt-0.5 block text-[11px] text-neutral-500 leading-snug">
                                {sub.description}
                              </span>
                            )}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>

      {/* Touch-Friendly Slide-Over Navigation Drawer (Hamburger Menu) */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Channeliam Navigation Directory"
        >
          <div
            className="fixed inset-0"
            onClick={onCloseDrawer}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white border-l border-neutral-200 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
              <div>
                <ChanneliamLogo variant="dark" className="mb-1" />
                <p className="text-[11px] font-medium text-neutral-500">
                  More Than News · Business | Ideas | People | Impact
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-[#111111] hover:border-[#111111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-5 space-y-6">
              {/* Main Platform Navigation */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-2">
                  Platform Sections
                </p>
                <ul className="divide-y divide-neutral-100">
                  {NAVIGATION_ITEMS.map((item) => {
                    const isActive = activeNavId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item);
                          }}
                          className={`flex items-center justify-between min-h-[44px] py-2.5 text-sm font-semibold transition-colors ${
                            isActive
                              ? 'text-[#D71920]'
                              : 'text-[#111111] hover:text-[#D71920]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="text-[11px] uppercase tracking-wider text-[#D71920]">
                              Active
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* News Section Categories */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-2.5">
                  News Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {DRAWER_NEWS_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleDrawerCategoryClick(cat.slug)}
                        className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#D71920] bg-[#D71920] text-white'
                            : 'border-neutral-200 bg-[#FAF9F7] text-[#111111] hover:border-[#D71920] hover:text-[#D71920]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Language Editions */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-2.5">
                  Language Editions
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {LANGUAGE_OPTIONS.map((lang) => {
                    const active = lang.code === selectedLanguage;
                    return (
                      <a
                        key={lang.code}
                        href={lang.editionUrl}
                        aria-current={active ? 'true' : undefined}
                        className={`flex flex-col justify-center min-h-[48px] px-3.5 py-2 text-left text-xs font-semibold rounded-xl border transition-colors ${
                          active
                            ? 'border-[#D71920] bg-[#D71920] text-white'
                            : 'border-neutral-200 bg-[#FAF9F7] text-[#111111] hover:border-[#D71920]'
                        }`}
                      >
                        <span className="block">{lang.label}</span>
                        <span
                          className={`block text-[11px] font-normal ${
                            active ? 'text-white/85' : 'text-neutral-500'
                          }`}
                        >
                          {lang.nativeLabel}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-neutral-200 pt-5 space-y-2.5">
                <a
                  href="https://channeliam.com/business_advisory/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full min-h-[44px] px-4 py-3 bg-[#111111] text-white text-xs font-semibold rounded-full hover:bg-[#D71920] transition-colors"
                >
                  <span>Business Advisory</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://en.channeliam.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full min-h-[44px] px-4 py-3 border border-neutral-300 text-[#111111] text-xs font-semibold rounded-full hover:border-[#111111] transition-colors"
                >
                  <span>Visit en.channeliam.com</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
