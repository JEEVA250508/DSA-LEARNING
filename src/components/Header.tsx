import { Menu, X } from 'lucide-react';

export type AppView =
  | 'dashboard'
  | 'level'
  | 'lesson'
  | 'bookmarks'
  | 'playground'
  | 'profile';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onResumeLearning: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export default function Header({
  activeView,
  onNavigate,
  onResumeLearning,
  mobileMenuOpen,
  onToggleMobileMenu,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-orange-500/20 bg-[#07070b]/95 shadow-[0_6px_30px_-14px_rgba(249,115,22,0.35)]">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Title */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Toggle curriculum sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121218] text-zinc-200 transition hover:border-orange-500/60 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="#dashboard"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dashboard');
            }}
            data-cursor="nav"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            DSA{' '}
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-purple-400 bg-clip-text text-transparent">
              Mastery
            </span>
          </a>
        </div>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'level', label: 'Levels' },
            { id: 'playground', label: 'Playground' },
            { id: 'bookmarks', label: 'Bookmarks' },
            { id: 'profile', label: 'Profile' },
          ].map((link) => {
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                data-cursor="nav"
                onClick={() => onNavigate(link.id as AppView)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-gradient-to-r after:from-orange-500 after:to-red-500'
                    : 'hover:text-orange-300'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="rounded-lg border border-white/10 bg-[#12121a] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-orange-500/50 md:hidden whitespace-nowrap shrink-0"
          >
            Profile
          </button>
          <button
            type="button"
            onClick={onResumeLearning}
            className="rounded-lg bg-gradient-to-r from-orange-600 to-red-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(249,115,22,0.3)] transition hover:from-orange-500 hover:to-red-500 whitespace-nowrap shrink-0"
          >
            Resume Lesson
          </button>
        </div>
      </div>
    </header>
  );
}
