import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#" },
  { label: "Tech Stack", href: "#" },
  { label: "Experience", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

function scrollToChat() {
  document
    .getElementById("ai-chat-card")
    ?.scrollIntoView({ behavior: "smooth", block: "center" });
  window.dispatchEvent(new Event("focus-ai-chat"));
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleChatClick = () => {
    setIsMenuOpen(false);
    scrollToChat();
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="h-16 md:h-20 flex justify-between items-center px-4 sm:px-6 lg:px-16">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 bg-slate-900 text-white rounded-lg flex items-center justify-center font-bold text-lg sm:text-xl shrink-0">
            NK
          </div>
          <span className="text-base sm:text-xl font-semibold truncate">
            Nanda kishore K
          </span>
        </div>

        <div className="hidden lg:flex gap-8 text-gray-700">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-gray-900 transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToChat}
            className="hidden sm:inline-flex bg-slate-900 text-white px-4 lg:px-5 py-2.5 lg:py-3 rounded-xl hover:bg-slate-800 transition text-sm lg:text-base"
          >
            Talk To My AI
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="lg:hidden w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-700"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 px-4 sm:px-6 pb-4 bg-white">
          <div className="flex flex-col gap-1 pt-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-3 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleChatClick}
              className="mt-2 bg-slate-900 text-white px-4 py-3 rounded-xl hover:bg-slate-800 transition sm:hidden"
            >
              Talk To My AI
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
