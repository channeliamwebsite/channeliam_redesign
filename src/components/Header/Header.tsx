import { useState, useRef, useEffect } from 'react';
import { Bell, Search, Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import { ChanneliamLogo } from '../common/ChanneliamLogo';
import { LANGUAGE_OPTIONS, getLanguageEditionUrl } from '../../data/navigation';
import type { LanguageCode, NewsArticle } from '../../types/news';

interface HeaderProps {
  selectedLanguage: LanguageCode;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isSearchOpen: boolean;
  onToggleSearch: () => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  notifications: NewsArticle[];
}

export function Header({
  selectedLanguage,
  searchQuery,
  onSearchChange,
  isSearchOpen,
  onToggleSearch,
  isMobileMenuOpen,
  onToggleMobileMenu,
  notifications,
}: HeaderProps) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const notificationRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleToggleNotifications = () => {
    setIsNotificationsOpen((prev) => !prev);
    setHasUnreadNotifications(false);
  };

  const handleDirectLanguageSelect = (code: LanguageCode) => {
    const targetUrl = getLanguageEditionUrl(code);
    window.location.assign(targetUrl);
  };

  return (
    <header id="top" className="bg-white border-b border-neutral-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-3 sm:py-3.5">
          {/* Left: Official Channeliam Logo + Vertical Separator + Tagline & Positioning */}
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <a
              href="#top"
              aria-label="Channeliam Home"
              className="focus-visible:outline-2 rounded-sm shrink-0"
            >
              <ChanneliamLogo variant="dark" />
            </a>

            <div
              className="hidden md:block h-9 w-px bg-neutral-300 shrink-0"
              aria-hidden="true"
            />

            <div className="hidden md:flex flex-col justify-center min-w-0">
              <span className="text-[15px] font-bold tracking-tight text-[#111111] whitespace-nowrap leading-tight">
                More Than News.
              </span>
              <span className="mt-0.5 text-[12px] font-medium text-neutral-600 whitespace-nowrap">
                Business <span className="text-neutral-400 mx-0.5">|</span> Ideas{' '}
                <span className="text-neutral-400 mx-0.5">|</span> People{' '}
                <span className="text-neutral-400 mx-0.5">|</span> Impact
              </span>
            </div>
          </div>

          {/* Right: Direct Language Selector + Search + Notification + Hamburger Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop Direct Language Links */}
            <div
              className="hidden lg:flex items-center gap-2 mr-1"
              role="group"
              aria-label="Language Edition Selector"
            >
              {LANGUAGE_OPTIONS.map((lang) => {
                const active = lang.code === selectedLanguage;
                return (
                  <a
                    key={lang.code}
                    href={lang.editionUrl}
                    aria-current={active ? 'true' : undefined}
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#D71920] bg-[#D71920] text-white'
                        : 'border-neutral-300 bg-white text-[#111111] hover:border-[#D71920] hover:text-[#D71920]'
                    }`}
                  >
                    <span>{lang.nativeLabel}</span>
                    {lang.code === 'en' && (
                      <ChevronDown className="h-3 w-3 opacity-90" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Compact Direct Language Select on Tablet/Mobile */}
            <div className="lg:hidden">
              <label htmlFor="mobile-lang-select" className="sr-only">
                Select language edition
              </label>
              <select
                id="mobile-lang-select"
                value={selectedLanguage}
                onChange={(e) =>
                  handleDirectLanguageSelect(e.target.value as LanguageCode)
                }
                className="h-10 min-w-[68px] rounded-full border border-neutral-300 bg-[#FAF9F7] px-2.5 text-xs font-semibold text-[#111111] focus:border-[#D71920] cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.code.toUpperCase()} · {lang.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Toggle */}
            <button
              type="button"
              onClick={onToggleSearch}
              aria-expanded={isSearchOpen}
              aria-label={isSearchOpen ? 'Close news search' : 'Open news search'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150 cursor-pointer ${
                isSearchOpen
                  ? 'bg-[#D71920] text-white'
                  : 'text-[#111111] hover:bg-[#F2F2F2]'
              }`}
            >
              {isSearchOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.9} />
              ) : (
                <Search className="h-[18px] w-[18px]" strokeWidth={1.9} />
              )}
            </button>

            {/* Notification Popover Toggle */}
            <div className="relative" ref={notificationRef}>
              <button
                type="button"
                onClick={handleToggleNotifications}
                aria-expanded={isNotificationsOpen}
                aria-label="Latest news briefings"
                className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150 cursor-pointer ${
                  isNotificationsOpen
                    ? 'bg-[#111111] text-white'
                    : 'text-[#111111] hover:bg-[#F2F2F2]'
                }`}
              >
                <Bell className="h-[18px] w-[18px]" strokeWidth={1.9} />
                {hasUnreadNotifications && (
                  <span
                    className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#D71920] ring-2 ring-white"
                    aria-hidden="true"
                  />
                )}
              </button>

              {isNotificationsOpen && (
                <div
                  role="region"
                  aria-label="Latest News Briefings"
                  className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-neutral-200 bg-white shadow-xl z-50 overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 bg-[#FAF9F7]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                      Latest Briefings
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsNotificationsOpen(false)}
                      aria-label="Close briefings panel"
                      className="text-neutral-500 hover:text-[#111111] p-1 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <ul className="divide-y divide-neutral-100 max-h-80 overflow-y-auto">
                    {notifications.slice(0, 4).map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-4 py-3 hover:bg-[#FAF9F7] transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#D71920] mb-1">
                            <span>{item.category}</span>
                            <span className="text-neutral-500 font-normal tabular-nums">
                              {item.formattedDate}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#111111] leading-snug line-clamp-2">
                            {item.title}
                          </p>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-neutral-200 px-4 py-2.5 bg-[#FAF9F7]">
                    <a
                      href="https://en.channeliam.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D71920] hover:underline"
                    >
                      <span>View all English headlines</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Hamburger Menu Button */}
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] hover:bg-[#F2F2F2] transition-colors duration-150 cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.9} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.9} />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {isSearchOpen && (
          <div className="border-t border-neutral-200 py-3">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-3"
              role="search"
              aria-label="Search Channeliam news"
            >
              <label htmlFor="header-news-search" className="sr-only">
                Search business news, startups, leadership stories
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  id="header-news-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search headlines, startups, economy, leadership..."
                  className="w-full h-10 rounded-full border border-neutral-300 bg-[#FAF9F7] pl-10 pr-4 text-sm text-[#111111] placeholder:text-neutral-500 focus:border-[#D71920] focus:bg-white focus:outline-none"
                />
              </div>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="h-10 px-4 text-xs font-semibold text-neutral-600 border border-neutral-300 rounded-full hover:text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onToggleSearch}
                className="h-10 px-5 text-xs font-semibold text-white bg-[#111111] rounded-full hover:bg-[#D71920] transition-colors whitespace-nowrap cursor-pointer"
              >
                Done
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
