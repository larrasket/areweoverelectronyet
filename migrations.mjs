export default [
  {
    id: "yesplaymusic", name: "YesPlayMusic", platforms: "macOS, Windows, Linux",
    status: "left", replacement: "native", stack: "Go + MyGo",
    history: [
      ["2026-12-19", "Less than a month after the Flutter release, YesPlayMusic 3.2 shipped a new desktop interface written in Go with MyGo’s native UI toolkit.",
        ["Version 3.2", "https://github.com/qier222/YesPlayMusic/releases/tag/v3.2.0"],
        ["Desktop implementation", "https://github.com/qier222/YesPlayMusic/blob/v3.2.0/mygo/README.md"]],
      ["2026-11-23", "The music player replaced its Electron interface with Flutter in version 3.",
        ["Version 3", "https://github.com/qier222/YesPlayMusic/releases/tag/v3.0.0"],
        ["Project history", "https://github.com/qier222/YesPlayMusic"]]
    ]
  },
  {
    id: "opstudio", name: "OP Studio", aliases: ["OpenPencil"], platforms: "macOS, Windows, Linux",
    status: "left", replacement: "native", stack: "Rust + wgpu",
    history: [
      ["2026-12-20", "OpenPencil changed its name to OP Studio. The design editor uses Jian, a Rust UI toolkit that draws with wgpu.",
        ["Version 0.10", "https://github.com/ZSeven-W/op-studio/releases/tag/v0.10.0"],
        ["Renderer", "https://github.com/ZSeven-W/op-studio/blob/main/README.md"]],
      ["2026-08-10", "The team retired the Electron editor after 0.7.5. By 0.8.3 the Apple silicon download had dropped from 121 MB to 52 MB.",
        ["Electron build", "https://github.com/ZSeven-W/op-studio/releases/tag/v0.7.5"],
        ["Native build", "https://github.com/ZSeven-W/op-studio/releases/tag/v0.8.3"]]
    ]
  },
  {
    id: "extraterm", name: "Extraterm", platforms: "Windows, Linux",
    status: "left", replacement: "native", stack: "Qt + NodeGui",
    history: [
      ["2026-05-10", "Extraterm 0.82 ships the Qt version of the terminal on Windows and Linux.",
        ["Release downloads", "https://github.com/sedwards2009/extraterm/releases/tag/v0.82.0"]],
      ["2022-04-26", "The first preview of the rewrite kept Node.js and replaced Electron with Qt through NodeGui.",
        ["Developer announcement", "https://extraterm.org/news/2022/04/26/extraterm-v0.60.0-released.html"]]
    ]
  },
  {
    id: "ratssearch", name: "Rats Search", aliases: ["Rats on The Boat"], platforms: "macOS, Windows, Linux",
    status: "left", replacement: "native", stack: "C++ + Qt",
    history: [
      ["2026-11-29", "Rats Search 2.3.7 shipped the Qt client for Mac, Windows and Linux.",
        ["Downloads", "https://github.com/librats/rats-search/releases/tag/v2.3.7"],
        ["Project", "https://github.com/librats/rats-search/blob/master/README.md"]],
      ["2026-01-21", "The first alpha of version 2 replaced the BitTorrent search tool’s Electron interface with C++ and Qt.",
        ["Version 2 alpha", "https://github.com/librats/rats-search/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "ntfstool", name: "NTFSTool", platforms: "macOS",
    status: "left", replacement: "native", stack: "SwiftUI + AppKit",
    history: [
      ["2026-10-21", "The open source edition of NTFSTool 5 arrived on the Mac App Store. SwiftUI and AppKit replaced the Electron interface. The filesystem driver now uses Apple’s FSKit.",
        ["App Store history", "https://apps.apple.com/us/app/ntfstool-ntfs-read-write/id1510209857?mt=12"],
        ["Project and archived builds", "https://github.com/ntfstool/ntfstool/blob/master/README.md"]]
    ]
  },
  {
    id: "ohmygame", name: "OhMyGame", platforms: "macOS, Windows",
    status: "left", replacement: "webview", stack: "Tauri",
    history: [
      ["2026-12-17", "OhMyGame moved the desktop editor from Electron to Tauri 2. The last update to the old client installs the replacement and brings existing projects across.",
        ["Developer on X", "https://x.com/dihuang111/status/2134856256544514432"],
        ["Tauri build", "https://github.com/WhiteTowerAI/ohmygame/blob/v0.0.0-beta.6/apps/desktop/tauri.conf.json"],
        ["Upgrade notes", "https://github.com/WhiteTowerAI/ohmygame/releases/tag/v0.0.0-beta.6"],
        ["Desktop downloads", "https://github.com/WhiteTowerAI/ohmygame/releases/tag/v0.0.0-beta.6.2"]]
    ]
  },
  {
    id: "imgo", name: "IMGo", aliases: ["Imagine"], platforms: "macOS, Windows, Linux",
    status: "left", replacement: "webview", stack: "Tauri",
    history: [
      ["2026-09-29", "Imagine became IMGo in version 1.0. The image compressor switched from Electron to Tauri. Its Apple silicon disk image shrank from 88.4 MB to 11.4 MB.",
        ["Project history", "https://github.com/meowtec/imgo/blob/main/README.md"],
        ["Imagine", "https://github.com/meowtec/imgo/releases/tag/v0.7.5"],
        ["IMGo", "https://github.com/meowtec/imgo/releases/tag/v1.0.0"]]
    ]
  },
  {
    id: "phiewer",
    replacement: "native",
    name: "Phiewer",
    platforms: "macOS",
    status: "left",
    stack: "AppKit + SwiftUI",
    note: "A photo viewer went from 890 MB to 14 MB.",
    history: [
      ["2026-01", "Phiewer spent eight years on Electron. Its developer says the Swift rewrite cut the app from 890 MB to 14 MB. The thumbnail grid needed a second pass. AppKit now handles the grid and SwiftUI draws each tile.",
        ["Developer’s account","https://phiewer.com/blog/electron-to-native-swift-mac-app"]]
    ]
  },
  {
    id: "resurf",
    replacement: "native",
    name: "Resurf",
    platforms: "macOS",
    status: "left",
    stack: "Swift",
    note: "The old updater couldn’t make the jump.",
    history: [
      ["2026-08-08", "Resurf 1 used Electron. Its developer rebuilt the bookmark manager in Swift for Mac, iPhone and iPad. Mac users had to download version 2 separately because it had its own updater.",
        ["Resurf 2","https://resurf.so/blog/resurf-2"]]
    ]
  },
  {
    id: "lemonade",
    replacement: "webview",
    name: "AMD Lemonade",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Same React interface, smaller installers.",
    history: [
      ["2026-04-28", "AMD switched Lemonade from Electron to Tauri in 10.3. Its local AI app kept the React interface.",
        ["AMD","https://www.amd.com/en/developer/resources/technical-articles/2026/lemonade-for-local-ai.html"],
        ["Desktop migration","https://github.com/lemonade-sdk/lemonade/issues/1750"],
        ["Version 10.3.0","https://github.com/lemonade-sdk/lemonade/releases/tag/v10.3.0"]],
      ["2026-04-15", "In the team’s test builds, the full Windows installer fell from 112.6 MB to 8.1 MB. The Linux AppImage still had to carry WebKitGTK, so it went from 106.1 MB to 77.2 MB.",
        ["Build comparison","https://github.com/lemonade-sdk/lemonade/pull/1611"]]
    ]
  },
  {
    id: "ccswitch",
    replacement: "webview",
    name: "CC Switch",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "The Mac archive lost 93 MB in a week.",
    history: [
      ["2025-08-29", "CC Switch moved its provider settings tool to Tauri 2. Compare the Mac zip files. Version 2.0.3 was 100.3 MB and 3.0.1 was 7.1 MB.",
        ["Version 2.0.3","https://github.com/farion1231/cc-switch/releases/tag/v2.0.3"],
        ["Version 3.0.1","https://github.com/farion1231/cc-switch/releases/tag/v3.0.1"]]
    ]
  },
  {
    id: "gglife",
    replacement: "native",
    name: "GG Life",
    platforms: "Windows",
    status: "left",
    stack: "Unity + C#",
    note: "Five days on Electron. Then everyone had to start a new game.",
    history: [
      ["2026-09-02", "GG Life launched on Steam in Early Access on August 28. Five days later the developer shipped a Unity rewrite. Players couldn’t load their saves from the Electron build.",
        ["Developer’s plan","https://store.steampowered.com/news/app/4888680/view/698774255287926883"],
        ["Early Access launch","https://store.steampowered.com/news/app/4888680/view/698774255287927182"],
        ["Unity release","https://store.steampowered.com/news/app/4888680/view/698774889153167416"]]
    ]
  },
  {
    id: "lolka",
    replacement: "native",
    name: "Lolka",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "C++ + Qt 6",
    aliases: ["Лолка"],
    note: "Lolka X is the desktop download.",
    history: [
      ["2026-11-18", "Lolka now directs Mac, Windows and Linux users to Lolka X. The voice chat app shipped its C++ rewrite as an open beta. Version 2 replaced Electron with Qt 6.",
        ["Download guide","https://lolka.app/help/getting-started/download-apps"],
        ["Linux package change","https://github.com/smykoff/lolka.nix/commit/6acaa0c3f7261b5e559b3f10352a326a18556afc"],
        ["Beta launch","https://kod.ru/lolka-x-klient-cpp"]]
    ]
  },
  {
    id: "opennow",
    replacement: "native",
    name: "OpenNOW",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Qt Quick + Rust",
    aliases: ["GeForce NOW","NVIDIA"],
    note: "An unofficial GeForce NOW client with a gamepad layout.",
    history: [
      ["2026-09-11", "OpenNOW 1.0 dropped Electron. Qt Quick draws the game library and Rust handles streaming. You can switch between a desktop layout and one you can navigate with a controller.",
        ["Version 1.0.0","https://github.com/OpenCloudGaming/OpenNOW/releases/tag/v1.0.0"],
        ["Client guide","https://opennow.zortos.me/docs/guides/getting-started/"]]
    ]
  },
  {
    id: "wandenhancer",
    replacement: "native",
    name: "WandEnhancer",
    platforms: "Windows",
    status: "left",
    stack: "WPF",
    aliases: ["WeMod"],
    note: "The WeMod helper switched to WPF.",
    history: [
      ["2025-03-24", "The first release wrapped a script in Electron. Version 1.0.0.0 switched to WPF. The developer says that cut the size of the Windows executable by over 98%.",
        ["Changelog","https://github.com/k1tbyte/Wand-Enhancer/blob/master/CHANGELOG.md#1000---2025-03-24"]]
    ]
  },
  {
    id: "codenomad",
    replacement: "native",
    name: "CodeNomad",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Rust + Rune",
    note: "The desktop client moved from Electron and Tauri to Rust and Rune.",
    history: [
      ["2026-12-26", "CodeNomad 2.1 (current release 2.1.2) removed the JavaScript plugin layer inside OpenCode, moving agent tools, Missions, and direct SQLite history reads into its standalone Rust server (codenomad-rs). In published-binary Windows 11 benchmarks (i9-14900KF, 64 GiB RAM, two runs), 2.1.0 cut 25,600-message summary reads after first read from 469/471 ms to 50/50 ms, cut latest-200-message reads from 18.3/14.9 ms to 9.0/9.3 ms vs 2.0.7, and held 0.4 ms median relay latency across 8 parallel replies.",
        ["CodeNomad 2.1.2", "https://github.com/NeuralNomadsAI/CodeNomad/releases/tag/v2.1.2"],
        ["2.1 Benchmarks", "https://neuralnomadsai.org/blog/codenomad-2-1-zero-plugin-architecture-and-benchmarks/"]],
      ["2026-12-17", "CodeNomad 2.0 replaced its Electron and Tauri desktop shells with a native Rust and Rune interface for OpenCode V2 on Windows, macOS, and Linux.",
        ["CodeNomad 2.0", "https://github.com/NeuralNomadsAI/CodeNomad/releases/tag/v2.0.0"],
        ["CodeNomad 1.0", "https://github.com/NeuralNomadsAI/CodeNomad/releases/tag/v1.0.0"]]
    ]
  }
];
