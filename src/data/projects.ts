/**
 * Every public project across github.com/nicodes and github.com/aviorstudio.
 *
 * A project can span several repositories (a CLI, its Actions, its site);
 * it is listed once, linked to the repository a visitor would want first.
 * Private products appear only once they are announced publicly, and then
 * only with what the announcement says.
 */

export type Group = "apps" | "games" | "tools" | "packages";

export const groups: { id: Group; title: string; intro: string }[] = [
  {
    id: "apps",
    title: "Apps",
    intro: "Things you open in a browser or on a phone.",
  },
  {
    id: "games",
    title: "Games",
    intro: "From Avior Studio, my game studio.",
  },
  {
    id: "tools",
    title: "Tools",
    intro:
      "Things you install and run — a CLI, a terminal or browser interface, or a plugin: agent harnesses, deploys, credentials and Godot tooling.",
  },
  {
    id: "packages",
    title: "Packages",
    intro:
      "Libraries you import into your own code: a Goose ecosystem written entirely in Goose, and a shelf of Godot add-ons.",
  },
];

export type Status = "Live" | "Alpha" | "Early" | "In development" | "Coming soon";

export interface Project {
  name: string;
  /** Live site, when there is one to frame or link. */
  url?: string;
  /** Shown under the name. One line, no period. */
  tagline: string;
  blurb: string;
  group: Group;
  /** Public repository, when there is one. */
  repo?: string;
  /**
   * Stands in for the live demo when there is no site: the commands that
   * install the thing, drawn as a terminal.
   */
  terminal?: string[];
  stack: string[];
  status?: Status;
  /**
   * Frame the live site in the card. On by default for github.io URLs; set it
   * for GitHub Pages sites served from a custom domain.
   */
  preview?: boolean;
  /** Featured projects get a full row with a live demo; the rest are cards. */
  featured?: boolean;
  /** Rotates the accent so the grid does not read as one flat colour. */
  accent: "rose" | "gold" | "coral" | "olive" | "mint-deep";
}

