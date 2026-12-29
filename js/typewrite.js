// Initialize menu when HTML parsing is complete
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCart();
  console.log("DOMContentLoaded: Page is ready");

  // Library 1: Typewriter.js animation in Home section
  const typewriterTarget = document.getElementById("typewriterText");
  if (typewriterTarget && typeof Typewriter !== "undefined") {
    const typewriter = new Typewriter(typewriterTarget, {
      loop: true,       // repeats the messages forever
      delay: 65,        // typing speed in milliseconds
      deleteSpeed: 35   // deleting speed in milliseconds
    });

typewriter
      .typeString('<span style="color: #38bdf8;">Order Your Favourite Food!</span>')
      .pauseFor(1800)
      .deleteAll()
      .typeString('<span style="color: #4ade80;">Fresh Food, Happy Campus!</span>')
      .pauseFor(1800)
      .deleteAll()
      .typeString('<span style="color: #fb923c;">Fast Checkout with Live Cart!</span>')
      .pauseFor(1800)
      .deleteAll()
      .start();
  }
});