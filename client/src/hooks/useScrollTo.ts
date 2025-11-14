import { useCallback } from "react";

/**
 * Hook customizado para scroll suave até elementos
 */
export function useScrollTo() {
  const scrollTo = useCallback((selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return scrollTo;
}
