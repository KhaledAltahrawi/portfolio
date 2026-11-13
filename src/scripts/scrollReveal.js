import ScrollReveal from "scrollreveal";

export default function initScrollReveal(targetElements, defaultProps) {
  try {
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      document.querySelectorAll(".load-hidden").forEach((el) => {
        el.classList.remove("load-hidden");
      });
      return;
    }
  } catch (e) {}

  if (!targetElements || !targetElements.length) return;

  try {
    const sr = ScrollReveal({ reset: false });

    targetElements.forEach(({ element, animation }) => {
      sr.reveal(element, Object.assign({}, defaultProps, animation));
    });
  } catch (err) {
    console.warn("ScrollReveal initialization error:", err);
    document.querySelectorAll(".load-hidden").forEach((el) => {
      el.classList.remove("load-hidden");
    });
  }
}
