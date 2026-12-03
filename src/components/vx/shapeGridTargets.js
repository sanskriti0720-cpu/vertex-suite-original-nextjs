// Square-grid layers for the site. Each entry mounts a ShapeGrid canvas inside every
// element matching `selector`. Light backgrounds use blue lines, the dark footer white lines.
// `opacity` sets the overall line strength for that background.

export const footerGridTarget = {
  selector: ".vs-footer-area",
  props: {
    shape: "square",
    direction: "none",
    speed: 0,
    cellSize: 52,
    lineColor: "rgba(255, 255, 255, 0.12)",
    hoverColor: "#ffffff",
    fillOpacity: 0,
    opacity: 1,
    fade: 0,
    intro: false,
    clickCascade: false,
  },
};

export const tintGridTarget = {
  selector: ".vx-section--tint",
  props: {
    shape: "square",
    direction: "none",
    speed: 0,
    cellSize: 48,
    lineColor: "rgba(11, 95, 198, 0.25)",
    hoverColor: "#0b5fc6",
    fillOpacity: 0,
    opacity: 0.8,
    fade: 0.6,
    intro: false,
    clickCascade: false,
  },
};
