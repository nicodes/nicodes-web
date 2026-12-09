export type Category = "tools" | "apps" | "games" | "sites";

export interface Project {
  name: string;
  /** Live site, when there is one to frame. */
  url?: string;
  /** Shown on the card, under the name. One line, no period. */
  tagline: string;
  blurb: string;
  category: Category;
  /** Public repository, when there is one. */
  repo?: string;
  /**
   * Stands in for the live demo when there is no site: the commands that
   * install the thing, drawn as a terminal.
   */
  terminal?: string[];
  stack: string[];
  featured?: boolean;
  /** Rotates the accent so the grid does not read as one flat colour. */
  accent: "rose" | "gold" | "coral" | "olive" | "mint-deep";
}

export const projects: Project[] = [
  {
    name: "Stavlos",
    url: "https://www.stavlos.ai",
    tagline: "A stable for your agents",
    blurb:
      "An open-source agent harness in Go. It runs a tree of AI coding agents on your machine as long-lived actors you can prompt, steer, cancel and kill — from a terminal interface, or any client that speaks its JSON-RPC protocol.",
    category: "tools",
    repo: "https://github.com/nicodes/stavlos",
    stack: ["Go", "Bubble Tea", "JSON-RPC"],
    featured: true,
    accent: "gold",
  },
  {
    name: "Ormos",
    url: "https://www.ormos.dev",
    tagline: "Your machine, from anywhere",
    blurb:
      "An agent runs on a machine you own and makes one outbound connection to a hosted relay, so a browser anywhere gets a live terminal on that machine or a local port in an iframe. It never opens a listening socket.",
    category: "tools",
    repo: "https://github.com/nicodes/ormos",
    stack: ["Go", "WebSockets", "PocketBase", "Expo"],
    featured: true,
    accent: "rose",
  },
  {
    name: "Komizo",
    url: "https://www.komizo.dev",
    tagline: "Merge, and it's live",
    blurb:
      "Deploys to your own server from GitHub Actions. A terminal interface sets the box up over SSH and gives each app its own deploy account, its own two privileged commands, and a share of one proxy.",
    category: "tools",
    repo: "https://github.com/nicodes/komizo",
    stack: ["Go", "Bubble Tea", "SSH", "Docker"],
    featured: true,
    accent: "gold",
  },
  {
    name: "ghenv",
    url: "https://www.ghenv.dev",
    tagline: "Dev secrets, delivered locally",
    blurb:
      "Runs local development commands with explicitly approved GitHub Preview credentials. A companion Action encrypts the selected values for a temporary key held by the CLI, which decrypts them in memory and injects them into the child process — no local .env file.",
    category: "tools",
    repo: "https://github.com/nicodes/ghenv",
    stack: ["Go", "GitHub Actions", "AES-GCM", "RSA"],
    featured: true,
    accent: "olive",
  },
  {
    name: "Reindr",
    url: "https://reindr.dev",
    tagline: "Interfaces for OpenCode sessions",
    blurb:
      "Gives every OpenCode session an editable HTML canvas in a companion browser panel. The agent writes a normal file; Reindr handles live reload, sandboxing, session routing and interactions back to the agent.",
    category: "tools",
    repo: "https://github.com/nicodes/reindr-opencode",
    stack: ["TypeScript", "OpenCode", "Chromium"],
    featured: true,
    accent: "mint-deep",
  },
  {
    name: "Spritesmith",
    url: "https://spritesmith.ai",
    tagline: "Animated sprites, from a prompt",
    blurb:
      "Describe a sprite and its animations, bring a reference, and refine the result through chat. An agent draws, renders and inspects each revision; export editable SVG frames, transparent PNG sheets and timing manifests for your game.",
    category: "apps",
    stack: ["Go", "Gin", "Expo", "SVG"],
    featured: true,
    accent: "coral",
  },
  {
    name: "Petalboard",
    url: "https://www.petalboard.ai",
    tagline: "A pedalboard on your phone",
    blurb:
      "Guitar in, effects chain, amp, headphones out — a stack of stomp pedals with real knobs and footswitches, running on a Web Audio engine that monitors your playing live. A workshop builds custom pedals: serial and parallel lanes, four LFOs, and the enclosure to put them in.",
    category: "apps",
    stack: ["Expo", "React Native", "Web Audio", "NativeWind"],
    featured: true,
    accent: "olive",
  },
  {
    name: "Tone Split",
    url: "https://www.tonesplit.com",
    tagline: "A stereo synthesizer",
    blurb:
      "Stack oscillators, give each a waveform, a level and a place between hard left and hard right, then watch both channels on a scope. 93 chord voicings to start from, and no backend at all.",
    category: "apps",
    stack: ["Expo", "React Native", "Web Audio"],
    featured: true,
    accent: "mint-deep",
  },
  {
    name: "Avior Studio",
    url: "https://www.avior.studio",
    tagline: "My game studio",
    blurb:
      "The index to everything under the studio: developer tools on one side, games on the other. Every product is either linkable or explicitly marked as not.",
    category: "games",
    repo: "https://github.com/aviorstudio/aviorstudio-web",
    stack: ["Astro", "TypeScript"],
    accent: "olive",
  },
  {
    name: "termcade",
    url: "https://www.termca.de",
    tagline: "An arcade in your terminal",
    blurb:
      "Classic games drawn at sub-cell resolution with block pixels. No game is compiled in — each is a sandboxed WebAssembly package, so the starter pack and anything you write install the same way.",
    category: "games",
    repo: "https://github.com/aviorstudio/termcade",
    stack: ["Go", "Bubble Tea", "WebAssembly"],
    accent: "rose",
  },
  {
    name: "GDAM",
    url: "https://www.gdam.dev",
    tagline: "The Godot Addon Manager",
    blurb:
      "Install, link, remove and publish Godot addons from a small CLI backed by a public registry. Addons come from GitHub release assets; a local one can be linked in place while you build it.",
    category: "tools",
    repo: "https://github.com/aviorstudio/gdam",
    stack: ["Go", "Astro", "PocketBase"],
    accent: "gold",
  },
  {
    name: "gdlint",
    url: "https://www.gdlint.dev",
    tagline: "GDScript hygiene, nothing more",
    blurb:
      "Finds what quietly accumulates in a Godot project — unused signals, stray debug prints, orphaned UID files, missing return types — and deliberately stays out of your architecture.",
    category: "tools",
    repo: "https://github.com/aviorstudio/gdlint",
    stack: ["Go", "GDScript"],
    accent: "coral",
  },
  {
    name: "Emden",
    url: "https://nicodes.github.io/emden/",
    tagline: "An entity component system in Goose",
    blurb:
      "Store typed components, query the entities that have them, and decide when systems run. The same simulation runs in a terminal, on a server and in Godot.",
    category: "tools",
    repo: "https://github.com/nicodes/emden",
    stack: ["Goose"],
    accent: "olive",
  },
  {
    name: "Loon",
    url: "https://nicodes.github.io/loon/",
    tagline: "A terminal UI library in Goose",
    blurb:
      "Lay out panels, draw styled text, widgets and pixels, read keys and the mouse, and test every frame without a terminal. The same code runs on Linux, macOS and Windows.",
    category: "tools",
    repo: "https://github.com/nicodes/loon",
    stack: ["Goose"],
    accent: "gold",
  },
  {
    name: "Gabble",
    url: "https://nicodes.github.io/gabble/",
    tagline: "An audio library in Goose",
    blurb:
      "Decode WAV, FLAC, MP3, Ogg and M4A, play sounds through Goose's bundled mixer, and synthesize effects from tones and ADSR envelopes. Rendering is deterministic and needs no audio device.",
    category: "tools",
    repo: "https://github.com/nicodes/gabble",
    stack: ["Goose"],
    accent: "rose",
  },
  {
    name: "CT Calc",
    url: "https://www.ctcalc.com",
    tagline: "Contact time, calculated",
    blurb:
      "Works out contact time inactivation of Giardia and viruses across several disinfectants — the numbers a water operator needs to show EPA compliance.",
    category: "sites",
    repo: "https://github.com/nicodes/ctcalc",
    stack: ["Astro", "HTMX", "Python"],
    accent: "mint-deep",
  },
];

export const featured = projects.filter((p) => p.featured);
