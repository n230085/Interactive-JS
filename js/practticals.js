// Library 2: Particles.js background in Home section
  if (typeof particlesJS !== "undefined" && document.getElementById("particles-js")) {
    particlesJS("particles-js", {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: "#38bdf8" },
        shape: { type: "circle" },
        opacity: { value: 0.6 },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 140,
          color: "#38bdf8",
          opacity: 0.35,
          width: 1
        },
        move: {
          enable: true,
          speed: 2,
          out_mode: "out"
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          repulse: { distance: 90 },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }