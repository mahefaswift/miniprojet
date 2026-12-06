document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");

  if (typeof gsap === "undefined") {
    preloader?.remove();
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Animation du Preloader (rideau qui descend puis disparaît)
  const tl = gsap.timeline();
  tl.from(".preloader-name", { y: 40, opacity: 0, duration: 0.6 })
    .to(".preloader-name", { opacity: 0, duration: 0.4, delay: 0.3 })
    .to(".preloader-bars .bar", {
      yPercent: 100,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.inOut",
      onComplete: () => preloader?.remove()
    })
    .from(".hero-content > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.6 }, "-=0.3")
    .from(".hero-stats .stat", { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.3");

  // 2. Apparition douce des sections au défilement (hors hero déjà animé)
  if (typeof ScrollTrigger !== "undefined") {
    gsap.utils.toArray(".section:not(.hero)").forEach((section) => {
      gsap.from(section, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true
        }
      });
    });
  }
});
