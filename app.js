(() => {
  const viewer = document.getElementById("toyViewer");
  const renderStatus = document.getElementById("renderStatus");
  const loadMessage = document.getElementById("loadMessage");
  const modelWarning = document.getElementById("modelWarning");
  const resetView = document.getElementById("resetView");
  const toggleRotation = document.getElementById("toggleRotation");
  const openAr = document.getElementById("openAr");
  const heroArButton = document.getElementById("heroArButton");
  const scaleRange = document.getElementById("scaleRange");
  const scaleOutput = document.getElementById("scaleOutput");

  function detectWebGL() {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (gl2) return "WebGL 2 activo";

    const gl1 =
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("experimental-webgl");

    return gl1 ? "WebGL activo" : "WebGL no disponible";
  }

  renderStatus.textContent = detectWebGL();

  viewer.addEventListener("load", () => {
    loadMessage.hidden = true;
    modelWarning.hidden = true;
  });

  viewer.addEventListener("error", () => {
    loadMessage.hidden = true;
    modelWarning.hidden = false;
  });

  viewer.addEventListener("progress", (event) => {
    if (!loadMessage.hidden && event.detail?.totalProgress != null) {
      const pct = Math.round(event.detail.totalProgress * 100);
      loadMessage.textContent = `Cargando modelo 3D… ${pct}%`;
    }
  });

  viewer.addEventListener("ar-status", (event) => {
    if (event.detail.status === "failed") {
      alert(
        "No fue posible iniciar la realidad aumentada en este dispositivo o navegador. " +
        "Prueba Safari en iPhone/iPad o Chrome en un Android compatible."
      );
    }
  });

  resetView.addEventListener("click", () => {
    viewer.cameraOrbit = "0deg 75deg auto";
    viewer.cameraTarget = "auto auto auto";
    viewer.fieldOfView = "30deg";
    viewer.jumpCameraToGoal();
  });

  toggleRotation.addEventListener("click", () => {
    viewer.autoRotate = !viewer.autoRotate;
    toggleRotation.textContent = viewer.autoRotate ? "Pausar giro" : "Reanudar giro";
  });

  async function launchAR() {
    try {
      await viewer.activateAR();
    } catch (error) {
      console.error(error);
      alert(
        "La realidad aumentada no está disponible aquí. " +
        "Abre esta misma página en Safari (iPhone/iPad) o Chrome (Android)."
      );
    }
  }

  openAr.addEventListener("click", launchAR);
  heroArButton.addEventListener("click", () => {
    document.getElementById("explorar").scrollIntoView({ behavior: "smooth" });
    setTimeout(launchAR, 650);
  });

  scaleRange.addEventListener("input", () => {
    const value = Number(scaleRange.value);
    const scale = value / 100;
    viewer.scale = `${scale} ${scale} ${scale}`;
    scaleOutput.value = `${value}%`;
    viewer.updateFraming();
  });

  // Small enhancement: pause auto-rotation when the model is being manipulated.
  viewer.addEventListener("pointerdown", () => {
    viewer.autoRotate = false;
    toggleRotation.textContent = "Reanudar giro";
  });

  // Register the lightweight PWA manifest/service worker when available.
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The site remains fully usable if service workers are unavailable.
    });
  }
})();
