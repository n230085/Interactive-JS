// Anime.js Animations for Headings, Buttons, Logo & Food Cards
  if (typeof anime !== "undefined") {
    // 1. Elastic drop-in animation for the navbar logo
    anime({
      targets: ".logo",
      translateY: [-25, 0],
      opacity: [0, 1],
      duration: 900,
      easing: "easeOutElastic(1, .6)"
    });

    // 2. Smooth slide-in for hero heading and buttons
    anime({
      targets: "#home h1, #home .btn-group .btn",
      translateY: [25, 0],
      opacity: [0, 1],
      delay: anime.stagger(120),
      duration: 700,
      easing: "easeOutQuad"
    });

    // 3. Staggered zoom-in animation for all food cards
    anime({
      targets: ".food-card",
      scale: [0.88, 1],
      opacity: [0, 1],
      delay: anime.stagger(70, { start: 200 }),
      duration: 600,
      easing: "easeOutExpo"
    });
  }
  if (typeof anime !== "undefined") {
    anime({
      targets: "#navCartCount",
      scale: [1.6, 1],
      duration: 450,
      easing: "easeOutElastic(1, .5)"
    });
  }