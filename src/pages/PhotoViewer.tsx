import PhotoSwipe from "photoswipe";
import "photoswipe/style.css";
import { useEffect, useEffectEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { galleryPhotos, photoSearch } from "./galleryPhotos";

function addControls(viewer: PhotoSwipe) {
  let timer: number;
  const panel = document.createElement("div");
  panel.className = "photo-info";
  panel.id = "photo-info";
  panel.hidden = true;
  panel.setAttribute("aria-live", "polite");

  function describe() {
    const { alt, width, height, details } = galleryPhotos[viewer.currIndex];
    panel.textContent = [alt, ...details, `${width} × ${height} px`].join("\n");
  }

  function wake() {
    const root = viewer.element;
    if (!root) return;
    root.classList.add("pswp--ui-visible");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (panel.hidden && !root.querySelector("button:focus-visible, button:hover")) {
        root.classList.remove("pswp--ui-visible");
      }
    }, 3200);
  }

  viewer.on("tapAction", (event) => {
    event.preventDefault();
    const root = viewer.element;
    if (root?.classList.contains("pswp--ui-visible") && panel.hidden) {
      root.classList.remove("pswp--ui-visible");
    } else {
      wake();
    }
  });
  viewer.on("uiRegister", () => {
    viewer.ui?.registerElement({
      name: "info",
      order: 8,
      isButton: true,
      title: "Photo information",
      html: '<svg class="pswp__icn" aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 15v7m0-12v2" stroke="currentColor" stroke-width="2.5"/></svg>',
      onInit(button) {
        button.setAttribute("aria-controls", panel.id);
        button.setAttribute("aria-expanded", "false");
      },
      onClick(_, button) {
        panel.hidden = !panel.hidden;
        button.setAttribute("aria-expanded", String(!panel.hidden));
        wake();
      },
    });
  });
  viewer.on("afterInit", () => {
    const root = viewer.element;
    if (!root) return;
    root.setAttribute("aria-label", "Photo viewer");
    root.append(panel);
    root.addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse") wake();
    });
    root.addEventListener("keydown", wake);
    root.addEventListener("focusin", wake);
    root.addEventListener("dblclick", (event) => {
      if (event.target instanceof HTMLImageElement) {
        viewer.currSlide?.toggleZoom({ x: event.clientX, y: event.clientY });
      }
    });
    describe();
    wake();
  });
  viewer.on("change", () => {
    describe();
    wake();
  });
  viewer.on("destroy", () => window.clearTimeout(timer));
}

export default function PhotoViewer({ index }: { index: number }) {
  const [initialIndex] = useState(index);
  const navigate = useNavigate();
  const { state } = useLocation();
  const change = useEffectEvent((next: number) => {
    if (index === next) return;
    navigate(photoSearch(galleryPhotos[next].id), { replace: true, state });
  });
  const close = useEffectEvent(() => {
    if (state?.fromGallery) navigate(-1);
    else navigate("/photography", { replace: true });
  });

  useEffect(() => {
    const viewer = new PhotoSwipe({
      index: initialIndex,
      dataSource: galleryPhotos.map(({ full, width, height, alt }) => ({
        src: full, width, height, alt,
      })),
      mainClass: "photo-viewer",
      bgOpacity: 1,
      showHideAnimationType: "none",
      imageClickAction: false,
      zoomAnimationDuration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250,
      doubleTapAction: "zoom",
      secondaryZoomLevel: (levels) => levels.fit * 2.5,
      returnFocus: false,
      loop: false,
    });
    addControls(viewer);
    let disposing = false;
    viewer.on("change", () => change(viewer.currIndex));
    viewer.on("close", () => {
      if (!disposing) close();
    });
    viewer.init();
    return () => {
      disposing = true;
      viewer.destroy();
      const link = document.getElementById("photo-" + galleryPhotos[viewer.currIndex].id);
      link?.focus({ preventScroll: true });
      link?.scrollIntoView({ block: "nearest" });
    };
  }, [initialIndex]);

  return null;
}
