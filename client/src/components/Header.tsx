import { APP_LOGO, APP_TITLE, NAV_LINKS } from "@/const";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useCallback } from "react";
import { useScrollTo } from "@/hooks/useScrollTo";
import MobileMenu from "./MobileMenu";
import type { NavLink } from "@/types";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollTo = useScrollTo();

  const handleNavClick = useCallback((href: string) => {
    setIsMenuOpen(false);
    scrollTo(href);
  }, [scrollTo]);

  const handleBudgetClick = useCallback(() => {
    handleNavClick("#contato");
  }, [handleNavClick]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-10" />
            <h1 className="text-xl font-bold text-gray-900">{APP_TITLE}</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {NAV_LINKS.map((link: NavLink) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}
            <a
              href="/files"
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Ficheiros
            </a>
          </nav>

          {/* Desktop Budget Button */}
          <div className="hidden md:block">
            <Button
              onClick={handleBudgetClick}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Orçamento
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <MobileMenu
            onNavClick={handleNavClick}
            onBudgetClick={handleBudgetClick}
          />
        )}
      </div>
    </header>
  );
}
