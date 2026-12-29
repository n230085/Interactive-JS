// ScrollReveal.js Animations for Sections, Food Cards & Cart
  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
      origin: "bottom",   // slide in from bottom
      distance: "35px",   // how far elements travel
      duration: 700,      // animation length in ms
      delay: 100,         // delay before starting
      easing: "ease-out",
      reset: false        // animate only once (set true to replay when scrolling back up)
    });

    // 1. Reveal all lab module sections smoothly while scrolling
    sr.reveal(".card:not(#home)", {
      interval: 100
    });

    // 2. Reveal food cards one after another
    sr.reveal(".food-card", {
      origin: "bottom",
      distance: "25px",
      interval: 75
    });

    // 3. Reveal the shopping cart panel from the right
    sr.reveal(".cart-panel", {
      origin: "right",
      distance: "40px",
      delay: 200
    });
  }