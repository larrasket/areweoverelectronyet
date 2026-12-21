export default [
  {
    id: "qq", name: "QQ", company: "Tencent", aliases: ["QQNT", "QQ NT", "Tencent QQ"],
    platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["2023-09-08", "Tencent’s desktop team explained how it cut memory use in QQ. It keeps a spare Electron renderer ready so new windows open quickly.",
        ["QQ engineering", "https://developer.cloud.tencent.com/article/2325837?policyId=1003"],
        ["Linux package", "https://wiki.archlinux.org/title/Tencent_QQ"]]
    ]
  },
  {
    id: "antigravity", name: "Antigravity", company: "Google", aliases: ["Google Antigravity"],
    platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["", "Google ships Antigravity 2 as a separate desktop app alongside the IDE. The Mac and Windows packages include Electron, as does the Linux distribution.",
        ["Google", "https://antigravity.google/blog/introducing-google-antigravity-2/"],
        ["Mac build", "https://desktopinsights.com/apps/antigravity?platform=macos"],
        ["Windows build", "https://desktopinsights.com/apps/antigravity?platform=windows"],
        ["Linux package", "https://github.com/omacom/omarchy-pkgs/blob/master/pkgbuilds/antigravity/PKGBUILD"]]
    ]
  },
  {
    id: "notioncalendar", name: "Notion Calendar", aliases: ["Cron"],
    platforms: "macOS, Windows", status: "still", stack: "Electron",
    history: [
      ["", "Notion Calendar ships separately from Notion. Both desktop builds use Electron.",
        ["Notion", "https://www.notion.com/help/notion-calendar-apps"],
        ["Mac build", "https://desktopinsights.com/apps/notion-calendar?platform=macos"],
        ["Windows build", "https://desktopinsights.com/apps/notion-calendar?platform=windows"]],
      ["2024-05-23", "Cron founder Raphael Schaad started by loading Google Calendar inside an Electron window.",
        ["Founder interview", "https://www.dive.club/ideas/cron-journey"]]
    ]
  },
  {
    id: "lmstudio", name: "LM Studio", platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["2026-12-20", "LM Studio 0.4.32 for Mac includes Electron 38.6.0. This entry covers the desktop interface. You can run the model server on its own.",
        ["Mac build", "https://desktopinsights.com/apps/lm-studio?platform=macos"],
        ["Linux updater", "https://github.com/lmstudio-ai/lmstudio-bug-tracker/issues/2561"],
        ["Desktop platforms", "https://lmstudio.ai/docs/app/system-requirements"]]
    ]
  },
  {
    id: "pandora", name: "Pandora", platforms: "Windows", status: "still", stack: "Electron",
    history: [
      ["2026-06-23", "Desktop Insights found Electron 4.2.10 in version 15.0.3 of Pandora for Windows.",
        ["Windows build", "https://desktopinsights.com/apps/pandora?platform=windows"],
        ["Pandora desktop apps", "https://help.pandora.com/s/article/The-Pandora-desktop-app?language=en_US"]]
    ]
  },
  {
    id: "pgadmin", name: "pgAdmin 4", aliases: ["PostgreSQL"],
    platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["", "Desktop mode starts pgAdmin’s Python server locally and opens the database editor in an Electron window.",
        ["Architecture", "https://github.com/pgadmin-org/pgadmin4/blob/master/docs/en_US/code_overview.rst"],
        ["Desktop dependencies", "https://github.com/pgadmin-org/pgadmin4/blob/master/runtime/package.json"]]
    ]
  },
  {
    id: "vscodium", name: "VSCodium", platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["", "VSCodium builds Microsoft’s open source editor without the Microsoft branding. It keeps Electron. Some Linux packages use a system copy.",
        ["Project and packages", "https://github.com/VSCodium/vscodium"],
        ["Mac build", "https://desktopinsights.com/apps/vscodium?platform=macos"]]
    ]
  },
  {
    id: "gdevelop", name: "GDevelop", platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["", "GDevelop packages its game editor for the desktop with Electron. Games exported from the editor have their own runtime.",
        ["Editor build", "https://github.com/4ian/GDevelop/blob/master/newIDE/electron-app/package.json"],
        ["Build instructions", "https://github.com/4ian/GDevelop/blob/master/newIDE/README.md"]]
    ]
  },
  {
    id: "t3code", name: "T3 Code", platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    history: [
      ["", "The desktop app bundles the T3 Code server and opens the interface in Electron.",
        ["Main process", "https://github.com/pingdotgg/t3code/blob/main/apps/desktop/src/main.ts"],
        ["Desktop dependencies", "https://github.com/pingdotgg/t3code/blob/main/apps/desktop/package.json"]]
    ]
  },
  {
    id: "cursr", name: "Cursr", platforms: "macOS, Windows, Linux", status: "still", stack: "Electron",
    scope: "Considering Tauri or Swift",
    history: [
      ["2026-01-04", "Cursr’s developer said a rewrite was likely but could take a long time. The roadmap mentions Tauri and a Swift alternative. The current app uses Electron with a C++ module for platform features.",
        ["Developer reply", "https://github.com/bitgapp/Cursr/issues/126#issuecomment-3708161637"],
        ["Roadmap", "https://github.com/bitgapp/Cursr#roadmap---whats-next"]]
    ]
  },
  {
    id: "joplin",
    name: "Joplin",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Local notes live in SQLite.",
    history: [
      ["", "Joplin’s desktop build puts Electron, its updater and SQLite in the same app.",
        ["Desktop source","https://github.com/laurent22/joplin/blob/dev/packages/app-desktop/package.json"]],
      ["2020-10-19", "Joplin’s creator Laurent Cozic said the team couldn’t spare months to replace Electron. He’d used Qt and QML in Joplin’s first prototype.",
        ["Cozic on the rewrite", "https://discourse.joplinapp.org/t/desktop-moving-from-electron-to-native-to-future-proof-all-platforms/7613/60"],
        ["Early Qt version", "https://discourse.joplinapp.org/t/desktop-moving-from-electron-to-native-to-future-proof-all-platforms/7613/38"]]
    ]
  },
  {
    id: "logseq",
    name: "Logseq",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The outliner starts in electron.js.",
    history: [
      ["", "Logseq packages the editor with Electron Builder, including its Linux and Mac ARM builds.",
        ["Desktop source","https://github.com/logseq/logseq/blob/master/resources/package.json"]]
    ]
  },
  {
    id: "standardnotes",
    name: "Standard Notes",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "One vault, several clients.",
    history: [
      ["", "Standard Notes starts its desktop app in Electron and uses a separate package to clear its local browser data.",
        ["Desktop source","https://github.com/standardnotes/app/blob/main/packages/desktop/package.json"]]
    ]
  },
  {
    id: "affine",
    name: "AFFiNE",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The whiteboard comes with Chromium.",
    history: [
      ["", "AFFiNE uses Electron Forge to make Mac disk images and Linux packages for its desktop editor.",
        ["Desktop source","https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/apps/electron/package.json"]]
    ]
  },
  {
    id: "drawio",
    name: "draw.io",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Even the offline diagram editor.",
    scope: "Tested WebKit, kept Electron",
    history: [
      ["", "The diagrams.net desktop app opens the editor from src/main/electron.js and ships its own updater.",
        ["Desktop source","https://github.com/jgraph/drawio-desktop/blob/dev/package.json"]],
      ["2026-12-20", "The desktop team shipped draw.io 33.0.6 with Electron 45.8.2.",
        ["Release notes","https://github.com/jgraph/drawio-desktop/releases/tag/v33.0.6"]],
      ["2026-11-07", "David Benson tested the same diagram editor in Electron and Apple’s WKWebView. The webview would cut the download size, but a 5,000-shape diagram took 1,006 MB of memory in WebKit versus 634 MB in Electron. He decided against the port.",
        ["Developer’s measurements", "https://github.com/jgraph/drawio-desktop/issues/2044#issuecomment-6714082553"]]
    ]
  },
  {
    id: "marktext",
    name: "MarkText",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A Markdown editor on Chromium.",
    history: [
      ["", "MarkText’s Mac, Windows and Linux builds share the Electron dependency in the editor’s root package.",
        ["Desktop source","https://github.com/marktext/marktext/blob/develop/package.json"]]
    ]
  },
  {
    id: "zettlr",
    name: "Zettlr",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Vue on top of Electron.",
    history: [
      ["", "Zettlr uses Electron Forge to package the writing app for both Intel and ARM machines.",
        ["Desktop source","https://github.com/Zettlr/Zettlr/blob/develop/package.json"]]
    ]
  },
  {
    id: "etcher",
    name: "balenaEtcher",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A browser for flashing SD cards.",
    history: [
      ["", "Etcher uses React for its interface and Electron Forge to package the disk image writer.",
        ["Desktop source","https://github.com/balena-io/etcher/blob/master/package.json"]],
      ["2021-09-01", "Etcher maintainer thundron said the team had considered other frameworks. The number of Electron APIs in use put a switch a long way off.",
        ["Maintainer reply", "https://github.com/balena-io/etcher/issues/3568#issuecomment-910199560"]]
    ]
  },
  {
    id: "mattermost",
    name: "Mattermost",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop client bundles React.",
    history: [
      ["", "Mattermost installs the Electron binary as part of setting up its desktop chat client.",
        ["Desktop source","https://github.com/mattermost/desktop/blob/master/package.json"]]
    ]
  },
  {
    id: "element",
    name: "Element",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The web app ships inside the download.",
    scope: "Separate Tauri prototype",
    history: [
      ["", "Element packs its web client into webapp.asar and launches it from an Electron entry point.",
        ["Desktop source","https://github.com/element-hq/element-web/blob/develop/apps/desktop/package.json"]],
      ["2026-02-12", "Element maintainer t3chguy clarified that the Tauri prototype was a separate Matrix client built on the Rust SDK. The existing desktop app still uses Electron.",
        ["Maintainer clarification", "https://github.com/element-hq/element-web/issues/32278#issuecomment-3889846263"],
        ["Rust SDK update", "https://news.ycombinator.com/item?id=46903661"]],
      ["2024-11-03", "Element co-founder Matthew Hodgson built an unreleased desktop prototype called Aurora with Tauri and the Matrix Rust SDK. Tauri uses a webview for the interface.",
        ["Hodgson on HN", "https://news.ycombinator.com/item?id=42035916"]],
      ["2022-11-05", "Hodgson included native desktop apps when he outlined the original scope of Element X.",
        ["Original discussion", "https://news.ycombinator.com/item?id=33484998"]]
    ]
  },
  {
    id: "rocketchat",
    name: "Rocket.Chat",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "One client across three platforms.",
    history: [
      ["", "Rocket.Chat uses Electron Builder for the Mac App Store and its direct Mac download.",
        ["Desktop source","https://github.com/RocketChat/Rocket.Chat.Electron/blob/dev/package.json"]],
      ["2024-07-25", "Rocket.Chat built a Tauri prototype as a Google Summer of Code project. Maintainer Jean Brito said it lacked features the Electron app relied on and saw little difference in resource use.",
        ["Maintainer reply", "https://github.com/RocketChat/Rocket.Chat.Electron/issues/1647#issuecomment-2250117094"],
        ["Prototype", "https://github.com/RocketChat/Tauri.Desktop.App"]]
    ]
  },
  {
    id: "zulip",
    name: "Zulip",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The chat window runs on Chromium.",
    scope: "Tauri prototype proposed",
    history: [
      ["", "Zulip’s desktop project installs Electron before building the app with electron-vite.",
        ["Desktop source","https://github.com/zulip/zulip-desktop/blob/main/package.json"]],
      ["2022-09-21", "Zulip maintainer Anders Kaseorg said a move to Tauri was planned. Zulip’s project brief asks for a prototype to test whether the switch is viable. The desktop app still ships Electron.",
        ["Maintainer reply", "https://github.com/zulip/zulip-desktop/issues/1240#issuecomment-1254138620"],
        ["Prototype brief", "https://github.com/zulip/zulip/blob/main/docs/outreach/gsoc.md"]]
    ]
  },
  {
    id: "mailspring",
    name: "Mailspring",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A mail client with a SQLite dependency.",
    history: [
      ["", "Mailspring launches its app directory in Electron and uses Electron Packager to prepare releases.",
        ["Desktop source","https://github.com/Foundry376/Mailspring/blob/master/package.json"]]
    ]
  },
  {
    id: "tuta",
    name: "Tuta Mail",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop app still ships a browser.",
    history: [
      ["", "Tuta’s desktop build includes Electron, its updater and a separate library for Windows notifications.",
        ["Desktop source","https://github.com/tutao/tutanota/blob/master/package.json"]]
    ]
  },
  {
    id: "ferdium",
    name: "Ferdium",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Several chat apps in one window.",
    history: [
      ["", "Ferdium runs services such as Slack and WhatsApp inside a shared Electron app.",
        ["Desktop source","https://github.com/ferdium/ferdium-app/blob/develop/package.json"]]
    ]
  },
  {
    id: "franz",
    name: "Franz",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "One more place to run Slack.",
    history: [
      ["", "Franz uses React webviews to put several messaging services in one Electron window.",
        ["Desktop source","https://github.com/meetfranz/franz/blob/master/package.json"]]
    ]
  },
  {
    id: "bruno",
    name: "Bruno",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop client has its own package.",
    history: [
      ["", "Bruno keeps the desktop launcher in bruno-electron, with separate build commands for macOS, Windows and Linux.",
        ["Desktop source","https://github.com/usebruno/bruno/blob/main/packages/bruno-electron/package.json"]],
      ["2023-03-29", "Bruno founder Anoop M D dropped plans for a Tauri build, citing the work needed to replace Electron’s messaging between processes.",
        ["Founder’s reply", "https://github.com/usebruno/bruno/issues/20#issuecomment-1488185033"]]
    ]
  },
  {
    id: "insomnia",
    name: "Insomnia",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Kong builds the API client with React.",
    history: [
      ["", "Insomnia compiles its Electron entry points separately from the React interface.",
        ["Desktop source","https://github.com/Kong/insomnia/blob/develop/packages/insomnia/package.json"]]
    ]
  },
  {
    id: "compass",
    name: "MongoDB Compass",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Even the menus have their own package.",
    history: [
      ["", "MongoDB maintains a dedicated Electron menu package for its database browser.",
        ["Desktop source","https://github.com/mongodb-js/compass/blob/main/packages/compass/package.json"]]
    ]
  },
  {
    id: "beekeeper",
    name: "Beekeeper Studio",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The SQL editor runs Vue.",
    history: [
      ["", "Beekeeper packages a Vue interface and database drivers for SQLite, Redis and other engines with Electron.",
        ["Desktop source","https://github.com/beekeeper-studio/beekeeper-studio/blob/master/apps/studio/package.json"]]
    ]
  },
  {
    id: "redisinsight",
    name: "Redis Insight",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop build has its own API.",
    history: [
      ["", "Redis Insight starts the interface and API separately when developers run the Electron version.",
        ["Desktop source","https://github.com/redis/RedisInsight/blob/main/package.json"]]
    ]
  },
  {
    id: "rancher",
    name: "Rancher Desktop",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Kubernetes with a Vue front end.",
    history: [
      ["", "Rancher Desktop ships an Electron interface alongside its Kubernetes client.",
        ["Desktop source","https://github.com/rancher-sandbox/rancher-desktop/blob/main/package.json"]],
      ["2026-03-02", "Rancher Desktop closed its Tauri research task. Jan Dubois said the team never ran the evaluation and had committed to Electron.",
        ["Decision on GitHub", "https://github.com/rancher-sandbox/rancher-desktop/issues/492#issuecomment-3986863427"]]
    ]
  },
  {
    id: "podman",
    name: "Podman Desktop",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The container dashboard uses Chromium.",
    history: [
      ["", "Podman Desktop builds the main process and extensions separately before packaging them with Electron Builder.",
        ["Desktop source","https://github.com/podman-desktop/podman-desktop/blob/main/package.json"]],
      ["2023-07-24", "Podman Desktop maintainer benoitf said the JavaScript plugin system made Tauri a poor fit. He left the door open to revisiting it.",
        ["Maintainer reply", "https://github.com/podman-desktop/podman-desktop/issues/3318#issuecomment-1648526434"]]
    ]
  },
  {
    id: "ivpn",
    name: "IVPN",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The VPN controls run in Vue.",
    history: [
      ["", "IVPN keeps the Electron build in the UI folder of its desktop project.",
        ["Desktop source","https://github.com/ivpn/desktop-app/blob/development/ui/package.json"]]
    ]
  },
  {
    id: "heroic",
    name: "Heroic Games Launcher",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Three game stores in one client.",
    history: [
      ["", "Heroic puts GOG, Epic and Amazon games behind a React interface running in Electron.",
        ["Desktop source","https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/blob/main/package.json"]]
    ]
  },
  {
    id: "streamlabs",
    name: "Streamlabs Desktop",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "Electron controls OBS.",
    history: [
      ["", "Streamlabs connects its Electron interface to OBS through the obs-studio-node package.",
        ["Desktop source","https://github.com/streamlabs/desktop/blob/master/package.json"]]
    ]
  },
  {
    id: "losslesscut",
    name: "LosslessCut",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "FFmpeg makes the cuts.",
    history: [
      ["", "LosslessCut fetches a copy of FFmpeg for each platform and builds the editor with electron-vite.",
        ["Desktop source","https://github.com/mifi/lossless-cut/blob/master/package.json"]]
    ]
  },
  {
    id: "tabby",
    name: "Tabby",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The terminal window runs Chromium.",
    history: [
      ["", "Tabby’s production start command opens the terminal’s app directory in Electron.",
        ["Desktop source","https://github.com/Eugeny/tabby/blob/master/package.json"]]
    ]
  },
  {
    id: "ledger",
    name: "Ledger Wallet",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Formerly Ledger Live.",
    aliases: ["Ledger Live"],
    history: [
      ["", "Ledger’s desktop build starts Electron with the main bundle it compiles using webpack.",
        ["Desktop source","https://github.com/LedgerHQ/ledger-live/blob/develop/apps/ledger-live-desktop/package.json"],
        ["Ledger downloads","https://support.ledger.com/article/4404389606417-zd"]]
    ]
  },
  {
    id: "freetube",
    name: "FreeTube",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A YouTube client written in Vue.",
    history: [
      ["", "FreeTube packages its Vue player with Electron and uses a separate library for the context menu.",
        ["Desktop source","https://github.com/FreeTubeApp/FreeTube/blob/development/package.json"]]
    ]
  },
  {
    id: "cherrystudio",
    name: "Cherry Studio",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The AI tools have a separate build.",
    history: [
      ["", "Cherry Studio builds its agent runtimes before compiling the Electron interface.",
        ["Desktop source","https://github.com/CherryHQ/cherry-studio/blob/main/package.json"]],
      ["2024-09-11", "Cherry Studio developer kangfenmao said a Tauri port would mean replacing Node.js features and libraries the app relied on. He chose to keep Electron.",
        ["Developer reply in Chinese", "https://github.com/CherryHQ/cherry-studio/issues/64#issuecomment-2342964741"]]
    ]
  },
  {
    id: "chatbox",
    name: "Chatbox",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Web and desktop builds share a project.",
    scope: "Tried Tauri, returned to Electron",
    history: [
      ["", "Chatbox builds separate Electron components for the main process, preload scripts and chat window.",
        ["Desktop source","https://github.com/chatboxai/chatbox/blob/main/package.json"]],
      ["2023-07-17", "Chatbox’s Bin Huang explained the return to Electron. Users had reported blank windows after updates, crashes on Windows and slow performance on Ubuntu.",
        ["Maintainer’s account", "https://github.com/chatboxai/chatbox/issues/840#issuecomment-1637297731"]],
      ["2023-03-19", "Chatbox merged a switch from Electron to Tauri.",
        ["Merged change", "https://github.com/chatboxai/chatbox/pull/71"]]
    ]
  },
  {
    id: "altair",
    name: "Altair GraphQL Client",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop edition wraps Altair.",
    history: [
      ["", "Altair maintains an Electron wrapper with its own settings and communication packages.",
        ["Desktop source","https://github.com/altair-graphql/altair/blob/master/packages/altair-electron/package.json"]]
    ]
  },
  {
    id: "jitsi",
    name: "Jitsi Meet",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The video client has its own SDK.",
    history: [
      ["", "Jitsi’s desktop app uses the team’s Electron SDK and opens calls in a bundled Chromium window.",
        ["Desktop source","https://github.com/jitsi/jitsi-meet-electron/blob/master/package.json"]]
    ]
  },
  {
    id: "jupyterlab",
    name: "JupyterLab Desktop",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The notebook gets its own browser.",
    history: [
      ["", "The desktop edition starts JupyterLab in Electron and handles updates through update-electron-app.",
        ["Desktop source","https://github.com/jupyterlab/jupyterlab-desktop/blob/master/package.json"]]
    ]
  },
  {
    id: "antares",
    name: "Antares SQL",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Another SQL editor built in Vue.",
    history: [
      ["", "Antares compiles the main process and its workers separately before packaging the SQL client with Electron.",
        ["Desktop source","https://github.com/antares-sql/antares/blob/develop/package.json"]]
    ]
  },
  {
    id: "mqttx",
    name: "MQTTX",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The MQTT client uses Vue.",
    history: [
      ["", "MQTTX builds its desktop client with the Electron plugin for Vue CLI.",
        ["Desktop source","https://github.com/emqx/MQTTX/blob/main/package.json"]]
    ]
  },
  {
    id: "ytmdesktop",
    name: "YouTube Music Desktop App",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "An unofficial music player.",
    history: [
      ["", "The community client uses Vue and Electron Forge to put YouTube Music in a desktop window.",
        ["Desktop source","https://github.com/ytmdesktop/ytmdesktop/blob/development/package.json"]]
    ]
  },
  {
    id: "kando",
    name: "Kando",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A whole browser for a pie menu.",
    history: [
      ["", "Kando builds its radial launcher with Electron Forge and webpack.",
        ["Desktop source","https://github.com/kando-menu/kando/blob/main/package.json"]]
    ]
  },
  {
    id: "siyuan",
    name: "SiYuan",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The notes app has a desktop build.",
    history: [
      ["", "SiYuan compiles its Electron code separately and starts the result from electron-dist.",
        ["Desktop source","https://github.com/siyuan-note/siyuan/blob/master/app/package.json"]]
    ]
  },
  {
    id: "tropy",
    name: "Tropy",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Research photos in a React interface.",
    history: [
      ["", "Tropy’s Electron app pairs the Sharp image library with a local SQLite database.",
        ["Desktop source","https://github.com/tropy/tropy/blob/main/package.json"]]
    ]
  },
  {
    id: "appium",
    name: "Appium Inspector",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The browser version is a separate build.",
    history: [
      ["", "Appium builds three editions of the inspector, one for browsers, one for Electron and one as a plugin.",
        ["Desktop source","https://github.com/appium/appium-inspector/blob/main/package.json"]]
    ]
  },
  {
    id: "koodo",
    name: "Koodo Reader",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A browser for your books.",
    history: [
      ["", "Koodo Reader runs its React interface in Electron and bundles SQLite for local storage.",
        ["Desktop source","https://github.com/koodo-reader/koodo-reader/blob/dev/package.json"]]
    ]
  },
  {
    id: "gitify",
    name: "Gitify",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Git notifications in the menu bar.",
    history: [
      ["", "Gitify uses electron-menubar and ships desktop packages for Mac, Windows and Linux.",
        ["Desktop source","https://github.com/gitify-app/gitify/blob/main/package.json"]]
    ]
  },
  {
    id: "itch",
    name: "itch.io",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The store ships its own game launcher.",
    history: [
      ["", "The itch desktop app packages its React interface with Electron and talks to the itch.io download tool through butlerd.",
        ["Desktop source","https://github.com/itchio/itch/blob/master/package.json"]]
    ]
  },
  {
    id: "deskreen",
    name: "Deskreen",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "One screen shares, another watches.",
    history: [
      ["", "Deskreen builds the Electron app that shares your screen separately from the viewer.",
        ["Desktop source","https://github.com/pavlobu/deskreen/blob/master/package.json"]]
    ]
  },
  {
    id: "arduino",
    name: "Arduino IDE",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Version 2 uses Eclipse Theia.",
    history: [
      ["", "Arduino’s editor launches through Theia’s generated Electron entry point.",
        ["Desktop source","https://github.com/arduino/arduino-ide/blob/main/electron-app/package.json"]]
    ]
  },
  {
    id: "mullvad",
    name: "Mullvad VPN",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The VPN window is a React app.",
    scope: "Explored Electron alternatives",
    history: [
      ["", "Mullvad builds its desktop controls with React, Vite and Electron.",
        ["Desktop source","https://github.com/mullvad/mullvadvpn-app/blob/main/desktop/packages/mullvad-vpn/package.json"]],
      ["2025-10-16", "Mullvad’s David Göransson said the team was looking into replacements for Electron. He named Tauri as one candidate and listed accessibility, privacy and long-term support among the tradeoffs. He didn’t name a native toolkit.",
        ["Developer reply", "https://github.com/mullvad/mullvadvpn-app/issues/4063#issuecomment-3409407807"]]
    ]
  },
  {
    id: "proton",
    name: "Proton Mail",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Mail and Calendar share the app.",
    history: [
      ["", "Proton ships Mail and Calendar in the same Electron Forge project.",
        ["Desktop source","https://github.com/ProtonMail/WebClients/blob/main/applications/inbox-desktop/package.json"]]
    ]
  },
  {
    id: "lobehub",
    name: "LobeHub",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The chat window has its own shell.",
    scope: "Native Mac context menus",
    history: [
      ["", "LobeHub opens its desktop app through shell/main.js and packages it with Electron Builder.",
        ["Desktop source","https://github.com/lobehub/lobehub/blob/canary/apps/desktop/package.json"]],
      ["2026-07-28", "LobeHub merged native macOS context menus for chats, files and tasks. The app opens them through Electron.",
        ["Merged change", "https://github.com/lobehub/lobehub/pull/17648"]]
    ]
  },
  {
    id: "wordpress",
    name: "WordPress.com",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop client lives in Calypso.",
    history: [
      ["", "Automattic runs the WordPress.com desktop editor in Electron from its Calypso repository.",
        ["Desktop source","https://github.com/Automattic/wp-calypso/blob/trunk/desktop/package.json"]]
    ]
  },
  {
    id: "trilium",
    name: "Trilium Notes",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The notes app uses SQLite.",
    history: [
      ["", "Trilium builds its desktop client with Electron Forge, including a Flatpak edition for Linux.",
        ["Desktop source","https://github.com/TriliumNext/Trilium/blob/main/apps/desktop/package.json"]]
    ]
  },
  {
    id: "cursor",
    name: "Grok Build",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Cursor changed its name.",
    aliases: ["Cursor"],
    history: [
      ["2026-11-30", "Cursor became the Grok Build desktop app. The editor still ships Electron.",
        ["Rename announcement","https://forum.cursor.com/t/cursor-is-now-grok-build/179623"],
        ["Desktop version details","https://forum.cursor.com/t/grok-build-project-task-ids-are-immutable/180805"]],
      ["2026-04-21", "Cursor traced desktop crashes to several places, including the Electron renderers for the editor and agents window.",
        ["Cursor Engineering","https://cursor.com/blog/app-stability"]]
    ]
  },
  {
    id: "docker",
    name: "Docker Desktop",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The dashboard bundles Chromium.",
    history: [
      ["", "Docker’s release notes document a Windows dashboard crash triggered by an Electron environment variable.",
        ["Docker release notes","https://docs.docker.com/desktop/release-notes/"]]
    ]
  },
  {
    id: "canva",
    name: "Canva",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "The desktop design app uses Chromium.",
    history: [
      ["", "Electron’s maintainers list Canva among the companies that use the framework for their desktop products.",
        ["Electron docs","https://www.electronjs.org/docs/latest/why-electron"]]
    ]
  },
  {
    id: "loom",
    name: "Loom",
    aliases: ["Atlassian"],
    platforms: "macOS, Windows",
    status: "moving",
    stack: "Native Mac / Electron",
    scope: "Native on macOS 15+",
    history: [
      ["2026-10-07", "Atlassian rebuilt Loom for macOS 15 and later with Apple’s native frameworks. The team says the app is about 80% smaller. The announcement only covers Mac.",
        ["Mac release","https://www.atlassian.com/blog/loom/all-new-loom-for-mac"],
        ["Atlassian recap","https://www.atlassian.com/blog/loom/2026-in-review"],
        ["Loom Engineering","https://www.atlassian.com/blog/loom/behind-the-scenes-building-loom-for-desktop"]]
    ]
  },
  {
    id: "chatgpt",
    name: "ChatGPT / Codex",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "The new app arrived as a Codex update.",
    aliases: ["Codex","Codex Desktop","OpenAI"],
    history: [
      ["", "On Mac and Windows, updating Codex installs the new ChatGPT desktop app. Both builds use Electron. The Mac app still carries the Codex bundle ID.",
        ["OpenAI","https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app"],
        ["Mac package report","https://github.com/seanthegeek/doubleagent/issues/121"],
        ["Windows package report","https://github.com/openai/codex/issues/67493"]],
      ["2026-11-04", "Jimmy Lai posted a screenshot of a prompt asking for the Codex UI in Rust. Andrew Ambrosino joked that he’d tried it with every new model. Neither announced a native desktop client.",
        ["Lai’s screenshot on X", "https://x.com/feedthejim/status/2118104390024511513"],
        ["Ambrosino’s reply", "https://x.com/ajambrosino/status/2118115815581241374"]],
      ["2026-02-02", "OpenAI launched Codex on Mac first. Romain Huet from the Codex team said they picked Electron to support Windows and Linux too.",
        ["Codex team on HN","https://news.ycombinator.com/item?id=46859673"],
        ["Launch","https://openai.com/index/introducing-the-codex-app/"]]
    ]
  },
  {
    id: "gitkraken",
    name: "GitKraken Desktop",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Electron 44 dropped macOS 12.",
    history: [
      ["2026-12", "GitKraken updated the Git client to Electron 44.11.4 and dropped support for macOS Monterey.",
        ["Release notes","https://help.gitkraken.com/gitkraken-desktop/current/"]]
    ]
  },
  {
    id: "asana",
    name: "Asana",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "Version 2.7.1 dropped 32-bit Windows.",
    history: [
      ["2026-06", "Asana moved its desktop client to Electron 41.1.0 in the same release that dropped 32-bit Windows.",
        ["June release notes","https://forum.asana.com/t/asana-release-notes-june-2026/1147310"],
        ["Electron apps","https://www.electronjs.org/"]]
    ]
  },
  {
    id: "trello",
    name: "Trello",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "Native calendar sign-in. Electron boards.",
    history: [
      ["2026-10-29", "Atlassian traced a one-hour discrepancy in Trello due dates to how Electron handled British Columbia’s new time zone on Windows.",
        ["Atlassian bug report","https://jira.atlassian.com/browse/TRELLO-1918"]],
      ["2025-12-11", "Trello for Mac updated Electron in version 2.15.15. An earlier update added a native sign-in screen for Planner calendars.",
        ["Mac release history","https://apps.apple.com/us/app/trello/id1278508951?mt=12"]]
    ]
  },
  {
    id: "clickup",
    name: "ClickUp",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Your Chrome extensions stay in Chrome.",
    history: [
      ["2026-06-16", "ClickUp’s desktop guide explains why the extensions you use on the web don’t carry over to its Electron app.",
        ["ClickUp desktop guide","https://clickup.com/blog/how-to-use-clickup-desktop-app/"]],
      ["2023-07-21", "ClickUp took a Swift rewrite for Mac off the table. Ivan Kanevski left open the possibility of adding more native components over time.",
        ["ClickUp roadmap reply", "https://feedback.clickup.com/feature-requests/p/native-macos-app-and-design"]]
    ]
  },
  {
    id: "linear",
    name: "Linear",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "One Electron app for Mac and Windows.",
    history: [
      ["2026-09-12", "Asked why Linear uses Electron on desktop, CEO Karri Saarinen said customers had no clear preference between the browser and the app. He wanted both to feel the same. His original post described Linear’s native mobile app.",
        ["Desktop reply", "https://x.com/karrisaarinen/status/2098672181752508717"],
        ["Mobile post", "https://x.com/karrisaarinen/status/2098626352752836817"]],
      ["2025-03-17", "Saarinen said customers like sharing links and opening Linear in a browser. The team would still have to maintain the web app alongside a native client for each operating system.",
        ["Saarinen on X", "https://x.com/karrisaarinen/status/1901717692257816650"]],
      ["2024-03-28", "Linear designed one navigation bar for its Electron apps on Mac and Windows. On the web, it hides the buttons the browser already provides.",
        ["Linear design team","https://linear.app/now/how-we-redesigned-the-linear-ui"]],
      ["2022-12-08", "A user asked about a native Mac app. Linear said it had no news to share.",
        ["Linear on X", "https://x.com/linear/status/1600827845122498560"]],
      ["2019-04-26", "Linear launched its Mac client by wrapping the React app in Electron. That gave it a Dock badge and desktop notifications.",
        ["Linear launch","https://linear.app/changelog/2019-04-25-linear-desktop-app"],
        ["macOS app tracker","https://avarayr.github.io/shamelectron/"]]
    ]
  },
  {
    id: "postman",
    name: "Postman",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The Linux updater was a custom job.",
    scope: "Tested system webviews in 2022",
    history: [
      ["", "Postman built its own Linux updater for version 6.1 to give Linux users the same update flow as Mac and Windows users.",
        ["Postman Engineering","https://blog.postman.com/spotlight-on-engineering-samvelraja-sakthivel/"],
        ["Electron apps","https://www.electronjs.org/"]],
      ["2022-09-16", "Postman engineer Juan Cruz Viotti said his team was comparing system webviews with Chromium inside Postman. Switching to Tauri would have meant porting a large JavaScript process to Rust.",
        ["Desktop team on GitHub", "https://github.com/postmanlabs/postman-app-support/issues/11274#issuecomment-1249380510"]]
    ]
  },
  {
    id: "azurestorage",
    name: "Azure Storage Explorer",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Microsoft ships Electron alongside AzCopy.",
    history: [
      ["2026-12-15", "Microsoft updated Storage Explorer 1.48 to Electron 45 and AzCopy 10.34.2.",
        ["Microsoft release notes","https://github.com/microsoft/AzureStorageExplorer/releases/tag/v1.48.0"]],
      ["2026-08-31", "Storage Explorer 1.46 updated the interface to Electron 43 and the transfer tool to AzCopy 10.32.7.",
        ["Microsoft release notes","https://github.com/microsoft/AzureStorageExplorer/releases/tag/v1.46.0"]]
    ]
  },
  {
    id: "splice",
    name: "Splice",
    platforms: "macOS, Windows",
    status: "still",
    stack: "Electron",
    note: "The sample browser runs in a browser.",
    history: [
      ["", "The Electron app lets you audition sounds and drag samples straight into your recording software.",
        ["Splice desktop","https://splice.com/download"],
        ["Electron apps","https://www.electronjs.org/"]]
    ]
  },
  {
    id: "dropbox",
    name: "Dropbox",
    platforms: "macOS",
    status: "still",
    stack: "Electron",
    note: "The desktop interface uses Electron.",
    history: [
      ["", "Electron lists Dropbox as a desktop user. The Mac app also appears in the tracker for Electron’s graphics bug on macOS Tahoe.",
        ["Electron apps","https://www.electronjs.org/"],
        ["macOS app tracker","https://avarayr.github.io/shamelectron/"]],
      ["2026-12-19", "Former Dropbox engineer Alex Kritchevsky recalled an internal debate about separate native clients. His team pushed to move more of the interface to Electron because maintaining the old Qt and Cocoa code was taking too long.",
        ["Former engineer on HN", "https://news.ycombinator.com/item?id=50961415"]],
      ["2026-11-05", "Dropbox engineers described how the new desktop app reuses React components and embeds entire pages from dropbox.com in Electron.",
        ["Dropbox engineering", "https://dropbox.tech/machine-learning/how-aiassisted-development-helped-us-build-the-new-dropbox-experience"]]
    ]
  },
  {
    id: "positron",
    name: "Positron",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "A second Electron IDE from Posit.",
    history: [
      ["", "Positron specifies Electron as its runtime and runs the editor’s end-to-end tests against it.",
        ["Editor source","https://github.com/posit-dev/positron/blob/main/package.json"]]
    ]
  },
  {
    id: "wpstudio",
    name: "WordPress Studio",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "Separate from the WordPress.com app.",
    history: [
      ["", "Automattic packages its local WordPress development app with Electron Forge for Intel and ARM computers.",
        ["Studio source","https://github.com/Automattic/studio/blob/trunk/apps/studio/package.json"]]
    ]
  },
  {
    id: "fastmail",
    name: "Fastmail",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop inbox runs on Electron 43.",
    history: [
      ["", "Fastmail warns that moving to Electron 44 will raise the minimum Mac version from Monterey to Ventura.",
        ["Fastmail support","https://www.fastmail.com/help/setup/account-setup-basics/the-fastmail-desktop-app/"]]
    ]
  },
  {
    id: "plexamp",
    name: "Plexamp",
    company: "Plex",
    platforms: "macOS, Windows, Linux",
    status: "left",
    replacement: "webview",
    stack: "Tauri",
    note: "Plex moved the music player to the system webview.",
    history: [
      ["2026-12-16", "Plex released Plexamp 4.75.0 on the stable desktop channel.",
        ["Stable release","https://forums.plex.tv/t/plexamp-release-notes/221280/198"]],
      ["2026-09-01", "Plex announced the move from Electron to Tauri in Plexamp 4.50.3. The music player now uses the web engine that comes with the operating system.",
        ["Plexamp team","https://forums.plex.tv/t/plexamp-v4-50-3-ready-or-not/942338/1"]],
      ["2026-04-13", "Plexamp 4.13.1 upgraded Electron to 41 and fixed a Linux bug that left the player silent until you switched audio outputs.",
        ["Plexamp release notes","https://forums.plex.tv/t/plexamp-release-notes/221280/85"]]
    ]
  },
  {
    id: "kirocrew",
    name: "Kiro Crew",
    platforms: "macOS, Windows, Linux",
    status: "still",
    stack: "Electron",
    note: "The desktop agent bundles its runtime.",
    history: [
      ["", "Kiro packages the Crew agent in Electron so you can install the app without setting up Python or npm.",
        ["Kiro Crew","https://kiro.dev/crew/"]]
    ]
  }
];