export const projects: Project[] = [
  // --- Tools: developer tools ---------------------------------------------
  {
    name: "Stavlos",
    url: "https://www.stavlos.ai",
    tagline: "A stable for your agents",
    blurb:
      "An open-source agent harness in Rust. It runs a tree of AI coding agents on your machine that you can prompt, steer, cancel and kill — from a Ratatui terminal interface or from the browser through its Axum API.",
    group: "tools",
    repo: "https://github.com/nicodes/stavlos",
    stack: ["Rust", "Ratatui", "Axum", "SolidJS"],
    featured: true,
    accent: "gold",
  },
  {
    name: "Ormos",
    url: "https://www.ormos.dev",
    tagline: "Your terminal, in a browser tab",
    blurb:
      "One executable serves interactive terminals on your machine and previews of the apps running on its local ports, side by side in a SolidJS interface. No account and no hosted backend.",
    group: "tools",
    repo: "https://github.com/nicodes/ormos",
    stack: ["Rust", "SolidJS"],
    featured: true,
    accent: "rose",
  },
  {
    name: "Komizo",
    url: "https://www.komizo.dev",
    tagline: "Merge, and it's live",
    blurb:
      "Installs immutable application releases on your own Alpine Linux server. Apps declare their services, jobs, static assets, routes and volumes; rootful Podman runs them on private networks, and a host Caddy serves the HTTPS in front.",
    group: "tools",
    repo: "https://github.com/nicodes/komizo",
    stack: ["Rust", "Podman", "Caddy", "Alpine Linux"],
    featured: true,
    accent: "gold",
  },
  {
    name: "ghenv",
    url: "https://www.ghenv.dev",
    tagline: "Dev secrets, delivered locally",
    blurb:
      "Runs a local command with an explicitly approved set of the credentials your repository keeps in GitHub. A companion Action encrypts them for a key only the CLI holds, which injects them straight into the child process — no .env file, no vault service.",
    group: "tools",
    repo: "https://github.com/nicodes/ghenv",
    stack: ["Rust", "GitHub Actions"],
    featured: true,
    accent: "olive",
  },
  {
    name: "Reindr",
    url: "https://www.reindr.dev",
    tagline: "Interfaces for agent sessions",
    blurb:
      "Gives an agent session editable HTML canvases in a companion browser panel. The agent writes ordinary files; Reindr handles discovery, live reload, sandboxing, session routing and interactions back to the agent. Ships for OpenCode and as a Claude Code plugin.",
    group: "tools",
    repo: "https://github.com/nicodes/reindr",
    stack: ["TypeScript", "OpenCode", "Claude Code"],
    featured: true,
    accent: "mint-deep",
  },
  {
    name: "Akros",
    tagline: "One build contract for every repository",
    blurb:
      "A Rust CLI that scaffolds and checks a repository's build, test and release configuration, so seventy-odd repositories across Rust, Godot and web stacks set up, build and test with the same three commands.",
    group: "tools",
    repo: "https://github.com/nicodes/akros",
    terminal: ["mise use --global github:nicodes/akros", "akros check"],
    stack: ["Rust", "Mise", "GitHub Actions"],
    status: "Early",
    accent: "coral",
  },

  // --- Packages: Goose libraries ------------------------------------------
  {
    name: "Aukio",
    url: "https://nicodes.github.io/aukio/",
    tagline: "An async runtime for Goose",
    blurb:
      "Tasks are Goose coroutines that wait with ordinary calls. Timers, terminal input, resizes, signals and TCP sit on epoll, kqueue or Windows timers, and a simulation backend with a virtual clock makes every test deterministic.",
    group: "packages",
    repo: "https://github.com/nicodes/aukio",
    stack: ["Goose"],
    status: "Early",
    accent: "mint-deep",
  },
  {
    name: "Puffin",
    url: "https://nicodes.github.io/puffin/",
    tagline: "An HTTP server framework for Goose",
    blurb:
      "Handlers are coroutines whose input struct says what they read from the request. Routing, typed extractors, JSON for any struct, a strict anti-smuggling parser, timeouts and graceful shutdown, all on Aukio.",
    group: "packages",
    repo: "https://github.com/nicodes/puffin",
    stack: ["Goose", "Aukio"],
    status: "Early",
    accent: "coral",
  },
  {
    name: "aukio-postgres",
    url: "https://nicodes.github.io/aukio-postgres/",
    tagline: "A PostgreSQL client for Goose",
    blurb:
      "Speaks the Postgres v3 protocol with SCRAM logins, typed parameters, batched results and transactions, from a connection that is a small slot plus buffers — benchmarked against tokio-postgres.",
    group: "packages",
    repo: "https://github.com/nicodes/aukio-postgres",
    stack: ["Goose", "Aukio", "PostgreSQL"],
    status: "Early",
    accent: "gold",
  },
  {
    name: "goose-tls",
    url: "https://nicodes.github.io/goose-tls/",
    tagline: "TLS 1.3, in pure Goose",
    blurb:
      "No C and no operating-system cryptography. Shaped like rustls: a protocol core that never touches the network, with the cryptography behind a narrow provider interface. aukio-goose-tls adapts it to Aukio streams, the way tokio-rustls does.",
    group: "packages",
    repo: "https://github.com/nicodes/goose-tls",
    stack: ["Goose", "TLS 1.3"],
    status: "Early",
    accent: "rose",
  },
  {
    name: "goose-clerk",
    url: "https://nicodes.github.io/goose-clerk/",
    tagline: "Clerk sign-in for Goose",
    blurb:
      "Email-code sign-up and sign-in against Clerk's Frontend API, plus a verifier for its session tokens. Sans-IO like goose-tls, which it uses for RSA and SHA-256.",
    group: "packages",
    repo: "https://github.com/nicodes/goose-clerk",
    stack: ["Goose", "Clerk"],
    status: "Early",
    accent: "olive",
  },
  {
    name: "Emden",
    url: "https://nicodes.github.io/emden/",
    tagline: "An entity component system in Goose",
    blurb:
      "Store typed components, query the entities that have them, and decide when systems run. The same simulation runs in a terminal, on a server and in Godot.",
    group: "packages",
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
    group: "packages",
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
    group: "packages",
    repo: "https://github.com/nicodes/gabble",
    stack: ["Goose"],
    accent: "rose",
  },
  {
    name: "godot-goose",
    url: "https://aviorstudio.github.io/godot-goose/",
    tagline: "Godot 4 bindings for Goose",
    blurb:
      "Define classes, properties, signals and game behaviour in Goose and load them into Godot as a GDExtension. The API, type conversions and binding generator are Goose; a thin adapter talks to the engine.",
    group: "packages",
    repo: "https://github.com/aviorstudio/godot-goose",
    stack: ["Goose", "Godot", "GDExtension"],
    status: "Early",
    accent: "mint-deep",
  },

  // --- Tools: Godot tooling ------------------------------------------------
  {
    name: "GDAM",
    url: "https://www.gdam.dev",
    preview: true,
    tagline: "The Godot Addon Manager",
    blurb:
      "Install, link, remove and publish Godot addons from a small CLI backed by a public registry. Addons come from GitHub release assets; a local one can be linked in place while you build it.",
    group: "tools",
    repo: "https://github.com/aviorstudio/gdam",
    stack: ["Rust", "GitHub Actions"],
    accent: "gold",
  },
  {
    name: "gdlint",
    url: "https://www.gdlint.dev",
    preview: true,
    tagline: "GDScript hygiene, nothing more",
    blurb:
      "Finds what quietly accumulates in a Godot project — unused signals, stray debug prints, orphaned UID files, missing return types — and deliberately stays out of your architecture.",
    group: "tools",
    repo: "https://github.com/aviorstudio/gdlint",
    stack: ["Rust", "GDScript"],
    accent: "coral",
  },
  {
    name: "Godot add-ons",
    tagline: "Fifteen small add-ons for Godot 4",
    blurb:
      "Audio, gestures, responsive layout, routing, serialization, object pools, sessions, env loading, HTTP and WebSocket helpers, Redis, Clerk and PocketBase sign-in, telemetry, live metrics with a terminal dashboard, and Playwright testing for web exports — each installable with GDAM.",
    group: "packages",
    repo: "https://github.com/orgs/aviorstudio/repositories?q=gd-",
    stack: ["GDScript", "Rust", "JavaScript"],
    accent: "olive",
  },

  // --- Apps -----------------------------------------------------------------
  {
    name: "Spritesmith",
    url: "https://www.spritesmith.ai",
    tagline: "Animated sprites, from a prompt",
    blurb:
      "Describe a sprite and its animations, bring a reference, and refine the result through chat. An agent draws, renders and inspects each revision; export editable SVG frames, transparent PNG sheets and timing manifests for your game, from the app or the CLI.",
    group: "apps",
    repo: "https://github.com/aviorstudio/spritesmith",
    stack: ["Rust", "TypeScript", "Expo", "SVG"],
    featured: true,
    accent: "coral",
  },
  {
    name: "Petalboard",
    url: "https://nicodes.github.io/petalboard-web/",
    tagline: "A pedalboard on your phone",
    blurb:
      "Guitar in, effects chain, amp, headphones out — a stack of stomp pedals with real knobs and footswitches, running on a Web Audio engine that monitors your playing live. A workshop builds custom pedals: serial and parallel lanes, four LFOs, and the enclosure to put them in.",
    group: "apps",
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
    group: "apps",
    stack: ["Expo", "React Native", "Web Audio"],
    featured: true,
    accent: "mint-deep",
  },
  {
    name: "CT Calc",
    url: "https://www.ctcalc.com",
    preview: true,
    tagline: "Contact time, calculated",
    blurb:
      "Looks up drinking-water disinfection CT values from the published EPA tables — the numbers a water operator needs to show compliance — in a web calculator, over a public API, or from a command-line client.",
    group: "apps",
    repo: "https://github.com/nicodes/ctcalc",
    stack: ["TypeScript", "Expo", "Rust"],
    accent: "mint-deep",
  },

  // --- Games ----------------------------------------------------------------
  {
    name: "termcade",
    url: "https://www.termca.de",
    tagline: "An arcade in your terminal",
    blurb:
      "Play Asteroid, Tetris and Brickough with block characters for pixels, chase a high score, then use the bundled toolkit to build and publish a game of your own. Built in Goose on Loon, Emden and Aukio; marketplace games are sandboxed WebAssembly.",
    group: "games",
    repo: "https://github.com/aviorstudio/termcade",
    stack: ["Goose", "Loon", "Emden", "WebAssembly"],
    status: "Alpha",
    featured: true,
    accent: "rose",
  },
  {
    name: "Castle Drop",
    url: "https://www.avior.studio/games",
    tagline: "Towers, spells and thrown goblins",
    blurb:
      "Build a deck of towers and spells to hold your castle against waves of goblins. Pick up goblins and throw them into each other, then carry the cards you earn into the next fight.",
    group: "games",
    stack: ["Deckbuilder", "Tower defense"],
    status: "Coming soon",
    accent: "gold",
  },
  {
    name: "Fianchetto",
    url: "https://www.avior.studio/games",
    tagline: "Chess, summoned from a hand of cards",
    blurb:
      "Start a match with just a king and a hand of cards. Spend mana to summon your pieces or cast spells, then try to take the opposing king. Play a three-fight run or build your own deck for a match.",
    group: "games",
    stack: ["Chess", "Deckbuilder"],
    status: "Coming soon",
    accent: "rose",
  },
  {
    name: "Sanctum Crusade",
    url: "https://www.avior.studio/games",
    tagline: "Into the crypts beneath the Sanctum",
    blurb:
      "Choose a champion and descend into the crypts. Fight the restless dead room by room and find a shrine to bring back your spoils in this mobile action RPG.",
    group: "games",
    stack: ["Mobile", "Action RPG"],
    status: "In development",
    accent: "mint-deep",
  },
  {
    name: "Fields of Revik",
    url: "https://www.avior.studio/games",
    tagline: "Turn-based battles on a hex board",
    blurb:
      "Build a deck of units and spells, then lead your forces into battle on a hex board. Decide where to deploy your units and when to play each card.",
    group: "games",
    stack: ["Tactics", "Deckbuilder"],
    status: "In development",
    accent: "olive",
  },
];

export const featured = projects.filter((p) => p.featured);
