// Vanta.js Animated Waves Background in Home section
  if (typeof VANTA !== "undefined" && document.getElementById("home")) {
    VANTA.WAVES({
      el: "#home",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 280.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x0f172a,       // deep slate-blue waves (change hex after 0x)
      shininess: 35.0,
      waveHeight: 15.0,
      waveSpeed: 0.85,
      zoom: 0.85
    });
  }