import popularity, { weightForRank } from "./popularity.mjs";
import migrations from "./migrations.mjs";
import desktopApps from "./desktop.mjs";
import manifests from "./manifests.mjs";

// A date here marks a release or a public report. Leave it blank for a current source check.
export const checked = "2026-12-21";
const desktop = "macOS, Windows, Linux";
const both = "macOS, Windows";
const electron = ["Electron docs", "https://www.electronjs.org/docs/latest/why-electron"];

export const statuses = {
  still: "Still Electron",
  moving: "Migrating",
  native: "Went native",
  left: "Other exits"
};

const featured = [
  {
    id: "screenstudio", name: "Screen Studio", platforms: "macOS", status: "moving",
    stack: "Electron → Swift", plan: {stage: "Public beta", date: "2026-12-09"},
    history: [
      ["2026-12-09", "Adam Pietrasiak announced a Swift rewrite of Screen Studio. He says the app shrank from 984 MB to 274 MB. The native beta requires Apple silicon and macOS 27 or later. The regular download still offers version 4.",
        ["Founder on X", "https://x.com/pie6k/status/2130614104985624901"],
        ["Swift beta", "https://screen.studio/native"],
        ["Regular download", "https://screen.studio/download"]]
    ]
  },
  {
    id: "wappler", name: "Wappler", platforms: desktop, status: "moving", stack: "Electron → GPUI",
    plan: {stage: "In development", date: "2026-11-13"},
    history: [
      ["2026-11-13", "Wappler 7 uses Electron. The team is rewriting the editor in Rust and GPUI for version 8. In November, George Petrov said they were making internal builds twice a week for Mac, Windows and Linux.",
        ["Developer update", "https://community.wappler.io/t/upcoming-wappler-8-five-things-i-cant-wait-to-show-you/68456"],
        ["Rewrite announcement", "https://community.wappler.io/t/upcoming-wappler-8-goes-fully-native-with-rust/68276"]]
    ]
  },
  {
    id: "signet", name: "Signet", platforms: desktop, status: "still", stack: "Electron",
    plan: {stage: "Proposed", date: "2026-11-17"}, note: "Rune proposal",
    history: [
      ["2026-11-17", "A Signet collaborator proposed replacing the Electron interface and the web dashboard with a shared Rust UI built in Rune. The team hasn’t committed to a release.",
        ["Contributor proposal", "https://github.com/Signet-AI/signetai/issues/2248"],
        ["Desktop dependencies", "https://github.com/Signet-AI/signetai/blob/v1.0.1/surfaces/desktop/package.json"]]
    ]
  },
  {
    id: "orc", name: "ORC", platforms: desktop, status: "still", stack: "Electron",
    plan: {stage: "Prototype", date: "2026-12-18"}, note: "Rust and Rune",
    history: [
      ["2026-12-20", "ORC 0.1.88 still ships Electron 45.",
        ["Desktop build", "https://github.com/niradler/orc/blob/v0.1.88/packages/desktop/package.json"],
        ["Release", "https://github.com/niradler/orc/releases/tag/v0.1.88"]],
      ["2026-12-18", "ORC’s maintainer picked Rune for a prototype and tested it on Windows. A wider port depends on how well it handles the tray, updates and other desktop features.",
        ["Maintainer’s plan and tests", "https://github.com/niradler/orc/issues/886"],
        ["Version 0.1.86", "https://github.com/niradler/orc/blob/v0.1.86/packages/desktop/package.json"]]
    ]
  },
  {
    id: "blueprint", name: "Blueprint", platforms: "macOS, Linux", status: "still", stack: "Electron",
    plan: {stage: "On hold", date: "2026-12-12"}, note: "GPUI trial",
    history: [
      ["2026-12-12", "Blueprint’s maintainer built a GPUI copy of the terminal window to compare it with Electron. The maintainer put the decision on hold until after 1.0.",
        ["Decision", "https://github.com/karsanda/blueprint/issues/101#issuecomment-7646328970"],
        ["Prototype", "https://github.com/karsanda/blueprint/issues/101"],
        ["Version 0.4.0", "https://github.com/karsanda/blueprint/blob/v0.4.0/package.json"]]
    ]
  },
  {
    id: "yara", name: "YARA", company: "FreeTAKTeam", platforms: desktop, status: "moving", stack: "Electron → Rune",
    plan: {stage: "Public beta", date: "2026-12-21"},
    history: [
      ["2026-12-21", "YARA’s third Rune beta adds topic subscriptions on Mac, Windows and Linux. The team still maintains the Electron app on its main branch.",
        ["YARA 2 beta 3", "https://github.com/FreeTAKTeam/YARA/releases/tag/v2.0.0-beta.3"],
        ["Rune dependency", "https://github.com/FreeTAKTeam/YARA/blob/v2.0.0-beta.3/native/yara-rune/Cargo.toml"]],
      ["2026-12-08", "YARA’s second beta uses Rune to draw the chat interface on Linux, Windows and Mac.",
        ["YARA 2 beta", "https://github.com/FreeTAKTeam/YARA/releases/tag/v2.0.0-beta.2"],
        ["Rune dependency", "https://github.com/FreeTAKTeam/YARA/blob/v2.0.0-beta.2/native/yara-rune/Cargo.toml"],
        ["YARA 1 source", "https://github.com/FreeTAKTeam/YARA/blob/main/package.json"]]
    ]
  },
  {
    id: "grace", name: "Grace", platforms: "Windows", status: "moving", stack: "Electron → GPUI",
    plan: {stage: "In development", date: "2026-12-12"},
    history: [
      ["2026-12-12", "The author of this Windows test runner documented the move to GPUI in November. Work on clipboard support followed in December. The last downloadable release candidate uses Electron.",
        ["Clipboard work", "https://github.com/hpagniez/grace/commit/2402c356af57904c25c310c6587d47ffd70d11dd"],
        ["Migration guide", "https://github.com/hpagniez/grace/commit/0279c991be74f228e9a72d653f7d5931cfa0a08b"],
        ["Release candidate", "https://github.com/hpagniez/grace/blob/v1.0.0-rc.9/package.json"]]
    ]
  },
  {
    id: "drift", name: "Drift", platforms: desktop, status: "moving", stack: "Electron → GPUI",
    plan: {stage: "In development", date: "2026-11-13"},
    history: [
      ["2026-11-13", "Drift’s developer replaced the music player’s Electron code with a Rust app using svelte-gpui. The developer can build a Linux package locally. The public release process still targets Electron.",
        ["Packaging work", "https://github.com/Letsmoe/drift/issues/26"],
        ["Port", "https://github.com/Letsmoe/drift/issues/24"],
        ["Last release", "https://github.com/Letsmoe/drift/releases/tag/v0.0.1"]]
    ]
  },
  {
    id: "pond", name: "Pond", platforms: desktop, status: "still", stack: "Electron",
    note: "GPUI evaluation",
    history: [
      ["2026-12-09", "Pond’s developers compared the Electron grid with a GPUI prototype using 10,000 and 50,000 saved items. They recommended keeping Electron for now.",
        ["Benchmark decision", "https://github.com/raphaelsalaja/pond/commit/25c85092ea0a8d44e9b1e1203b1966a59acbacc7"],
        ["Prototype request", "https://github.com/raphaelsalaja/pond/issues/1041"],
        ["Version 2.12.2", "https://github.com/raphaelsalaja/pond/blob/v2.12.2/apps/desktop/package.json"]]
    ]
  },
  {
    id: "timodesk", name: "TimoDesk", platforms: desktop, status: "moving", stack: "SwiftUI / WPF / Electron",
    scope: "Native on Mac and Windows", note: "The Linux tracker still uses Electron.",
    history: [
      ["2026-07-16", "TimoDesk used to ship one Electron time tracker for all three desktops. Version 2 moved the Mac app to SwiftUI and the Windows app to WPF. Linux kept Electron.",
        ["Release history", "https://timodesk.com/release"],
        ["Developer’s account", "https://dev.to/timodesk/a-timer-is-not-a-clock-what-we-learned-building-a-time-tracker-for-windows-mac-and-linux-18f9"]]
    ]
  },
  {
    id: "fluxzy", name: "Fluxzy Desktop", platforms: desktop, status: "left", replacement: "webview",
    stack: "Tauri", note: "An HTTP debugger built with Angular.",
    history: [
      ["2025-12", "Fluxzy Desktop 2 moved from Electron to Tauri. The team kept Angular and .NET. On Windows the installer went from about 190 MB to 55 MB.",
        ["Five months later", "https://www.fluxzy.io/resources/blogs/electron-to-tauri-migration-fluxzy-desktop"]]
    ]
  },
  {
    id: "douyin", name: "Douyin", company: "ByteDance", aliases: ["抖音"], platforms: "Windows", status: "moving",
    stack: "Electron → Lynxtron", scope: "Startup screen only", note: "The first screen loads with Lynxtron.",
    history: [
      ["2026-12-17", "Douyin now uses Lynxtron at startup on Windows. At the 90th percentile, the wait for the first feed after a cold start fell from 19 seconds to 10.8. The team hasn’t confirmed a switch for the rest of the app.",
        ["Lynx team", "https://lynxjs.org/next/blog/lynxtron"]]
    ]
  },
  {
    id: "unityhub", name: "Unity Hub", platforms: desktop, status: "left", replacement: "native",
    stack: "Rust + GPUI", note: "Unity’s project launcher uses the same UI library as Zed.",
    history: [
      ["2026-11-13", "Unity Hub 4 replaced the Electron launcher with Rust and GPUI. Unity measured about ten times faster startup. On Windows the download went from 248 MB to 58 MB.",
        ["Unity release notes", "https://unity.com/unity-hub/release-notes"],
        ["Launch figures", "https://discussions.unity.com/t/now-available-unity-hub-4-0-0/1741866"],
        ["Developer on GPUI", "https://discussions.unity.com/t/now-available-unity-hub-4-0-beta/1739331/11"]]
    ]
  },
  {
    id: "longbridge", name: "Longbridge Pro", platforms: desktop, status: "left", replacement: "native",
    stack: "Rust + GPUI", note: "Desktop trading app.",
    history: [
      ["2026-10-13", "Longbridge released version 1.0 of its trading app for Mac, Windows and Linux. While replacing Electron, the team built a set of reusable controls for GPUI and published them as open source.",
        ["Longbridge releases", "https://longbridge.com/changelog/longbridge-pro"],
        ["Zed interview", "https://zed.dev/blog/community-champion-jason-lee"],
        ["GPUI Kit", "https://github.com/longbridge/gpui-kit"]]
    ]
  },
  {
    id: "flipper", name: "Flipper", company: "Meta", aliases: ["Facebook"], platforms: desktop,
    status: "left", replacement: "other", stack: "Browser", note: "Meta’s mobile debugger. Archived in 2026.",
    history: [
      ["2026-10-26", "Meta archived Flipper. The last release runs a local server and opens the debugger in your browser.",
        ["Final release", "https://github.com/meta/flipper/releases/tag/v0.273.1"], ["Archive", "https://github.com/meta/flipper"]],
      ["2023-11-16", "Flipper 0.239.0 was the last release with an Electron desktop app.",
        ["Last Electron build", "https://github.com/meta/flipper/releases/tag/v0.239.0"],
        ["Migration notes", "https://github.com/meta/flipper/blob/main/README.md"]]
    ]
  },
  {
    id: "discord", name: "Discord", platforms: desktop, status: "moving",
    stack: "Electron → GPUI", note: "Phoenix is in early access.",
    plan: {stage: "Early access", date: "2026-12-15"},
    history: [
      ["2026-12-15", "Discord says Phoenix, its Rust and GPUI rewrite, will be a free update for everyone. For now, Nitro members can opt in on Mac, Windows and Linux. Discord hasn’t set a rollout date.",
        ["Discord support", "https://support.discord.com/hc/en-us/articles/45653406599575-How-to-Try-Discord-Phoenix-with-Nitro-Early-Access"],
        ["Patch notes", "https://discord.com/blog/discord-patch-notes-december-14-2026"],
        ["GPUI team", "https://zed.dev/blog/this-month-in-gpui-2026-11"]],
      ["2026-12-10", "Discord opened Phoenix to Nitro members. The default client still uses Electron.",
        ["Patch notes", "https://discord.com/blog/discord-patch-notes-december-14-2026"]],
      ["2026-09-08", "The desktop client moved to Electron 42.",
        ["Discord", "https://discord.com/blog/discord-patch-notes-september-8-2026"]]
    ]
  },
  {
    id: "notion", name: "Notion", platforms: both, status: "still",
    stack: "Electron", note: "The SwiftUI rewrite was on mobile.",
    scope: "Native recording, Electron UI",
    history: [
      ["2026-12-15", "Notion 7.48.0 for Mac shipped with Electron 45.3.1.",
        ["Mac build", "https://desktopinsights.com/apps/notion?platform=macos"]],
      ["2026-11-04", "Notion CEO Ivan Zhao said a fully native mobile app was coming soon. He didn’t mention desktop.",
        ["Zhao on X", "https://x.com/ivanhzhao/status/2118039895981887491"]],
      ["2026-10-28", "Notion rebuilt Home, then Search, in SwiftUI on iPhone and iPad. Its mobile lead said the app launched at least twice as fast. The Mac and Windows apps still use Electron.",
        ["Apple interview", "https://developer.apple.com/news/?id=tejokjnx"], electron],
      ["2026-03-25", "Notion engineer Jake Teton-Landis said the desktop team wrote native code to record microphone audio for Meeting Notes. It also uses native SQLite bindings. Electron still draws the interface.",
        ["Notion engineer on HN", "https://news.ycombinator.com/item?id=47516530"],
        ["How the cache works", "https://news.ycombinator.com/item?id=40989990"]],
      ["2026-01-20", "Notion reported that pages opened 27% faster on Windows and 11% faster on Mac. The team measured opening a page inside the app.",
        ["Notion release notes", "https://www.notion.com/releases/2026-01-20"]],
      ["2025-10-13", "Notion credited local caching and native optimizations for some of the desktop app’s speed.",
        ["Notion on X", "https://x.com/NotionHQ/status/1977838011795513524"]],
      ["2024-05-01", "On Android, Home began loading from a saved copy of the account and workspace while the session started. Notion measured about a 30% improvement in the first render.",
        ["Notion Engineering", "https://www.notion.com/blog/notion-on-android-is-now-more-than-twice-as-fast-to-launch"]],
      ["2021-04-21", "On desktop, Notion replaced IndexedDB with SQLite. Notion reported 50% faster initial page loads for most users. It didn’t measure app launch time in that test.",
        ["Notion Engineering", "https://www.notion.com/blog/faster-page-load-navigation"]],
      ["2019-03-07", "Asked to drop Electron, Notion replied, “We hope to have a native Mac app in the future.” The team offered to count the request as a vote.",
        ["Notion on X", "https://x.com/NotionHQ/status/1103462922196414464"],
        ["Original request", "https://x.com/gueriza/status/1103155706717458432"]]
    ]
  },
  {
    id: "teams", replacement: "webview", name: "Microsoft Teams", platforms: both, status: "left",
    stack: "WebView2", note: "WebView2 on Mac and Windows.",
    history: [
      ["", "Teams uses WebView2 on both platforms. Windows updates the runtime automatically. On Mac, Teams handles the updates.",
        ["Microsoft Learn", "https://learn.microsoft.com/en-us/microsoftteams/teams-client-update"]],
      ["2023-10-05", "Microsoft released the new Teams for Mac and Windows. The main interface is still a web app.",
        ["Microsoft launch", "https://techcommunity.microsoft.com/blog/microsoftteamsblog/announcing-general-availability-of-the-new-microsoft-teams-app-for-windows-and-m/3934603"]],
      ["2023-04-25", "Microsoft explained the switch from Electron to WebView2. Both use Chromium, but the Windows runtime updates independently of Teams.",
        ["Architecture notes", "https://techcommunity.microsoft.com/blog/microsoftteamsblog/what%E2%80%99s-new-for-security-in-the-new-microsoft-teams/3804261"]]
    ]
  },
  {
    id: "slack", name: "Slack", platforms: desktop, status: "still",
    stack: "Electron", note: "Workspaces share a renderer now.",
    history: [
      ["2026-12-08", "Slack 4.53.304 shipped with Electron 45.6.0. Mac and Windows got it on December 7. Linux followed a day later.",
        ["Runtime versions", "https://gist.github.com/felixrieseberg/7f3e89bb7b00418fb6d9c474774eba5a"],
        ["Mac", "https://slack.com/release-notes/mac"], ["Windows", "https://slack.com/release-notes/windows"], ["Linux", "https://slack.com/release-notes/linux"]],
      ["2024-08-09", "Anaïs Betts, who moved Slack for Mac off the system webview, said bugs in older versions of Safari had helped drive the switch to Electron.",
        ["Betts on HN", "https://news.ycombinator.com/item?id=41204802"],
        ["Original Mac port", "https://news.ycombinator.com/item?id=18763449"]],
      ["2020-06-25", "Slack said it had no plans to leave Electron at the time. A month later it gave the same answer about a native app.",
        ["Slack on Electron", "https://x.com/SlackHQ/status/1276288061756911616"],
        ["Slack on native apps", "https://x.com/SlackHQ/status/1288962989043974144"]],
      ["2019-07-22", "Slack used to run a whole copy of its web client for each workspace. Its rewrite let workspaces share a process. Slack reported 33% faster launches and up to 50% less memory use.",
        ["Slack Engineering", "https://slack.engineering/rebuilding-slack-on-the-desktop/"],
        ["Slack’s measurements", "https://slack.com/blog/productivity/introducing-a-more-efficient-slack-desktop-experience"], electron],
      ["2014-04-18", "Before the Mac app used Electron, Slack said it might build a fully native version someday. The team kept the webview because it let them ship faster.",
        ["Slack on X", "https://x.com/SlackHQ/status/457280204973813760"]]
    ]
  },
  {
    id: "opencode", replacement: "native", name: "OpenCode", platforms: desktop, status: "left",
    stack: "Rust + Rune", note: "Tauri to Electron to Rune in seven months.",
    history: [
      ["2026-12-17", "Desktop 2.6 replaced the Electron and SolidJS client with Rust and Rune. Chromium stays out of startup. There’s still an optional browser inside the app.",
        ["OpenCode 2.6", "https://opencode.ai/changelog/v2.6.0"]],
      ["2026-05-05", "The team removed the Tauri client and made Electron the sole desktop implementation.",
        ["Merged change", "https://github.com/anomalyco/opencode/pull/25822"]]
    ]
  },
  {
    id: "1password", name: "1Password", platforms: desktop, status: "still",
    stack: "Electron + Rust", note: "Rust underneath, Electron on top.",
    scope: "SwiftUI version shelved",
    history: [
      ["2026-11-24", "1Password 8.12.48 for Linux upgraded to Electron 43.8.7.",
        ["Linux release notes", "https://releases.1password.com/linux/stable/"]],
      ["2022-05-03", "1Password 8 shipped on Mac with a shared Rust core and an Electron interface.",
        ["Mac launch", "https://1password.com/blog/1password-8-for-mac"], ["Mac release notes", "https://releases.1password.com/mac/stable/"],
        ["Windows and Linux", "https://www.1password.community/1password-at-home-31/new-version-of-windows-application-19464"]],
      ["2021-08-12", "The team had a SwiftUI version in the works. It shelved that one so the same desktop client could cover older macOS releases.",
        ["1Password Engineering", "https://1password.com/blog/1password-8-the-story-so-far"]],
      ["2021-05-19", "Co-founder Dave Teare said Sciter and Tauri looked interesting for a future review. At the time he was happy with Electron and Rust.",
        ["Dave Teare on HN", "https://news.ycombinator.com/item?id=27215275"]]
    ]
  },
  {
    id: "whatsapp", company: "Meta", replacement: "native webview", name: "WhatsApp", platforms: both, status: "left",
    stack: "Catalyst / WebView2", note: "Mac went native. Windows went back to web.",
    scope: "Native on Mac, web on Windows",
    history: [
      ["2026-11-02", "A follow-up test found WhatsApp Web still running inside WebView2 on Windows. The Mac app uses Catalyst.",
        ["Windows retest", "https://www.windowslatest.com/2026/11/02/i-uninstalled-windows-11s-worst-app-the-2gb-ram-eating-whatsapp-and-the-website-does-the-job-with-less-while-mac-users-still-get-a-native-app/"],
        ["Current builds", "https://wabetainfo.com/download/"]],
      ["2025-11-12", "Windows Latest found the Windows build running WhatsApp Web in WebView2. That replaced the native UWP app, which had itself replaced Electron.",
        ["Windows Latest", "https://www.windowslatest.com/2025/11/12/meta-just-killed-native-whatsapp-on-windows-11-now-it-opens-webview-uses-1gb-ram-all-the-time/"]],
      ["2023-08-29", "WhatsApp released its new native Mac app. The old Electron client had run through Rosetta on Apple silicon.",
        ["WhatsApp", "https://blog.whatsapp.com/new-whatsapp-app-for-mac-now-with-group-calling"],
        ["MacRumors", "https://www.macrumors.com/2023/01/23/whatsapp-beta-apple-silicon-mac/"]],
      ["2023-06-27", "WhatsApp retired its Electron client on Windows and directed users to the native UWP app.",
        ["Windows shutdown", "https://wabetainfo.com/whatsapp-desktop-built-with-the-electron-framework-officially-reaches-end-of-life-stage/"]]
    ]
  },
  {
    id: "vscode", aliases: ["VS Code", "vscode", "Microsoft"], name: "Visual Studio Code", platforms: desktop, status: "still",
    stack: "Electron", note: "The desktop editor uses Chromium.",
    scope: "Testing a Rust editor renderer",
    history: [
      ["", "Microsoft documents how VS Code uses Chromium’s network stack. You can also read the code that opens the editor’s Electron windows.",
        ["VS Code docs", "https://code.visualstudio.com/docs/setup/network"],
        ["Window code", "https://github.com/microsoft/vscode/blob/main/src/vs/code/electron-main/app.ts"]],
      ["2026-12-16", "Microsoft is testing a Rust and WebAssembly renderer that draws parts of the editor with WebGPU. It runs inside VS Code. Maintainer deepak1556 ruled out a separate Rust rewrite.",
        ["Renderer update", "https://github.com/microsoft/vscode/issues/353654#issuecomment-7757714534"]],
      ["2022-12-21", "The desktop team was following Flutter, Tauri and WebView2. It hadn’t started evaluating a move off Electron.",
        ["Runtime discussion", "https://github.com/microsoft/vscode/issues/118308#issuecomment-1362215823"]]
    ]
  },
  {
    id: "ray", company: "Spatie", replacement: "native", name: "Ray", platforms: desktop, status: "left",
    stack: "Rust + GPUI", note: "Ray 4 cut idle memory by about 75%.",
    history: [
      ["2026-11-24", "Ray 3 ran on Electron. Spatie rebuilt the debugger in Rust with GPUI. The team puts idle memory at about a quarter of the old figure and the download at about a fifth.",
        ["Introducing Ray 4", "https://myray.app/blog/introducing-ray-4"]]
    ]
  },
  {
    id: "ytdlp", name: "yt-dlp GUI", platforms: both, status: "still",
    stack: "Electron", note: "Tried Tauri. Came back 16 days later.",
    history: [
      ["2026-02-01", "Tomakura switched back to Electron in 1.3.1, citing stability problems. The universal Mac disk image grew to 212.5 MB.",
        ["Version 1.3.1", "https://github.com/tomakura/yt-dlp-gui/releases/tag/v1.3.1"]],
      ["2026-01-16", "Version 1.3.0 moved from Electron to Tauri. The universal Mac download fell from 209.9 MB to 17.9 MB.",
        ["Before", "https://github.com/tomakura/yt-dlp-gui/releases/tag/v1.2.0"], ["After", "https://github.com/tomakura/yt-dlp-gui/releases/tag/v1.3.0"]]
    ]
  },
  {
    id: "figma", name: "Figma", platforms: both, status: "still",
    stack: "Electron", note: "Figma helped build Electron’s BrowserView.",
    history: [
      ["2026-12-18", "The Apple silicon build of Figma 126.13.7 includes Electron 45.8.0.",
        ["Mac build", "https://desktopinsights.com/apps/figma?platform=macos"]],
      ["2025-06-18", "Rasmus Andersson recalled that a handful of testers got an early Mac app built with the Chromium Embedded Framework. Figma later replaced it with Electron.",
        ["Andersson on X", "https://x.com/rsms/status/1935392175124324697"],
        ["How he built the prototype", "https://rsms.me/work/figma/"]],
      ["2021-10-19", "Rasmus Andersson said the team built Figma’s renderer as a native Mac app to debug it in Xcode. The main app runs the same C++ code as WebAssembly.",
        ["Andersson on X", "https://x.com/rsms/status/1450492256683655170"],
        ["Figma Engineering", "https://www.figma.com/blog/figma-rendering-powered-by-webgpu/"]],
      ["2021-05-24", "Figma released a Mac build that ran directly on Apple silicon. The interface still ran in Electron.",
        ["Mac release", "https://x.com/figma/status/1396861380506968070"],
        ["Desktop docs", "https://developers.figma.com/docs/plugins/oauth-with-plugins/"]],
      ["2021-02-02", "In a reply about M1 Macs, Figma said it was looking into a “native desktop option.” Eight days later the team described its plan to upgrade Electron for M1 support.",
        ["Figma on M1 Macs", "https://x.com/figma/status/1356436992461066241"],
        ["Figma on Electron", "https://x.com/figma/status/1359563381016002562"]],
      ["2017-06-29", "Figma worked with Electron’s maintainers on a way to embed web apps using the operating system’s window hierarchy. Its plugin docs still identify the desktop client as an Electron app.",
        ["Figma Engineering", "https://www.figma.com/blog/introducing-browserview-for-electron/"],
        ["Plugin docs", "https://developers.figma.com/docs/plugins/oauth-with-plugins/"]]
    ]
  },
  {
    id: "delta", name: "Delta Chat", platforms: desktop, status: "moving",
    stack: "Electron → Tauri", scope: "Experimental webview", note: "The Tauri build is experimental.",
    history: [
      ["2026-11-19", "Delta Chat Desktop 2.69.1 updated Electron to version 45. The experimental Tauri client now lives in a separate repository.",
        ["Desktop release", "https://github.com/deltachat/deltachat-desktop/releases/tag/v2.69.1"],
        ["Tauri project", "https://github.com/deltachat/deltachat-tauri"]],
      ["2025-05-22", "The project showed the desktop interface running in Firefox as part of its Tauri port. The repository still lists Electron as the default desktop app.",
        ["Developer post", "https://delta.chat/en/2025-05-22-browser-edition"], ["Current builds", "https://github.com/deltachat/deltachat-desktop"]]
    ]
  },
  {
    id: "beaver", replacement: "webview", name: "Beaver Notes", platforms: desktop, status: "left",
    stack: "Tauri", note: "The Mac download shrank by 173 MB.",
    history: [
      ["2026-11-27", "Beaver Notes 5 moved from Electron to Tauri. Compare the universal Mac disk images below. Version 4.4 weighed 198.2 MB. Version 5 came in at 24.8 MB.",
        ["Version 4.4", "https://github.com/Beaver-Notes/Beaver-Notes/releases/tag/4.4.0"],
        ["Version 5", "https://github.com/Beaver-Notes/Beaver-Notes/releases/tag/v5.0.0"]]
    ]
  },
  {
    id: "github", name: "GitHub Desktop", platforms: both, status: "still",
    stack: "Electron", note: "Two desktop clients became one.",
    scope: "Native rewrite off the roadmap",
    history: [
      ["2026-12-09", "GitHub Desktop maintainer Markus Olsson said the team had revisited Tauri after its beta and had no plans to switch.",
        ["Maintainer reply", "https://github.com/desktop/desktop/issues/23319#issuecomment-7546982476"]],
      ["2026-08-31", "Sergio Padrino said GitHub had already replaced its separate Mac and Windows apps with one Electron codebase. A return to native clients was off the roadmap.",
        ["Native client request", "https://github.com/desktop/desktop/issues/22781#issuecomment-5480459143"]],
      ["2017-09", "GitHub shipped version 1.0 of its shared Electron client. Within six months it had more users than the classic Windows and Mac apps put together.",
        ["GitHub retrospective", "https://github.blog/news-insights/everyones-moving-to-github-desktop/"],
        ["Current source", "https://github.com/desktop/desktop/blob/development/package.json"]]
    ]
  },
  {
    id: "opentype", replacement: "native", name: "OpenType", platforms: "macOS", status: "left",
    stack: "AppKit + SwiftUI", note: "A 3.5 MB dictation app for the menu bar.",
    history: [
      ["2026-03-24", "OpenType 0.4 replaced Electron with a Swift menu bar app. Its disk image was 3.5 MB. The previous release offered two Mac downloads at 112.2 and 119.6 MB.",
        ["Version 0.3.5", "https://github.com/G3niusYukki/OpenType/releases/tag/v0.3.5"],
        ["Version 0.4", "https://github.com/G3niusYukki/OpenType/releases/tag/v0.4.0"]]
    ]
  },
  {
    id: "obsidian", name: "Obsidian", platforms: desktop, status: "still",
    stack: "Electron", note: "The installer supplies the browser.",
    history: [
      ["2026-12-02", "Obsidian’s new native interface arrived on phones. The November desktop installer still shipped Electron. CEO Steph Ango credits local files and offline access for much of the app’s speed.",
        ["Phone release", "https://obsidian.md/changelog/2026-12-02-mobile-v1.16.0/"],
        ["Desktop installer", "https://obsidian.md/changelog/2026-11-12-desktop-v1.15.1/"],
        ["Ango on X", "https://x.com/kepano/status/2122360935335735685"]],
      ["2026-10-22", "Obsidian Desktop 1.14.5 updated Electron to 43.8.3. Obsidian ships the runtime through its installer, separately from the usual in-app updates.",
        ["Version 1.14.5", "https://obsidian.md/changelog/2026-10-22-desktop-v1.14.5/"],
        ["Installer notes", "https://obsidian.md/changelog/2026-10-05-desktop-v1.14.4/"]],
      ["2022-07-27", "While working on Obsidian’s new theme, Steph Ango said the team would keep Electron. It had added native menus, fonts and scrollbars in version 0.15.",
        ["Ango on HN", "https://news.ycombinator.com/item?id=32253636"]]
    ]
  },
  {
    id: "xbox", company: "Microsoft", replacement: "native", name: "Xbox", platforms: "Windows", status: "left",
    stack: "React Native", note: "Insiders can try a Rust build.",
    history: [
      ["2026-12-14", "Xbox Insiders can try a new PC app built with Rust and GPUI. The regular app already left Electron in 2020.",
        ["Announcement", "https://x.com/asha_shar/status/2132591019980124628"],
        ["Xbox Labs", "https://labs.xbox.com/xbox-pc-app/"],
        ["GPUI in the preview", "https://www.windowslatest.com/2026/12/16/even-microsofts-own-engineers-are-skipping-windows-11s-winui-as-its-rebuilt-xbox-app-uses-rust-and-gpui-instead-and-boots-in-under-two-seconds/"]],
      ["2020-06-10", "Microsoft switched the Xbox PC beta from Electron to React Native and reported a drop in memory use.",
        ["Xbox Wire", "https://news.xbox.com/en-us/2020/06/10/coming-soon-xbox-game-pass-console-and-pc-june-2020/"]]
    ]
  },
  {
    id: "signal", name: "Signal", platforms: desktop, status: "still",
    stack: "Electron", note: "You used to need Chrome installed.",
    scope: "Catalyst considered in 2021",
    history: [
      ["2026-12-18", "Signal Desktop 8.39.3 shipped with Electron 45.8.2.",
        ["Release", "https://github.com/signalapp/Signal-Desktop/releases/tag/v8.39.3"],
        ["Dependencies", "https://github.com/signalapp/Signal-Desktop/blob/v8.39.3/package.json"]],
      ["2021-01-11", "Signal developer Evan Hahn said the team was evaluating Mac Catalyst. At the time, Signal had no plans to drop Electron.",
        ["Developer comment", "https://github.com/signalapp/Signal-Desktop/issues/4743#issuecomment-758213439"]],
      ["2017-10-31", "Signal retired its Chrome app in favor of a standalone desktop download. The desktop project includes Electron in its own dependencies.",
        ["Signal launch", "https://signal.org/blog/standalone-signal-desktop/"],
        ["Dependencies", "https://github.com/signalapp/Signal-Desktop/blob/main/package.json"]]
    ]
  },
  {
    id: "adguard", replacement: "other", name: "AdGuard Mini", platforms: "macOS", status: "left",
    stack: "Sciter", note: "Formerly AdGuard for Safari.",
    history: [
      ["2025-11-27", "The Safari blocker became AdGuard Mini for Mac. Version 2 swapped Electron for Sciter, a separate engine that renders HTML and CSS.",
        ["AdGuard", "https://adguard.com/en/blog/adguard-mini-for-mac-beta-is-out.html"],
        ["Release history", "https://adguard.com/en/versions/mini-mac/release.html"], ["Sciter", "https://sciter.com/"]]
    ]
  },
  {
    id: "rstudioide", name: "RStudio", platforms: desktop, status: "still",
    stack: "Electron", note: "Posit switched for screen reader support.",
    history: [
      ["2026-10-26", "Asked about Tauri again, RStudio’s Kevin Ushey asked for timings that would show whether Electron or the IDE’s JavaScript was slowing things down.",
        ["Developer reply", "https://github.com/rstudio/rstudio/issues/19277#issuecomment-6421185340"]],
      ["2023-03-07", "Posit wrote about its six-month port of RStudio Desktop to Electron for version 2022.12.0. One reason for the move was better support for screen readers.",
        ["Posit", "https://posit.co/blog/rstudio-2022-12-0-update-whats-new"]],
      ["2023-02-02", "Posit closed a request to move RStudio to Tauri. Kevin Ushey clarified that the team had no plans for the switch.",
        ["Earlier request", "https://github.com/rstudio/rstudio/issues/12230#issuecomment-1414299016"]]
    ]
  },
  {
    id: "desktopdocs", caveat: "The 2025 switch is documented. The current build is unverified.", replacement: "webview", name: "Desktop Docs", platforms: "macOS", status: "left",
    stack: "Rust + Tauri", note: "2025 rewrite. Current build unverified.",
    history: [
      ["2025-05-28", "The developers rewrote their media search app in Rust and Tauri. They reported that the app took up 172 MB on disk, down from nearly 1 GB. The installer itself went from 232 MB to 69.5 MB.",
        ["Developer report on HN", "https://news.ycombinator.com/item?id=44118023"]]
    ]
  },
  {
    id: "claude", aliases: ["Anthropic"], name: "Claude Desktop", platforms: both, status: "still",
    stack: "Electron", note: "Desktop client only. The CLI is separate.",
    plan: {stage: "Mac experiment", date: "2026-08-17"},
    history: [
      ["2026-12-19", "Desktop Insights found Electron 45.7.0 in the Mac and Windows packages.",
        ["Mac build", "https://desktopinsights.com/apps/claude?platform=macos"],
        ["Windows build", "https://desktopinsights.com/apps/claude?platform=windows"]],
      ["", "The Electron maintainers list Anthropic’s Claude among the apps built on their framework. That’s the app you download for Mac or Windows.",
        electron, ["Desktop downloads", "https://claude.com/download"]],
      ["2026-08-17", "Anthropic’s Boris Cherny tried rewriting Claude Desktop for Mac in Swift. He had an agent compare screenshots of both apps. Asked about a native Mac release in August, he said the team couldn’t commit to one.",
        ["Cherny’s GitHub reply", "https://github.com/anthropics/claude-code/issues/72413#issuecomment-5310809042"],
        ["July interview", "https://www.ycrootaccess.com/p/boris-cherny-building-claude-code"],
        ["Video interview", "https://www.youtube.com/watch?v=qyPCVqFUyDo&t=1230s"]],
      ["2026-02-21", "Anthropic’s Boris Cherny said Electron lets the team share code with the web app. He left the door open to a change without announcing a native rewrite.",
        ["Boris Cherny on Hacker News", "https://news.ycombinator.com/item?id=47106368"]]
    ]
  },
  {
    id: "scrcpy", replacement: "webview", name: "scrcpy+", platforms: desktop, status: "left",
    stack: "Tauri", note: "The Windows installer fell to 2.2 MB.",
    history: [
      ["2026-10-13", "The graphical front end for scrcpy moved to Tauri in version 3. Its Windows x64 installer was 2.2 MB, down from 85.6 MB in 2.2.2. This entry covers the front end only.",
        ["Before", "https://github.com/Frontesque/scrcpy-plus/releases/tag/2.2.2"], ["After", "https://github.com/Frontesque/scrcpy-plus/releases/tag/3.0.0"]]
    ]
  },
  {
    id: "bitwarden", name: "Bitwarden", platforms: desktop, status: "still",
    stack: "Electron", note: "The vault shares code with the web app.",
    history: [
      ["", "Bitwarden groups its desktop app with the web vault and browser extension in its architecture guide. The desktop client wraps that shared code in Electron.",
        ["Bitwarden architecture", "https://contributing.bitwarden.com/architecture/clients/"],
        ["Desktop source", "https://github.com/bitwarden/clients/tree/main/apps/desktop"]]
    ]
  },
  {
    id: "jan", replacement: "webview", name: "Jan", platforms: desktop, status: "left",
    stack: "Tauri", note: "The desktop client uses the OS webview.",
    history: [
      ["2025-06-19", "Jan’s team added a Tauri build alongside Electron during the 0.6 cycle. The current desktop project uses Tauri to open the interface in a system webview.",
        ["Migration plan", "https://github.com/janhq/jan/issues/4485"],
        ["Version 0.6", "https://github.com/janhq/jan/releases/tag/v0.6.0"], ["Current build", "https://github.com/janhq/jan/blob/main/package.json"]]
    ]
  }
];

const packages = manifests.map(([name, repo, branch, version, platforms]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]/g, ""),
  name, platforms, status: "still", stack: "Electron",
  aliases: [repo],
  history: [["", `The desktop build specifies Electron ${version}.`,
    [`${repo}/package.json`, `https://github.com/${repo}/blob/${branch}/package.json`]]]
}));

const ranks = new Map(popularity.map((id, index) => [id, index]));
const rank = app => ranks.get(app.id) ?? ranks.size;
export const apps = [...featured, ...migrations, ...desktopApps, ...packages]
  .sort((a, b) => rank(a) - rank(b))
  .map((app, index) => ({...app, weight: weightForRank(index + 1)}));
