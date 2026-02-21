gsap.registerPlugin(ScrollTrigger);

/* Smooth Scroll */
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

/* Intro Timeline */
const intro = gsap.timeline();
intro
  .from(".hero-title", { y: 100, opacity: 0, duration: 1.2, ease: "expo.out" })
  .from(".hero-subtitle", { y: 40, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.8")
  .from(".stat", { y: 30, opacity: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }, "-=0.8")
  .from(".hero-visual img", { scale: 0.85, opacity: 0, duration: 1.2, ease: "expo.out" }, "-=1");

/* Scroll-Driven Animation */
gsap.timeline({
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
})
  .to(".hero-visual img", { y: -200, scale: 1.15 })
  .to(".hero-content", { y: -100, opacity: 0.6 }, 0);

/* Floating Loop */
gsap.to(".hero-visual img", { y: "+=15", duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });

/* Counter Animation */
document.querySelectorAll(".counter").forEach(counter => {
  const target = +counter.dataset.target;
  gsap.to(counter, {
    innerText: target,
    duration: 2,
    snap: { innerText: 1 },
    scrollTrigger: { trigger: counter, start: "top 80%" },
    onUpdate: function() { counter.innerText = Math.ceil(this.targets()[0].innerText); }
  });
});