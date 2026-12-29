// Library 3: Vanilla Tilt.js 3D effect on all food cards
  if (typeof VanillaTilt !== "undefined") {
    const cards = document.querySelectorAll(".food-card");
    VanillaTilt.init(cards, {
      max: 12,          // maximum tilt rotation in degrees
      speed: 400,       // transition speed
      glare: true,      // light glare effect on hover
      "max-glare": 0.25 // glare opacity
    });
  }