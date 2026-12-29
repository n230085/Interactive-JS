// GSAP Animations for Headings, Buttons, Food Cards & Cart
  if (typeof gsap !== "undefined") {
    // 1. Animate the Hero heading & content sliding in
    gsap.from("#home h1, #home p, #home .btn-group", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out"
    });

    // 2. Staggered entrance animation for all food cards
    gsap.from(".food-card", {
      scale: 0.9,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: "back.out(1.4)"
    });

    // 3. Subtle bounce animation on the Cart Panel
    gsap.from(".cart-panel", {
      x: 40,
      opacity: 0,
      duration: 0.8,
      delay: 0.3,
      ease: "power2.out"
    });
  }
  if (typeof gsap !== "undefined") {
    gsap.fromTo(
      "#navCartCount",
      { scale: 1.5, color: "#ea580c" },
      { scale: 1, color: "#ffffff", duration: 0.35, ease: "bounce.out" }
    );
  }