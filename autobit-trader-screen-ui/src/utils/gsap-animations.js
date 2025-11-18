import { gsap } from "gsap";

export const animateNavItems = (elements) => {
  if (!elements || elements.length === 0) return;

  gsap.fromTo(
    elements,
    {
      y: 25,
      opacity: 0,
      scale: 0.8,    
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,      
      duration: 1, 
      ease: "power3.out",
      stagger: 0.20,
    }
  );
};
export const slideMenu = (element, isOpen) => {
  if (!element) return;

  gsap.to(element, {
    x: isOpen ? 0 : "-100%",
    duration: 0.4,
    ease: isOpen ? "power3.out" : "power3.in",
  });
};
