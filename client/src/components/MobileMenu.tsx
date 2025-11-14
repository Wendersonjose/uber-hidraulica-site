import { memo } from "react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/const";
import type { NavLink } from "@/types";

interface MobileMenuProps {
  onNavClick: (href: string) => void;
  onBudgetClick: () => void;
}

function MobileMenu({ onNavClick, onBudgetClick }: MobileMenuProps) {
  return (
    <nav
      className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4"
      aria-label="Navegação mobile"
    >
      <div className="flex flex-col gap-4">
        {NAV_LINKS.map((link: NavLink) => (
          <button
            key={link.href}
            onClick={() => onNavClick(link.href)}
            className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-left"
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
        <Button
          onClick={onBudgetClick}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          Orçamento
        </Button>
      </div>
    </nav>
  );
}

export default memo(MobileMenu);
