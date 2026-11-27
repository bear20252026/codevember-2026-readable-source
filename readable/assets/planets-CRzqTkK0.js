/*
 * Codevember 2026 · original build, readable study copy
 * Original production module: planets-CRzqTkK0.js
 * Original SHA-256: 94706940cd21baaf018ca1652806eadb3bef852e2124791c7b2597100a886bcd
 * No reconstruction: this file is derived from the published build.
 * Formatting/structure only; original bytes remain in originals/planets-CRzqTkK0.js.
 */
const e = {
  name: "Solace",
  radius: 4.2,
  epithet: "A quiet yellow star",
};
const a = [
  {
    id: "ember",
    type: "world",
    name: "Ember",
    epithet: "Still molten",
    about:
      "So near its star the low ground never set: seas of glowing rock, a black crust cracking over them, a thin smoky air.",
    swatch: "#ff7a3a",
    orbit: {
      distance: 12.5,
      period: 34,
      phase: 0.15,
      incline: 0.03,
    },
    dayHours: 61,
    look: {
      radius: 0.85,
      surface: {
        kind: "lava",
        seed: 4242,
        faceSize: 144,
        meshSize: 192,
        hydrologySize: 48,
        landFraction: 0.62,
        relief: 0.07,
        mountainHeight: 1900,
      },
      sea: "lava",
      air: {
        colour: [1, 0.5, 0.25],
        height: 0.05,
        strength: 0.45,
      },
      spin: 0.03,
      tilt: 0.05,
      forming: "#ff9a5a",
    },
  },
  {
    id: "saffra",
    type: "world",
    name: "Saffra",
    epithet: "Red dust, dry seas",
    about:
      "Its seas dried long ago to pale salt flats in the basins. Rust-red uplands, dark old rock on the heights, frost at the poles.",
    swatch: "#d0804a",
    orbit: {
      distance: 18,
      period: 55,
      phase: 0.62,
      incline: -0.02,
    },
    dayHours: 25,
    look: {
      radius: 1.05,
      surface: {
        kind: "desert",
        seed: 77,
        faceSize: 160,
        meshSize: 208,
        hydrologySize: 48,
        landFraction: 0.86,
        relief: 0.085,
        mountainHeight: 2200,
      },
      air: {
        colour: [0.9, 0.55, 0.4],
        height: 0.07,
        strength: 0.55,
      },
      spin: 0.06,
      tilt: 0.44,
      forming: "#ffb07a",
    },
  },
  {
    id: "verdance",
    type: "world",
    name: "Verdance",
    epithet: "The big planet, small",
    about:
      "Seed 1337, the same seed the big planet grows from, on a grid a quarter as fine: the same continents, rivers and ranges in miniature, and its woods as trees you can come down among.",
    swatch: "#5aa06a",
    orbit: {
      distance: 25,
      period: 80,
      phase: 0.35,
      incline: 0,
    },
    dayHours: 24,
    look: {
      radius: 1.4,
      surface: {
        kind: "temperate",
        seed: 1337,
        faceSize: 192,
        hydrologySize: 64,
        meshSize: 256,
        trees: 1.1,
        landFraction: 0.72,
        relief: 0.05,
      },
      sea: "water",
      air: {
        colour: [0.16, 0.4, 1],
        height: 0.06,
        strength: 1,
      },
      clouds: {
        cover: 0.5,
        seed: 11,
        drift: 0.012,
      },
      spin: 0.05,
      tilt: 0.41,
      forming: "#9fd4ff",
    },
    moon: {
      name: "Pale",
      distance: 3.6,
      period: 18,
      look: {
        radius: 0.32,
        surface: {
          kind: "barren",
          seed: 31,
          faceSize: 96,
          meshSize: 128,
          hydrologySize: 36,
          landFraction: 0.8,
          relief: 0.06,
          erosionPasses: 4,
        },
        spin: 0.35,
        forming: "#cccccc",
      },
    },
  },
  {
    id: "thalassa",
    type: "world",
    name: "Thalassa",
    epithet: "Islands in a warm sea",
    about:
      "Nearly all ocean: green island arcs and reefs in turquoise shallows, under a deep wet air and a lot of cloud.",
    swatch: "#3fb3c0",
    orbit: {
      distance: 33,
      period: 112,
      phase: 0.85,
      incline: 0.04,
    },
    dayHours: 19,
    look: {
      radius: 1.2,
      surface: {
        kind: "tropical",
        seed: 2024,
        faceSize: 160,
        meshSize: 208,
        hydrologySize: 48,
        landFraction: 0.28,
        relief: 0.06,
        mountainHeight: 1800,
      },
      sea: "water",
      seaColour: "#08406a",
      air: {
        colour: [0.2, 0.55, 1],
        height: 0.075,
        strength: 1.15,
      },
      clouds: {
        cover: 0.62,
        seed: 5,
        drift: 0.018,
      },
      spin: 0.08,
      tilt: 0.2,
      forming: "#7fe0e0",
    },
  },
  {
    id: "rime",
    type: "world",
    name: "Rime",
    epithet: "Ice to the equator",
    about:
      "Far out and cold: its sea froze over into floes, its land lies under snow, and only the steepest rock shows through.",
    swatch: "#bcd6f0",
    orbit: {
      distance: 41,
      period: 150,
      phase: 0.05,
      incline: -0.05,
    },
    dayHours: 33,
    look: {
      radius: 0.95,
      surface: {
        kind: "ice",
        seed: 909,
        faceSize: 144,
        meshSize: 192,
        hydrologySize: 48,
        landFraction: 0.55,
        relief: 0.07,
      },
      sea: "ice",
      air: {
        colour: [0.5, 0.7, 1],
        height: 0.05,
        strength: 0.6,
      },
      clouds: {
        cover: 0.25,
        seed: 8,
        drift: 0.006,
        tint: "#eef4ff",
      },
      spin: 0.04,
      tilt: 0.7,
      forming: "#d8ecff",
    },
  },
  {
    id: "aurel",
    type: "giant",
    name: "Aurel",
    epithet: "A banded giant",
    about:
      "Not made by the generator: a ball of gas, banded by its winds, with one long-lived storm, and rings of ice that its shadow falls across.",
    swatch: "#d8b47a",
    orbit: {
      distance: 56,
      period: 240,
      phase: 0.5,
      incline: 0.02,
    },
    dayHours: 10,
    giant: {
      radius: 3.4,
      look: {
        bands: ["#e8d3a8", "#b98a5a", "#f2e6cc", "#9a6a44", "#d9b98a"],
        storm: "#c0603a",
        seed: 3.7,
      },
      rings: {
        inner: 1.35,
        outer: 2.3,
        tint: "#dccbab",
        tilt: 0,
      },
      air: {
        colour: [0.8, 0.7, 0.5],
        height: 0.03,
        strength: 0.4,
      },
      spin: 0.14,
      tilt: 0.38,
    },
  },
];
export { a as P, e as S };
