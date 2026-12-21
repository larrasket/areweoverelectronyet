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
    id: "ytdlpd", name: "ytdlpd", platforms: "macOS, Windows, Linux",
    status: "left", replacement: "native", stack: "Rust + GPUI",
    history: [
      ["2026-11-23", "Version 1.0 replaced the Electron downloader with Rust and GPUI. The new app bundles yt-dlp and starts with an empty download history.",
        ["Version 1.0", "https://github.com/Venipa/ytdlpd/releases/tag/v1.0.0"],
        ["Versions compared", "https://github.com/Venipa/ytdlpd/blob/master/README.md"]]
    ]
  },
  {
    id: "apiflow", name: "ApiFlow", platforms: "macOS, Windows, Linux",
    status: "left", replacement: "webview", stack: "Tauri",
    history: [
      ["2026-10-15", "ApiFlow 0.9.82 moved the API client to Tauri 2. Users had to export their local data from the Electron app and restore it in the new one.",
        ["Upgrade notes", "https://github.com/trueleaf/apiflow/releases/tag/v0.9.82"],
        ["Desktop stack", "https://github.com/trueleaf/apiflow/blob/main/README.md"]]
    ]
  },
  {
    id: "meetingly", name: "Meetingly", platforms: "macOS, Windows, Linux",
    status: "moving", stack: "Tauri / Electron", scope: "Linux still uses Electron",
    history: [
      ["2026-12-08", "Meetingly 1.3.5 moved Mac and Windows to Tauri 2. The system webview draws the same React interface. Linux users still get version 1.3.4 with Electron.",
        ["Release notes", "https://github.com/iskandaryv/meetingly-ai/releases/tag/v1.3.5"],
        ["Desktop source", "https://github.com/iskandaryv/meetingly-ai/blob/main/README.md"]]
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
    id: "wallpapershuffler", name: "Wallpaper Shuffler", platforms: "Linux",
    status: "left", replacement: "native", stack: "Rust + GPUI",
    history: [
      ["2026-12-21", "Version 3 replaced Electron with a GPUI window and a background service. The Linux AppImage shrank from 113 MB to 14.5 MB.",
        ["Version 2.2", "https://github.com/darkharasho/wallpaper-shuffler/releases/tag/v2.2.0"],
        ["Version 3", "https://github.com/darkharasho/wallpaper-shuffler/releases/tag/v3.0.0"],
        ["Electron build", "https://github.com/darkharasho/wallpaper-shuffler/blob/v2.2.0/package.json"],
        ["GPUI build", "https://github.com/darkharasho/wallpaper-shuffler/blob/v3.0.0/Cargo.toml"]]
    ]
  },
  {
    id: "catalyst", name: "Catalyst", platforms: "Windows", aliases: ["Minecraft"],
    status: "left", replacement: "native", stack: "Rust + GPUI",
    history: [
      ["2026-12-20", "The Minecraft server manager moved from Electron to Rust and GPUI. The Windows installer shrank from 112 MB to 21 MB.",
        ["Version 1.2.2", "https://github.com/leifiyoo/catalyst/releases/tag/v1.2.2"],
        ["Version 2", "https://github.com/leifiyoo/catalyst/releases/tag/v2.0.0"],
        ["GPUI build", "https://github.com/leifiyoo/catalyst/blob/v2.0.0/Cargo.toml"]]
    ]
  },
  {
    id: "minimaldoro", name: "Minimaldoro", platforms: "macOS, Windows, Linux",
    status: "left", replacement: "native", stack: "Rust + Rune",
    history: [
      ["2026-12-20", "Minimaldoro 2 rewrote the Windows timer in Rust and Rune and added Mac and Linux builds. It imports countdowns from the Electron app.",
        ["Electron build", "https://github.com/psb-001/minimaldoro/blob/v1.0.0/package.json"],
        ["Version 2", "https://github.com/psb-001/minimaldoro/releases/tag/v2.0.0"]]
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
    id: "aiclinotify", name: "AI CLI Complete Notify", platforms: "macOS, Windows",
    status: "left", replacement: "webview", stack: "Tauri",
    history: [
      ["2026-03-19", "The desktop notifier switched from Electron to Tauri 2. The portable Windows archive dropped from 114 MB to 20 MB.",
        ["Version 1.5.3", "https://github.com/ZekerTop/ai-cli-complete-notify/releases/tag/v1.5.3"],
        ["Version 2", "https://github.com/ZekerTop/ai-cli-complete-notify/releases/tag/v2.0.0"],
        ["Mac and Windows builds", "https://github.com/ZekerTop/ai-cli-complete-notify/releases/tag/v2.20.0"]]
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
    id: "escribo",
    replacement: "native",
    name: "Escribo",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Rust + GPUI",
    note: "A whole rewrite in a patch release.",
    history: [
      ["2026-12-05", "Version 1.0.1 replaced the screenshot editor’s Electron interface with GPUI. The Linux x86-64 AppImage went from 108.7 MB to 14 MB. The same release added Windows and Mac downloads.",
        ["Version 1.0.0","https://github.com/rathboma/escribo-app/releases/tag/v1.0.0"],
        ["Version 1.0.1","https://github.com/rathboma/escribo-app/releases/tag/v1.0.1"]]
    ]
  },
  {
    id: "truckersmp",
    replacement: "native",
    name: "TruckersMP for macOS",
    platforms: "macOS",
    status: "left",
    stack: "Swift",
    note: "You can still pick the old layout.",
    history: [
      ["2026-11-20", "The unofficial Mac launcher for TruckersMP moved from Electron to Swift in version 3. It kept the saved paths and added a switch for the old layout. The Apple silicon download fell from 107.4 MB to 31.2 MB.",
        ["Version 2.4.1 beta","https://github.com/nohero765/truckersmp-macos/releases/tag/v2.4.1Beta"],
        ["Version 3.0","https://github.com/nohero765/truckersmp-macos/releases/tag/V3.0.0-Swift"]]
    ]
  },
  {
    id: "tekkensaves",
    replacement: "native",
    name: "Tekken 7 Save Manager",
    platforms: "Windows",
    status: "left",
    stack: "Rust + egui",
    note: "Five years between releases.",
    history: [
      ["2026-11-10", "The 2021 release of this backup tool shipped as a 52.7 MB download. Five years later, version 2 replaced Electron with Rust and egui. The whole program fits in one 7.9 MB executable.",
        ["Version 1.2.0","https://github.com/Dizi0/Tekken-7-Save-Manager/releases/tag/v1.2.0"],
        ["Version 2.0.0","https://github.com/Dizi0/Tekken-7-Save-Manager/releases/tag/v2.0.0"],
        ["Code change","https://github.com/Dizi0/Tekken-7-Save-Manager/commit/8968e79555c41ff9e76e0fd8e561632af05aa0ff"]]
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
    id: "prnotifier",
    replacement: "native",
    name: "PR Notifier",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "The Mac download dropped below 1 MB.",
    history: [
      ["2026-02-11", "Version 2 swapped Electron and React for SwiftUI. The menu bar still tells you how many pull requests need your review. The disk image went from 118.6 MB to 827 KB.",
        ["Version 1.2.1","https://github.com/nstrayer/pr-review-notifier/releases/tag/v1.2.1"],
        ["Version 2.0.0","https://github.com/nstrayer/pr-review-notifier/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "tokendash",
    replacement: "native",
    name: "TokenDash",
    platforms: "macOS",
    status: "left",
    stack: "AppKit + SwiftUI",
    note: "The menu bar went native. Node stayed.",
    history: [
      ["2026-06-14", "TokenDash replaced its Electron menu bar app with SwiftUI. A local Node process still serves the usage data. The Apple silicon disk image shrank from 122.7 MB to 9.5 MB.",
        ["Version 1.6.1","https://github.com/zhangferry/tokendash/releases/tag/v1.6.1"],
        ["Version 1.6.2","https://github.com/zhangferry/tokendash/releases/tag/v1.6.2"],
        ["Code change","https://github.com/zhangferry/tokendash/commit/a27f3adcfdcc7df1e64ac8162e0aba5773910207"]]
    ]
  },
  {
    id: "coodeen",
    replacement: "native",
    name: "Coodeen",
    platforms: "macOS",
    status: "left",
    stack: "AppKit + SwiftUI",
    note: "The Mac build lost 116 MB.",
    history: [
      ["2026-09-15", "Coodeen’s developer had only planned to support the Mac. He switched from Electron to Swift to cut down on dependencies. The Apple silicon download went from 158.5 MB to 42.6 MB.",
        ["Developer’s account","https://zahinafsar.com/blog/why-did-we-move-away-from-electron-to-native"],
        ["Version 0.4.0","https://github.com/zahinafsar/coodeen/releases/tag/v0.4.0"],
        ["Version 0.5.0","https://github.com/zahinafsar/coodeen/releases/tag/v0.5.0"],
        ["Mac source","https://github.com/zahinafsar/coodeen/blob/v0.5.0/apps/macos/Coodeen/App/CoodeenApp.swift"]]
    ]
  },
  {
    id: "cclauncher",
    replacement: "native",
    name: "cc-launcher",
    platforms: "Windows",
    status: "left",
    stack: "Rust + GPUI",
    note: "Same settings, different executable.",
    history: [
      ["2026-11-27", "Version 0.10.1 brought GPUI to this Windows launcher for Claude Code. Users had to install the new build by hand. It picked up their projects and settings from the old Electron app.",
        ["Version 0.10.1","https://github.com/DarkElfes/cc-launcher/releases/tag/v0.10.1"]]
    ]
  },
  {
    id: "burntracker",
    replacement: "native",
    name: "BurnTracker",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "The new disk image weighed 1.3 MB.",
    history: [
      ["2026-07-22", "BurnTracker merged its Swift rewrite and shipped version 2.2 the same day. The menu bar app tracks usage across AI services and charts the last 30 days of Claude Code activity.",
        ["Migration","https://github.com/aminurislamarnob/burnTracker/pull/3"],
        ["Version 2.2.0","https://github.com/aminurislamarnob/burnTracker/releases/tag/v2.2.0"]]
    ]
  },
  {
    id: "muswag",
    plan: {stage: "Nightly build", date: "2026-12-18"},
    name: "muswag",
    platforms: "macOS, Windows, Linux",
    status: "moving",
    stack: "Electron → GPUI",
    note: "Nightly went native. Stable hasn’t.",
    history: [
      ["2026-12-18", "The music player’s nightly build now runs on Rust and GPUI. It imports your saved login and gets playlists from the server. Your queue stays in the old Electron profile. Version 0.5.2 is still the stable release.",
        ["Nightly release","https://github.com/illkle/muswag/releases/tag/v0.6.0-nightly.20261218.1"],
        ["Stable and canary builds","https://github.com/illkle/muswag/releases/tag/v0.6.0-canary.2"]]
    ]
  },
  {
    id: "echo",
    plan: {stage: "Public beta", date: "2026-11-14"},
    name: "ECHO",
    platforms: "Windows",
    status: "moving",
    stack: "Electron → GPUI",
    note: "Steam users can opt into the beta.",
    history: [
      ["2026-11-14", "ECHO opened a Windows beta of its Rust music player. The team started with local playback and the library. The GPUI build lives on Steam’s zankyo branch while the remaining features move over.",
        ["Steam beta announcement","https://steamcommunity.com/gid/103582791475801145/announcements/detail/655997268258717853"]]
    ]
  },
  {
    id: "a1slice",
    plan: {stage: "Prototype", date: "2026-10-08"},
    name: "A1 Slice",
    platforms: "Linux",
    status: "moving",
    stack: "Electron → egui",
    note: "The Rust build lives on its own branch.",
    history: [
      ["2026-10-08", "The developers tested both versions of their video clipper on Linux. The full AppImage went from 342 MB to 193 MB. The Rust version also stopped bundling FFmpeg. The main branch still builds Electron.",
        ["Team’s comparison","https://thea1lab.com/blog/replacing-electron-with-rust/"],
        ["Rust branch","https://github.com/thea1lab/a1-slice/blob/rust-native/crates/a1slice/Cargo.toml"],
        ["Main branch","https://github.com/thea1lab/a1-slice/blob/main/package.json"]]
    ]
  },
  {
    id: "pccontroller",
    plan: {stage: "In development", date: "2026-12-17"},
    name: "PC Controller",
    platforms: "Windows",
    status: "moving",
    stack: "Electron → WinUI 3",
    note: "WinUI landed in the source tree first.",
    history: [
      ["2026-12-17", "The developer replaced the Windows host’s Electron interface with WinUI 3. The latest packaged release, 1.0.4, still uses Electron. The Android remote is a separate app.",
        ["WinUI change","https://github.com/janhae4/PC-Controller/commit/cf3fc8a2b67dc30df94db4c2724083f7c9b8852b"],
        ["Version 1.0.4 source","https://github.com/janhae4/PC-Controller/blob/v1.0.4/desktop-app/package.json"],
        ["Releases","https://github.com/janhae4/PC-Controller/releases"]]
    ]
  },
  {
    id: "metalsharp",
    name: "MetalSharp",
    platforms: "macOS",
    status: "left",
    replacement: "native",
    stack: "Rust + GPUI",
    note: "The C backend stayed put.",
    history: [
      ["2026-10-05", "MetalSharp replaced Electron with GPUI in version 0.77. The game launcher kept its C backend. Its developers also pulled the Direct3D 12 SDK out of the disk image, saving another 250 MB or more.",
        ["Version 0.77","https://github.com/metalsharp/MetalSharp/releases/tag/v0.77.0"],
        ["Changelog","https://metalsharpmac.com/changelog"],
        ["Architecture","https://github.com/metalsharp/MetalSharp/blob/main/docs/architecture.md"]]
    ]
  },
  {
    id: "quarry",
    name: "Quarry",
    platforms: "macOS",
    status: "left",
    replacement: "native",
    stack: "SwiftUI",
    note: "The Windows and Linux builds ended here.",
    history: [
      ["2026-07-05", "The database manager dropped Electron in version 2. Quarry kept a SwiftUI app for Mac and stopped building desktop clients for Windows and Linux.",
        ["Changelog","https://github.com/sunpebble/quarry/blob/main/CHANGELOG.md"],
        ["Mac download","https://github.com/sunpebble/quarry/releases/tag/quarry-swiftui-v2.1.1"]]
    ]
  },
  {
    id: "remindear",
    name: "Remindear",
    platforms: "macOS, Windows, Linux",
    status: "left",
    replacement: "native",
    stack: "Rust + tao",
    note: "A cockatiel in the system tray.",
    history: [
      ["2026-12-13", "Four years after its Electron release, the reminder app returned with native menus. The Mac disk image shrank from 83.1 MB to 2.2 MB. Version 0.2 also shipped for Windows and Linux.",
        ["Tray dependencies","https://github.com/furkanalptokac/remindear/blob/main/Cargo.toml"],
        ["Rewrite","https://github.com/furkanalptokac/remindear/commit/fd7b274360fec9e2a77358f631a513c9c4d702a4"],
        ["Version 0.1","https://github.com/furkanalptokac/remindear/releases/tag/v0.1.0"],
        ["Version 0.2","https://github.com/furkanalptokac/remindear/releases/tag/v0.2.0"]]
    ]
  },
  {
    id: "industrialis",
    name: "Industrialis Launcher",
    platforms: "macOS, Windows, Linux",
    status: "left",
    replacement: "native",
    stack: "Rust + GPUI",
    note: "The old mod packs worked as they were.",
    history: [
      ["2026-10-19", "Version 0.4 replaced the Electron launcher for GregTech: New Horizons with GPUI. It kept the same data folder for game instances and mods. The Apple silicon download fell from 121.5 MB to 16.1 MB.",
        ["Version 0.3","https://github.com/SergioJuniorCE/industrialis-launcher/releases/tag/launcher-v0.3.0"],
        ["Version 0.4","https://github.com/SergioJuniorCE/industrialis-launcher/releases/tag/launcher-v0.4.0"]]
    ]
  },
  {
    id: "parachute",
    name: "Parachute",
    platforms: "macOS",
    status: "left",
    replacement: "native",
    stack: "SwiftUI + MapKit",
    note: "One last Electron update to get off Electron.",
    history: [
      ["2026-10-27", "Parachute shipped 0.3.9 so the old Electron updater could offer users the SwiftUI version of the location simulator. The Apple silicon installer went from 104.5 MB to 10.3 MB.",
        ["Version 0.3.9","https://github.com/Harrilee/parachute/releases/tag/v0.3.9"],
        ["Version 1.0","https://github.com/Harrilee/parachute/releases/tag/v1.0.0"]]
    ]
  },
  {
    id: "polka",
    name: "Polka",
    platforms: "macOS",
    status: "left",
    replacement: "native",
    stack: "AppKit + SwiftUI",
    note: "The clipboard history survived the rewrite.",
    history: [
      ["2026-10-08", "Polka moved its launcher, snippets and clipboard history to SwiftUI and AppKit. Version 0.7 could read the old encrypted history. The Mac disk image went from 133.6 MB to 11.3 MB.",
        ["Version 0.6","https://github.com/mishankov/polka/releases/tag/v0.6.0"],
        ["Version 0.7","https://github.com/mishankov/polka/releases/tag/v0.7.0"]]
    ]
  },
  {
    id: "glint",
    name: "Glint",
    platforms: "macOS",
    status: "left",
    replacement: "native",
    stack: "AppKit + SwiftUI",
    note: "The translator kept your vocabulary list.",
    history: [
      ["2026-10-15", "Glint 0.3.1 replaced Electron with a native Mac app. On first launch it copied over the old settings, translation history and vocabulary list. Screenshot translation now uses Apple’s Vision framework to read text offline.",
        ["Rewrite","https://github.com/Skywalker144/Glint/commit/1a49f3a14a426bcf6108b55fd8731443a60a9ba7"],
        ["Version 0.3.1","https://github.com/Skywalker144/Glint/releases/tag/v0.3.1"]]
    ]
  },
  {
    id: "wakeondisplay",
    name: "WakeOnDisplay",
    platforms: "macOS, Windows",
    status: "left",
    replacement: "native",
    stack: "Rust + winit",
    note: "Same scripts, smaller download.",
    history: [
      ["2026-09-22", "WakeOnDisplay wakes the screen when a Wake-on-LAN packet arrives. The Rust app reused the Electron version’s script folder. The universal Mac disk image weighed 2.2 MB.",
        ["Rewrite","https://github.com/ryuya0124/WakeOnDisplay/commit/1891e8dcbdeedc604a7696504399ae226e10cb5d"],
        ["Version 2.0.5","https://github.com/ryuya0124/WakeOnDisplay/releases/tag/v2.0.5"],
        ["Project notes","https://github.com/ryuya0124/WakeOnDisplay/"],
        ["Tray dependencies","https://github.com/ryuya0124/WakeOnDisplay/blob/main/Cargo.toml"]]
    ]
  },
  {
    id: "cursorhighlight",
    name: "Cursor Highlight",
    platforms: "macOS",
    status: "left",
    replacement: "native",
    stack: "Swift",
    note: "One 1.3 MB ZIP for both kinds of Mac.",
    history: [
      ["2026-12-01", "The cursor highlighter switched from Electron to Swift. Its 2022 Mac download was an 82.7 MB disk image. Version 2.0.1 shipped as a 1.3 MB ZIP for Intel and Apple silicon.",
        ["Rewrite","https://github.com/Hazyzh/cursor-highlight/commit/b122e0038f90273982e917b7ecdc3b23119d763e"],
        ["Version 1.0.2","https://github.com/Hazyzh/cursor-highlight/releases/tag/v1.0.2"],
        ["Version 2.0.1","https://github.com/Hazyzh/cursor-highlight/releases/tag/v2.0.1"],
        ["Swift package","https://github.com/Hazyzh/cursor-highlight/blob/main/Package.swift"]]
    ]
  },
  {
    id: "repotower",
    name: "RepoTower",
    platforms: "macOS, Windows, Linux",
    status: "left",
    replacement: "native",
    stack: "Rust + egui",
    note: "Two releases, two hours apart.",
    history: [
      ["2026-09-23", "The dependency explorer shipped 0.5 on Electron and 0.6 on egui the same day. Its Windows x64 executable shrank from 166 MB to 42.3 MB. Version 0.6 runs the analysis engine in the same process as the interface.",
        ["Version 0.5","https://github.com/cabal312512/RepoTower/releases/tag/v0.5.0"],
        ["Version 0.6","https://github.com/cabal312512/RepoTower/releases/tag/v0.6.0"]]
    ]
  },
  {
    id: "wsp",
    plan: {stage: "Experimental build", date: "2026-11-05"},
    name: "wsp",
    platforms: "macOS, Linux",
    status: "still",
    stack: "Electron",
    note: "GPUI lasted ten days as the default.",
    history: [
      ["2026-11-05", "Version 0.3.10 made Electron the default again. The Rust and GPUI app is still available as an experimental download.",
        ["Version 0.3.10","https://github.com/wsp-labs/wsp/releases/tag/v0.3.10"],
        ["Version 0.3.11","https://github.com/wsp-labs/wsp/releases/tag/v0.3.11"]],
      ["2026-10-26", "The coding tool made GPUI the default in 0.3.9 and offered the old Electron downloads under the name Classic.",
        ["Version 0.3.9","https://github.com/wsp-labs/wsp/releases/tag/v0.3.9"]]
    ]
  },
  {
    id: "hoshi",
    replacement: "webview",
    name: "Hoshi",
    platforms: "Windows",
    status: "left",
    stack: "Tauri",
    note: "The Go viewer fits in a single .exe.",
    history: [
      ["2026-05-01", "Hoshi 1.1 moved from Electron to Tauri. The developer put the Windows executable at 11.5 MB, down from 75.2 MB. Those sizes exclude the KataGo engine.",
        ["Changelog","https://github.com/super-matako/Hoshi#moved-to-tauri"],
        ["Version 1.0.5","https://github.com/super-matako/Hoshi/releases/tag/v1.0.5"],
        ["Version 1.1.0","https://github.com/super-matako/Hoshi/releases/tag/v1.1.0"]]
    ]
  },
  {
    id: "wujihand",
    replacement: "webview",
    name: "WujiHand Upgrader",
    platforms: "Linux",
    status: "left",
    stack: "Tauri",
    note: "Firmware updates in an 8.5 MB package.",
    history: [
      ["2025-12-05", "Wuji’s firmware tool for its robotic hand moved to Tauri in version 4. The Debian package for x86-64 went from 100.8 MB to 8.5 MB.",
        ["Version 3.0.1","https://github.com/wuji-technology/wujihand-upgrader/releases/tag/v3.0.1"],
        ["Version 4.0.0","https://github.com/wuji-technology/wujihand-upgrader/releases/tag/v4.0.0"]]
    ]
  },
  {
    id: "movo",
    replacement: "webview",
    name: "Movo",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Node stayed. Chromium went.",
    history: [
      ["2026-07-05", "Movo replaced Electron with Tauri 2. The coding app still runs Node as a separate server. Its Windows installer went from 211 MB to 91 MB.",
        ["Version 0.1.4","https://github.com/movobox/movo/releases/tag/v0.1.4"],
        ["Version 0.5.0","https://github.com/movobox/movo/releases/tag/v0.5.0"]]
    ]
  },
  {
    id: "projectham",
    replacement: "webview",
    name: "Project HAM",
    platforms: "Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Steam achievements prompted the switch.",
    history: [
      ["2026-02-16", "The developers of Hydra Achievement Manager wanted closer access to Steam. They shipped the Steam integration with their Rust and Tauri rewrite in version 1.0.",
        ["Version 1.0.0","https://github.com/Nekomates/hydra-achievement-manager/releases/tag/1.0.0"]]
    ]
  },
  {
    id: "litesnap",
    replacement: "webview",
    name: "LiteSnap",
    platforms: "macOS, Windows",
    status: "left",
    stack: "Tauri",
    note: "A 3 MB installer for a screenshot tool.",
    history: [
      ["2026-08-11", "A universal Mac build followed two days later. The disk image weighed 12.3 MB.",
        ["Version 2.0.1","https://github.com/HuibingLin/LiteSnap/releases/tag/v2.0.1"]],
      ["2026-08-09", "LiteSnap 2 replaced Electron with Tauri on Windows. Version 1.0.1 had a 218 MB installer. Version 2.0.0 came in at 3 MB.",
        ["Changelog","https://github.com/HuibingLin/LiteSnap#readme"],
        ["Version 1.0.1","https://github.com/HuibingLin/LiteSnap/releases/tag/v1.0.1"],
        ["Version 2.0.0","https://github.com/HuibingLin/LiteSnap/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "syng",
    replacement: "webview",
    name: "Syng",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Nearly four years from beta to release.",
    history: [
      ["2026-07-11", "Version 2 of the Chinese dictionary shipped on Tauri.",
        ["Version 2.0.0","https://github.com/sotch-pr35mac/syng/releases/tag/v2.0.0"]],
      ["2022-10-22", "The second beta documented the move off Electron. The custom title bar blocked clicks in the Mac search box, and closing the window quit the whole app.",
        ["Version 2.0.0-beta-2","https://github.com/sotch-pr35mac/syng/releases/tag/v2.0.0-beta-2"]]
    ]
  },
  {
    id: "chro",
    replacement: "webview",
    name: "Chro",
    platforms: "macOS, Windows",
    status: "left",
    stack: "Tauri",
    note: "Rust handles updates. React still draws the UI.",
    history: [
      ["2026-06-01", "Chro replaced Electron with Tauri 2 and kept the React interface. The developers rewrote the updater, tray badge and deep links in Rust. The Apple silicon disk image dropped from 215.6 MB to 33.9 MB.",
        ["Changelog","https://github.com/n-asuy/chro/blob/main/CHANGELOG.md#0132"],
        ["Version 0.1.31","https://github.com/n-asuy/chro/releases/tag/v0.1.31"],
        ["Version 0.1.32","https://github.com/n-asuy/chro/releases/tag/v0.1.32"]]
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
    id: "jsoninja",
    plan: {stage: "Public beta", date: "2026-12-19"},
    replacement: "webview",
    name: "JSONinja",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Stable uses Tauri. Rune is in beta.",
    history: [
      ["2026-12-19", "The developer opened a separate beta channel for a Rune version of the JSON viewer. Stable users stay on Tauri.",
        ["Rune beta","https://github.com/KrunchMuffin/JSONinja/releases/tag/rune-beta"]],
      ["2026-09-28", "Version 2 dropped Electron. The Windows x64 installer fell from 88.5 MB to 2.1 MB.",
        ["Migration","https://github.com/KrunchMuffin/JSONinja/pull/6"],
        ["Version 1.3.2","https://github.com/KrunchMuffin/JSONinja/releases/tag/v1.3.2"],
        ["Version 2.0.0","https://github.com/KrunchMuffin/JSONinja/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "devtools",
    replacement: "webview",
    name: "DevTools",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "The old updater installs the new app.",
    history: [
      ["2026-10-27", "DevTools 2 kept the React interface and switched to Tauri. The team kept publishing update files that the old Electron client understands, so the usual update button still works.",
        ["Version 2.0.0","https://github.com/me-shaon/devtools/releases/tag/v2.0.0"],
        ["Updater changes","https://github.com/me-shaon/devtools/pull/36"]]
    ]
  },
  {
    id: "aspectmodel",
    replacement: "webview",
    name: "Eclipse Aspect Model Editor",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Eclipse switched in 6.3.",
    history: [
      ["2026-12-02", "The Eclipse project released the first Tauri 2 build of its editor. The same update added tabs and restored open documents between sessions.",
        ["Version 6.3.0","https://github.com/eclipse-esmf/esmf-aspect-model-editor/releases/tag/v6.3.0"],
        ["Editor changes","https://github.com/eclipse-esmf/esmf-aspect-model-editor/pull/407"]]
    ]
  },
  {
    id: "gleanrss",
    name: "Glean RSS",
    platforms: "macOS, Windows, Linux",
    status: "moving",
    stack: "Electron → Tauri",
    scope: "Webview alpha",
    note: "The Tauri builds are still in alpha.",
    history: [
      ["2026-12-08", "The ninth alpha includes Tauri builds for Mac, Windows and Linux.",
        ["Version 0.3.1-alpha.9","https://github.com/LeslieLeung/glean/releases/tag/v0.3.1-alpha.9"]],
      ["2026-12-07", "This self-hosted RSS reader switched to Tauri 2 in the 0.3.1 alpha series. The project offers test builds for Mac, Windows and Linux.",
        ["Version 0.3.1-alpha.8","https://github.com/LeslieLeung/glean/releases/tag/v0.3.1-alpha.8"],
        ["Migration","https://github.com/LeslieLeung/glean/pull/362"]],
      ["2026-11-30", "Two alpha builds earlier, the team was still updating Electron.",
        ["Version 0.3.1-alpha.6","https://github.com/LeslieLeung/glean/releases/tag/v0.3.1-alpha.6"]]
    ]
  },
  {
    id: "midi2otomad",
    replacement: "webview",
    name: "midi2otomad",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "The audio engine and the UI moved to Rust.",
    history: [
      ["2026-06-05", "The team replaced Electron and React with Tauri 2 and Leptos. Rust handles MIDI and audio processing directly. The interface runs as WebAssembly in a webview.",
        ["Rewrite","https://github.com/kongyo2/midi2otomad/pull/15"],
        ["Version 0.3.9","https://github.com/kongyo2/midi2otomad/releases/tag/v0.3.9"]]
    ]
  },
  {
    id: "timi",
    replacement: "webview",
    name: "timi",
    platforms: "macOS",
    status: "left",
    stack: "Tauri",
    note: "A 252 MB menu bar timer went on a diet.",
    history: [
      ["2026-10-21", "The time tracker moved to Tauri in 1.6. The universal Mac disk image went from 252.1 MB to 4.7 MB overnight.",
        ["Version 1.5.0","https://github.com/Tynamix/timi/releases/tag/v1.5.0"],
        ["Version 1.6.0","https://github.com/Tynamix/timi/releases/tag/v1.6.0"]]
    ]
  },
  {
    id: "nothingxmac",
    replacement: "webview",
    name: "Nothing X for Mac",
    platforms: "macOS",
    status: "left",
    stack: "Tauri",
    note: "The earbuds app dropped below 4 MB.",
    history: [
      ["2026-11-22", "This desktop utility controls Nothing and CMF earbuds from the menu bar. The developer moved it to Tauri six days after the first Mac release. The universal disk image went from 245 MB to 3.8 MB.",
        ["Migration","https://github.com/yashraut362/nothing-x-mac/pull/2"],
        ["Version 0.1.0","https://github.com/yashraut362/nothing-x-mac/releases/tag/v0.1.0"],
        ["Version 0.2.0","https://github.com/yashraut362/nothing-x-mac/releases/tag/v0.2.0"]]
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
    id: "brewwery",
    replacement: "native",
    name: "Brewwery",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + AppKit",
    note: "Same Homebrew commands, a 6.2 MB download.",
    history: [
      ["2026-09-15", "Brewwery 1.0 dropped Electron, React and Rust. The Swift app runs the same Homebrew commands and checks their arguments the same way as 0.9.7.",
        ["Rewrite","https://github.com/brewwery/brewwery/commit/34dad571afcc340f621bca380fd487045e480cb0"],
        ["Version 0.9.7","https://github.com/brewwery/brewwery/releases/tag/v0.9.7"],
        ["Version 1.0.0","https://github.com/brewwery/brewwery/releases/tag/v1.0.0"]]
    ]
  },
  {
    id: "ccseva",
    replacement: "native",
    name: "CCSeva",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + AppKit",
    note: "The Apple silicon download fell from 116 MB to 2 MB.",
    history: [
      ["2026-08-03", "CCSeva 2 replaced its Electron app with a SwiftUI popover that shows Claude Code usage in the menu bar. The Apple silicon download fell from 116 MB to 2 MB.",
        ["Rewrite","https://github.com/Iamshankhadeep/ccseva/commit/3d9adbfba5b07a7aad02218b56d155911bd91f70"],
        ["Version 1.3.0","https://github.com/Iamshankhadeep/ccseva/releases/tag/v1.3.0"],
        ["Version 2.0.0","https://github.com/Iamshankhadeep/ccseva/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "chipmunk",
    replacement: "native",
    name: "Chipmunk",
    company: "ESR Labs",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Rust + egui",
    aliases: ["log viewer", "ESR Labs", "Accenture"],
    note: "The log viewer already had a Rust backend.",
    history: [
      ["2026-06-11", "Accenture’s ESR Labs replaced Chipmunk’s Electron interface with egui. The team measured memory use at about 500 MB before the switch and under 100 MB after it.",
        ["ESR Labs","https://github.com/esrlabs"],
        ["Version 4.0.0","https://github.com/esrlabs/chipmunk/releases/tag/4.0.0"],
        ["Developer’s account","https://github.com/emilk/egui/discussions/8206"]]
    ]
  },
  {
    id: "cleanmac",
    replacement: "native",
    name: "CleanMac",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + Go",
    note: "A disk cleaner for Apple silicon.",
    history: [
      ["2026-09-28", "CleanMac dropped Electron and Node. The SwiftUI version shipped with a disk image of 4.9 MB, down from 108.1 MB three days earlier.",
        ["Rewrite","https://github.com/Hasninemamud/CleanMac/commit/c360f441fb6d7b3f857ca9a3df5f098e14e8d49b"],
        ["Version 1.3.0","https://github.com/Hasninemamud/CleanMac/releases/tag/v1.3.0"],
        ["Version 2.1.1","https://github.com/Hasninemamud/CleanMac/releases/tag/v2.1.1"]]
    ]
  },
  {
    id: "ec25manager",
    replacement: "native",
    name: "EC25 Manager",
    platforms: "macOS",
    status: "left",
    stack: "Swift",
    note: "A single menu bar app replaced two processes.",
    history: [
      ["2026-07-10", "The Mac modem utility dropped Electron and its Node helper in 0.4.1. It now listens for hardware changes through IOKit instead of polling.",
        ["Rewrite","https://github.com/Nickspace114514/ec25-manager/commit/2cd697a9f382394b4668420b251da9ba1dcd5443"],
        ["Version 0.3.2","https://github.com/Nickspace114514/ec25-manager/releases/tag/v0.3.2"],
        ["Version 0.4.1","https://github.com/Nickspace114514/ec25-manager/releases/tag/v0.4.1"]]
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
    id: "hstimager",
    replacement: "native",
    name: "Hst Imager",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Avalonia",
    aliases: ["HstImager"],
    note: "The disk imager traded React for Avalonia.",
    history: [
      ["2026-10-25", "Version 2.0.719 replaced Electron.NET and React with Avalonia. The new interface lets you resize, clone and format partitions.",
        ["Version 1.7.649","https://github.com/henrikstengaard/hst-imager/releases/tag/1.7.649"],
        ["Version 2.0.719","https://github.com/henrikstengaard/hst-imager/releases/tag/2.0.719"]]
    ]
  },
  {
    id: "hyprism",
    replacement: "native",
    name: "HyPrism",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Avalonia",
    aliases: ["Hytale"],
    note: "The Hytale launcher dropped its entire web interface.",
    history: [
      ["2026-10-11", "Version 4 replaced Electron.NET with Avalonia. The team made the launcher fit a smaller window and added a first-run wizard.",
        ["Version 3.0.3","https://github.com/hyprismteam/Hyprism/releases/tag/v3.0.3"],
        ["Version 4.0.0","https://github.com/hyprismteam/Hyprism/releases/tag/v4.0.0"],
        ["Architecture","https://hyprism.org/Hyprism/docs/architecture/overview/"]]
    ]
  },
  {
    id: "jittlelamp",
    replacement: "native",
    name: "Jittle Lamp",
    platforms: "macOS",
    status: "left",
    stack: "Rust + GPUI",
    note: "A session recorder that works with a browser extension.",
    history: [
      ["2026-12-09", "The new GPUI client reads the same session database as the Electron app. Between releases 1.8.5 and 1.8.8, the Apple silicon disk image went from 148.5 MB to 13.4 MB.",
        ["Rewrite","https://github.com/namdien177/jittle-lamp/commit/06529a289f254b6ade0eb80e473def4577f8f14e"],
        ["Version 1.8.5","https://github.com/namdien177/jittle-lamp/releases/tag/v1.8.5"],
        ["Version 1.8.8","https://github.com/namdien177/jittle-lamp/releases/tag/v1.8.8"]]
    ]
  },
  {
    id: "krakenmp3",
    replacement: "native",
    name: "Kraken MP3",
    platforms: "Windows",
    status: "left",
    stack: "WPF + SkiaSharp",
    aliases: ["Winamp"],
    note: "A Winamp-style music player.",
    history: [
      ["2026-12-04", "The developer rewrote Kraken MP3 so the visualizer could keep running when another window covered it. Version 3.3 shipped the WPF player, equalizer and playlist in one process.",
        ["Rewrite","https://github.com/krakenunbound/kraken-mp3-winamp/commit/8b1c52b3cc5ae13384b82753ca389ab6df8e6a3e"],
        ["Version 2.0.3","https://github.com/krakenunbound/kraken-mp3-winamp/releases/tag/v2.0.3"],
        ["Version 3.3.0","https://github.com/krakenunbound/kraken-mp3-winamp/releases/tag/v3.3.0"]]
    ]
  },
  {
    id: "legioninterlink",
    replacement: "native",
    name: "Legion Interlink",
    platforms: "macOS",
    status: "left",
    stack: "Swift",
    note: "A Swift menu bar app took over.",
    history: [
      ["2026-05-16", "Version 2 replaced Electron with a Swift menu bar app. The old Apple silicon disk image was 164.5 MB. The new one supports both Intel and Apple silicon and weighs 3.8 MB.",
        ["Version 1.1.25","https://github.com/LegionIO/legion-interlink/releases/tag/v1.1.25"],
        ["Version 2.0.0","https://github.com/LegionIO/legion-interlink/releases/tag/v2.0.0"]]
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
    id: "mcpservermanager",
    replacement: "native",
    name: "MCP Server Manager",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "The Mac disk image shrank from 86 MB to 1.7 MB.",
    history: [
      ["2025-10-24", "Version 3 replaced Electron with SwiftUI. The Mac disk image shrank from 86 MB to 1.7 MB.",
        ["Rewrite","https://github.com/nikships/mcp-panel/commit/cc7a949461acb0aeeccfbf2c5e5aa43d6322442a"],
        ["Version 2.1","https://github.com/nikships/mcp-panel/releases/tag/v2.1"],
        ["Version 3","https://github.com/nikships/mcp-panel/releases/tag/v3"]]
    ]
  },
  {
    id: "mdow",
    name: "Mdow",
    platforms: "macOS, Windows, Linux",
    status: "moving",
    stack: "Electron → Rune",
    scope: "Native on Mac and Linux",
    note: "Mac and Linux switched. The last Windows build used Electron.",
    history: [
      ["2026-11-13", "Mdow 1.18 shipped its GPU renderer on Mac and Linux. It retired the Swift app and the Linux GTK preview. Windows last got a download in 1.16.3, still on Electron.",
        ["Electron 45","https://github.com/ZainW/mdow/releases/tag/v1.16.2"],
        ["Windows 1.16.3","https://github.com/ZainW/mdow/releases/tag/v1.16.3"],
        ["Rune","https://github.com/ZainW/mdow/releases/tag/v1.17.0"],
        ["Version 1.18.0","https://github.com/ZainW/mdow/releases/tag/v1.18.0"]],
      ["2026-10-20", "The Markdown reader replaced Electron on Mac with Swift, AppKit and TextKit. Windows and Linux still shipped Electron at the time.",
        ["Version 1.16.1","https://github.com/ZainW/mdow/releases/tag/v1.16.1"]]
    ]
  },
  {
    id: "memable",
    replacement: "native",
    name: "memable",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "One 2.8 MB ZIP for Intel and Apple silicon.",
    history: [
      ["2026-11-07", "The SwiftUI rewrite of memable replaced both the Electron app and the web app. Version 2 kept the canvas, Kanban boards and Markdown notes.",
        ["Rewrite","https://github.com/TetsuakiBaba/memable/commit/9fc917e202a96ffb9822b6f6541fcb45ebced121"],
        ["Version 1.7.2","https://github.com/TetsuakiBaba/memable/releases/tag/v1.7.2"],
        ["Version 2.0.0","https://github.com/TetsuakiBaba/memable/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "mouthpiece",
    replacement: "native",
    name: "Mouthpiece",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + AppKit",
    note: "Dictation on Mac. Windows and Linux support ended.",
    history: [
      ["2026-07-20", "Mouthpiece 2 replaced Electron with Swift. The developers told Windows and Linux users to stay on 1.4.8. On Apple silicon the disk image went from 194.3 MB to 59.1 MB.",
        ["Rewrite","https://github.com/NotWizard/Mouthpiece/commit/2c1a706d0276ed56e8896dc07e65eb78c8afd682"],
        ["Version 1.4.8","https://github.com/NotWizard/Mouthpiece/releases/tag/v1.4.8"],
        ["Version 2.0.0","https://github.com/NotWizard/Mouthpiece/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "munkterm",
    replacement: "native",
    name: "MunkTerm",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + SwiftTerm",
    note: "SwiftTerm took over from xterm.js.",
    history: [
      ["2026-09-04", "MunkTerm 0.1 shipped with Electron and xterm.js. Version 0.2 switched to SwiftUI and SwiftTerm, with tabs and split panes in a 2.8 MB universal disk image.",
        ["Rewrite","https://github.com/Udyatbhanu/munkterm/commit/6dbbc1431b0fe7918f0bef0421b11c2e31cd41be"],
        ["Version 0.1.0","https://github.com/Udyatbhanu/munkterm/releases/tag/v0.1.0"],
        ["Version 0.2.0","https://github.com/Udyatbhanu/munkterm/releases/tag/v0.2.0"]]
    ]
  },
  {
    id: "mydownloader",
    replacement: "native",
    name: "MyDownloader",
    platforms: "Windows",
    status: "left",
    stack: "Rust + egui",
    note: "The browser extension stopped talking to a local HTTP server.",
    history: [
      ["2026-11-15", "MyDownloader 2 switched from Electron to egui. The browser extension now launches the download manager through native messaging. Users had to reinstall the app but kept their download queue.",
        ["Rewrite","https://github.com/ductruongvu23/mydownloader/commit/8b65e888267e4f8a6b430d1ded929ea540bfb6d3"],
        ["Version 1.0.6","https://github.com/ductruongvu23/mydownloader/releases/tag/v1.0.6"],
        ["Version 2.0.0","https://github.com/ductruongvu23/mydownloader/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "nexus",
    replacement: "native",
    name: "Nexus",
    platforms: "macOS",
    status: "left",
    stack: "AppKit + SwiftUI",
    note: "A menu bar timer and command palette.",
    history: [
      ["2026-05-31", "Nexus kept its bundle ID when it switched from Electron to Swift, so the Mac could remember its permissions. The universal disk image came in at 3.9 MB.",
        ["Rewrite","https://github.com/Lightblues/nexus/commit/b2ee10379a0b30cb27cd6b9996de7b6aaa6147d8"],
        ["Version 0.7.0","https://github.com/Lightblues/nexus/releases/tag/nexus-v0.7.0"],
        ["Version 1.0.0","https://github.com/Lightblues/nexus/releases/tag/nexus-v1.0.0"],
        ["Project history","https://github.com/Lightblues/nexus/blob/main/README.md"]]
    ]
  },
  {
    id: "nexuslauncher",
    replacement: "native",
    name: "Nexus Launcher",
    platforms: "Linux",
    status: "left",
    stack: "Rust + Slint",
    aliases: ["Xbox","Microsoft Store"],
    note: "The old launcher couldn’t update itself to the new one.",
    history: [
      ["2026-12-13", "Nexus Launcher 0.6 replaced Electron with Rust and Slint. The old updater couldn’t make the switch. Linux players had to install the new AppImage and import their saved data.",
        ["Electron 0.5.1","https://github.com/domsvoboda/nexus-launcher/releases/tag/v0.5.1"],
        ["Version 0.6.0","https://github.com/domsvoboda/nexus-launcher/releases/tag/native-v0.6.0"],
        ["Changelog","https://xodusnexus.com/changelog/"]]
    ]
  },
  {
    id: "nikkepresence",
    replacement: "native",
    name: "Nikke Rich Presence",
    platforms: "Windows",
    status: "left",
    stack: "WinUI 3",
    aliases: ["Nikke"],
    note: "Discord still shows when you’re playing Nikke.",
    history: [
      ["2026-04-11", "Version 2 replaced Electron with C# and WinUI 3. The app sits in the Windows tray and updates your Discord status when you play Nikke.",
        ["Developer’s account","https://kisenaa.com/"],
        ["Electron dependencies","https://github.com/kisenaa/nikke-rich-presence/blob/v1.1.0/package.json"],
        ["Version 1.1.0","https://github.com/kisenaa/nikke-rich-presence/releases/tag/v1.1.0"],
        ["Version 2.0.0","https://github.com/kisenaa/nikke-rich-presence/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "notetaker",
    replacement: "native",
    name: "Note Taker",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + AppKit",
    note: "Offline transcription through Apple’s Speech framework.",
    history: [
      ["2026-01-08", "Note Taker 3 replaced Electron with SwiftUI and AppKit. The new editor opens existing Markdown notes and highlights tags in NSTextView.",
        ["Rewrite","https://github.com/jonducrou/note-taker/commit/d0b07d4133bdd5521b5083a5aafbbd8eb5f28b97"],
        ["Version 2.2.10","https://github.com/jonducrou/note-taker/releases/tag/v2.2.10"],
        ["Version 3.0.0","https://github.com/jonducrou/note-taker/releases/tag/v3.0.0"]]
    ]
  },
  {
    id: "onscreenkeyboard",
    replacement: "native",
    name: "OnScreen Keyboard",
    platforms: "macOS",
    status: "left",
    stack: "AppKit + SwiftUI",
    note: "A floating piano keyboard that leaves focus in your app.",
    history: [
      ["2026-06-01", "Version 2 dropped Electron. An AppKit panel keeps the SwiftUI piano on top without taking focus, and CoreMIDI sends the notes.",
        ["Rewrite","https://github.com/oe1n/onscreen-keyboard/commit/10ee5b5beaf0586fa15400848dccd1bd251da375"],
        ["Version 1.0.2","https://github.com/oe1n/onscreen-keyboard/releases/tag/v1.0.2"],
        ["Version 2.0.0","https://github.com/oe1n/onscreen-keyboard/releases/tag/v2.0.0"]]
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
    id: "poratake",
    replacement: "native",
    name: "Poratake",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Rust + GPUI",
    note: "A screen recorder shed 202 MB on Mac.",
    history: [
      ["2026-11-22", "Poratake used Electron overlays to select an area of the screen. Version 1.0 shipped a GPUI interface across all three desktops. The universal Mac download fell from 243.6 MB to 42 MB.",
        ["Version 0.9.5","https://github.com/Porabuild/Poratake/releases/tag/v0.9.5"],
        ["Version 1.0.0","https://github.com/Porabuild/Poratake/releases/tag/v1.0.0"]]
    ]
  },
  {
    id: "portside",
    replacement: "native",
    name: "Portside",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "A Docker dashboard rebuilt in SwiftUI.",
    history: [
      ["2026-07-30", "Portside 3 replaced the Electron dashboard with SwiftUI. The charts and bulk actions stayed. The Mac disk image went from 96.2 MB to 6.9 MB.",
        ["Rewrite","https://github.com/Mac2100/Portside/commit/c0a196730c521384d466e370da596d1cabecce57"],
        ["Version 2.1.0","https://github.com/Mac2100/Portside/releases/tag/v2.1.0"],
        ["Version 3.0.0","https://github.com/Mac2100/Portside/releases/tag/v3.0.0"]]
    ]
  },
  {
    id: "proofly",
    replacement: "native",
    name: "Proofly",
    platforms: "Windows",
    status: "left",
    stack: "WPF",
    note: "Screen recordings and screenshots for bug reports.",
    history: [
      ["2026-10-02", "Proofly 3 replaced Electron with WPF. Testers can now reopen a recording session after a crash and export their screenshots to Word.",
        ["Rewrite","https://github.com/JakMach00/Proofly/commit/79e0546e4a42600f2f83589ae5dd10b3e58e273a"],
        ["Version 2.1.0","https://github.com/JakMach00/Proofly/releases/tag/v2.1.0"],
        ["Version 3.0.0","https://github.com/JakMach00/Proofly/releases/tag/v3.0.0"]]
    ]
  },
  {
    id: "rainy",
    replacement: "native webview",
    name: "Rainy",
    platforms: "Windows",
    status: "left",
    stack: "GPUI + WebView2",
    note: "Native windows with embedded webviews.",
    history: [
      ["2026-10-23", "Rainy 4 dropped Electron. GPUI draws the windows, terminal and chat. The rich text editor, Office previews and built-in browser use WebView2.",
        ["Rewrite","https://github.com/RainyMarks/Rainy/commit/90a4b34fd5caf42647dafe86d434163e0cd99b16"],
        ["Version 1.0.4","https://github.com/RainyMarks/Rainy/releases/tag/v1.0.4"],
        ["Version 4.0.0","https://github.com/RainyMarks/Rainy/releases/tag/v4.0.0"]]
    ]
  },
  {
    id: "razerautopollingrate",
    replacement: "native",
    name: "RazerAutoPollingRate",
    platforms: "Windows",
    status: "left",
    stack: "Rust + egui",
    aliases: ["Razer Auto Polling Rate","Pulsar"],
    note: "A Windows tray app for gaming mice.",
    history: [
      ["2026-12-17", "The mouse utility dropped Electron, Node and its PowerShell helpers in one update. The Windows installer went from 165.1 MB to 4.3 MB overnight.",
        ["Version 20261216.1723","https://github.com/marcmy/RazerAutoPollingRate/releases/tag/20261216.1723"],
        ["Version 20261217.0545","https://github.com/marcmy/RazerAutoPollingRate/releases/tag/20261217.0545"]]
    ]
  },
  {
    id: "rigel",
    replacement: "native",
    name: "Rigel",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Rust + GPUI",
    note: "The Mac download lost 121 MB in a day.",
    history: [
      ["2026-12-17", "Rigel retired its Electron app with the first stable GPUI release. The Apple silicon disk image went from 142.3 MB to 21.4 MB. Both builds came out the same day.",
        ["Electron 0.17.0","https://github.com/tyrelchambers/rigel/releases/tag/v0.17.0"],
        ["Native 1.0.0","https://github.com/tyrelchambers/rigel/releases/tag/native-v1.0.0"]]
    ]
  },
  {
    id: "rocket",
    replacement: "native",
    name: "Rocket",
    platforms: "Windows",
    status: "left",
    stack: "WPF",
    note: "A Windows disk cleanup utility.",
    history: [
      ["2026-10-07", "Rocket 2.2 replaced the Electron cleaner with a WPF app on .NET 9. The installer went from 74.7 MB to 2.4 MB.",
        ["Rewrite","https://github.com/sasanrk/rocket/commit/6fdbcd651d82223b2ebb9a5486a0059c0edfed05"],
        ["Version 1.2.0","https://github.com/sasanrk/rocket/releases/tag/v1.2.0"],
        ["Version 2.2.0","https://github.com/sasanrk/rocket/releases/tag/v2.2.0"]]
    ]
  },
  {
    id: "screencap",
    replacement: "native",
    name: "Screencap",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "The last Electron release points users to Screencap 2.",
    history: [
      ["2026-10-16", "Screencap 1.36 was the last Electron build. Version 2 uses SwiftUI and reads the text in screenshots on the Mac. The disk image went from 136.7 MB to 5.7 MB on Apple silicon.",
        ["Rewrite","https://github.com/yahorbarkouski/screencap/commit/74ccc4af26f7e40fb9abca381f1a1fb5c55020ee"],
        ["Version 1.36.0","https://github.com/yahorbarkouski/screencap/releases/tag/v1.36.0"],
        ["Version 2.0.0","https://github.com/yahorbarkouski/screencap/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "secretsauce",
    replacement: "native",
    name: "SecretSauce",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    aliases: ["EnvManager"],
    note: "One download for Intel and Apple silicon.",
    history: [
      ["2026-06-11", "The Mac utility used to ship two Electron builds, each about 100 MB. A day later its developer released the SwiftUI rewrite as a single 1.5 MB ZIP.",
        ["Rewrite","https://github.com/NicoBraun93/SecretSauce/commit/2e6bb28d66da672aa2826554a7472b152deaecf2"],
        ["Version 1.0.2","https://github.com/NicoBraun93/SecretSauce/releases/tag/v1.0.2"],
        ["Version 1.0.3","https://github.com/NicoBraun93/SecretSauce/releases/tag/v1.0.3"]]
    ]
  },
  {
    id: "slate",
    replacement: "native",
    name: "Slate",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + AppKit",
    note: "A daily journal with a 1.9 MB download.",
    history: [
      ["2026-03-14", "The journal switched from Electron to AppKit’s NSTextView. You still get one entry a day, with slash commands for headings and checklists. The new disk image was 1.9 MB.",
        ["Rewrite","https://github.com/vipinmeena1468/slate/commit/3c8243c18a7f5f6f9b0449fe80498c8d235bd6e8"],
        ["Version 0.1.0","https://github.com/vipinmeena1468/slate/releases/tag/v0.1.0"],
        ["Version 1.0.0","https://github.com/vipinmeena1468/slate/releases/tag/v1.0.0"]]
    ]
  },
  {
    id: "snag",
    replacement: "native",
    name: "snag",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    aliases: ["yt-dlp"],
    note: "SwiftUI replaced Electron. Node still handles downloads.",
    history: [
      ["2026-11-24", "Version 2 replaced Electron with SwiftUI and uses AVKit for video. Node still runs the download engine. The developer dropped the Windows build.",
        ["Rewrite","https://github.com/arryk1337/snag/commit/6081e9dd80c49a9d17d685d76a65ab9a837bf51b"],
        ["Version 1.0.5","https://github.com/arryk1337/snag/releases/tag/v1.0.5"],
        ["Version 2.0.0","https://github.com/arryk1337/snag/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "subtitleextractor",
    replacement: "native",
    name: "Subtitle Extractor",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI",
    note: "Apple’s Vision framework now reads the subtitles.",
    history: [
      ["2026-12-12", "Version 2 replaced Electron with SwiftUI. Apple’s Vision framework now reads the subtitles and AVFoundation handles video.",
        ["Rewrite","https://github.com/alitemp616-cloud/subtitle-extractor/commit/6cbac4e46757d39d1abaa74fc6aa9d20e3cf93d1"],
        ["Version 1.0.0","https://github.com/alitemp616-cloud/subtitle-extractor/releases/tag/v1.0.0"],
        ["Version 2.0.0","https://github.com/alitemp616-cloud/subtitle-extractor/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "tempo",
    replacement: "native",
    name: "Tempo",
    platforms: "macOS",
    status: "left",
    stack: "SwiftUI + AppKit",
    note: "The time tracker fits in a download under 1 MB.",
    history: [
      ["2026-07-20", "Tempo 2 replaced Electron with a Swift app that fits in an 858 KB download. The timer stays visible in the menu bar when you close the window.",
        ["Rewrite","https://github.com/bananacoffeecode/tempo-time-tracker/commit/068d178fdb997587ea29ac90b399ebd52380fa07"],
        ["Version 1.1.0","https://github.com/bananacoffeecode/tempo-time-tracker/releases/tag/v1.1.0"],
        ["Version 2.0.0","https://github.com/bananacoffeecode/tempo-time-tracker/releases/tag/v2.0.0"]]
    ]
  },
  {
    id: "videorc",
    replacement: "native",
    name: "Videorc",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Rust + GPUI",
    note: "Live streaming and screen recording. Windows and Linux are in beta.",
    history: [
      ["2026-12-19", "The native Windows beta replaced the old alpha. Windows users have to install it by hand. Linux is also in beta.",
        ["Windows release","https://github.com/TheOrcDev/videorc/releases/tag/v0.39.7"],
        ["Mac and Linux","https://github.com/TheOrcDev/videorc/releases/tag/v0.39.5"]],
      ["2026-12-16", "Version 0.39.1 replaced the Electron studio on Mac and Linux. Scenes and recordings carried over. Mac users with HTML banners stayed on the old build because GPUI couldn’t show them yet.",
        ["Electron to GPUI","https://github.com/TheOrcDev/videorc/commit/dad36b963a2c34bfaf1860648df541bda6508a3e"],
        ["Version 0.39.1","https://github.com/TheOrcDev/videorc/releases/tag/v0.39.1"]]
    ]
  },
  {
    id: "violetwire",
    replacement: "native",
    name: "VioletWire",
    platforms: "Windows",
    status: "left",
    stack: "Rust + GPUI",
    note: "The last Electron update uninstalled itself.",
    history: [
      ["2026-11-24", "VioletWire switched during its public alpha. Build 27 downloaded the native Windows app, moved favorites and chat settings across, then removed the Electron copy. Viewers had to sign in again.",
        ["Migration update","https://github.com/lucaboox/VioletWire/releases/tag/v0.3.4-alpha.27"],
        ["GPUI code","https://github.com/lucaboox/VioletWire/commit/e486ca0edf98bbde9ca086f68bf096a07b1fa9c1"],
        ["Rust installer","https://github.com/lucaboox/VioletWire/releases/tag/rust-v0.3.4-alpha.29"]]
    ]
  },
  {
    id: "voxflow",
    replacement: "native",
    name: "VoxFlow",
    platforms: "Windows",
    status: "left",
    stack: "WPF",
    aliases: ["Gemini Live","Voice to Text Overlay"],
    note: "Formerly Voice-to-Text Overlay.",
    history: [
      ["2026-10-20", "Voice-to-Text Overlay became VoxFlow in version 2. The developer rewrote the floating dictation window in C# and WPF and dropped Electron.",
        ["Rewrite","https://github.com/MizZer3/free-voice-to-text/commit/22d733da3dec68eba49627ff9dd4548b24189c78"],
        ["Version 1.1.0","https://github.com/MizZer3/free-voice-to-text/releases/tag/v1.1.0"],
        ["Version 2.0.0","https://github.com/MizZer3/free-voice-to-text/releases/tag/v2.0.0"]]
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
    id: "yessessions",
    replacement: "native webview",
    name: "Yes Sessions",
    platforms: "macOS",
    status: "left",
    stack: "GPUI + WebKit",
    aliases: ["yes-sessions"],
    note: "The coding session browser keeps a webview for diagrams.",
    history: [
      ["2026-09-07", "Yes Sessions moved its Mac interface from Electron to GPUI. It still opens a WebKit view inside the app to draw Mermaid diagrams.",
        ["Rewrite","https://github.com/KrabsWong/yes-sessions/commit/c2e946e652d685e67bbabb668d55130b14b08c63"],
        ["Version 9.4.1","https://github.com/KrabsWong/yes-sessions/releases/tag/v9.4.1"],
        ["Version 11.0.2","https://github.com/KrabsWong/yes-sessions/releases/tag/v11.0.2"]]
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
      ["2026-12-17", "CodeNomad 2.0 replaced its Electron and Tauri desktop shells with a native Rust and Rune interface for OpenCode V2 on Windows, macOS, and Linux.",
        ["CodeNomad 2.0", "https://github.com/NeuralNomadsAI/CodeNomad/releases/tag/v2.0.0"],
        ["CodeNomad 1.0", "https://github.com/NeuralNomadsAI/CodeNomad/releases/tag/v1.0.0"]]
    ]
  }
];
