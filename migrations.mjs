export default [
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
    name: "ECHO",
    platforms: "Windows",
    status: "moving",
    stack: "Electron → GPUI",
    note: "Steam users can opt into the beta.",
    history: [
      ["2026-11-13", "ECHO opened a Windows beta of its Rust music player. The team started with local playback and the library. The GPUI build lives on Steam’s zankyo branch while the remaining features move over.",
        ["Developer updates","https://steamcommunity.com/app/5105090/allnews/"]]
    ]
  },
  {
    id: "a1slice",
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
    name: "Lemonade",
    platforms: "macOS, Windows, Linux",
    status: "left",
    stack: "Tauri",
    note: "Same React interface, smaller installers.",
    history: [
      ["2026-04-28", "Lemonade shipped its Tauri desktop app in 10.3. The team kept the React interface.",
        ["Version 10.3.0","https://github.com/lemonade-sdk/lemonade/releases/tag/v10.3.0"]],
      ["2026-04-15", "In the team’s test builds, the full Windows installer fell from 112.6 MB to 8.1 MB. The Linux AppImage still had to carry WebKitGTK, so it went from 106.1 MB to 77.2 MB.",
        ["Build comparison","https://github.com/lemonade-sdk/lemonade/pull/1611"]]
    ]
  },
  {
    id: "jsoninja",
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
    name: "Aspect Model Editor",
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
    note: "The Tauri builds are still in alpha.",
    history: [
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
  }
];
