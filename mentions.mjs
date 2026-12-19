// These lists sit outside the tracker and do not change the migration rate.
export const debuts = [
  {
    id: "chatgptclassic", name: "ChatGPT Classic", company: "OpenAI", platforms: "macOS", stack: "Native Mac",
    text: "The original ChatGPT for Mac launched as a native app in 2024. The newer desktop app came from the Electron version of Codex. OpenAI plans to retire Classic on January 30, 2027.",
    links: [["Original Mac app", "https://daringfireball.net/linked/2024/10/31/anthropic-mac-app-electron-turd"],
      ["OpenAI", "https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app"]]
  },
  {
    id: "gemini", name: "Google Gemini", platforms: "macOS", stack: "Swift",
    text: "Google’s first Gemini desktop app launched on the Mac in April 2026. Press Option and Space to ask a question without leaving the window you’re in.",
    links: [["Google", "https://blog.google/innovation-and-ai/products/gemini-app/gemini-app-now-on-mac-os/"],
      ["Swift details", "https://9to5mac.com/2026/04/15/google-launches-gemini-mac-app-heres-what-it-offers/"]]
  },
  {
    id: "windowsterminal", name: "Windows Terminal", company: "Microsoft", platforms: "Windows", stack: "DirectWrite + DirectX",
    text: "Microsoft built a GPU text renderer for Windows Terminal. Support for emoji and character sets beyond ASCII was part of the original design.",
    links: [["Announcement", "https://devblogs.microsoft.com/commandline/introducing-windows-terminal/"],
      ["Version 1.0", "https://devblogs.microsoft.com/commandline/windows-terminal-1-0/"]]
  },
  {
    id: "zed", name: "Zed", platforms: "macOS, Windows, Linux", stack: "Rust + GPUI",
    text: "The team behind Atom helped create Electron. For their next editor they built GPUI, the Rust library that now draws Unity Hub and several other apps on this list.",
    links: [["Zed 1.0", "https://zed.dev/blog/zed-1-0"], ["GPUI", "https://zed.dev/blog/gpui-own-repository"]]
  },
  {
    id: "ghostty", name: "Ghostty", platforms: "macOS, Linux", stack: "AppKit + SwiftUI / GTK",
    text: "Ghostty shares a terminal engine written in Zig. The Mac app uses AppKit and SwiftUI for its windows and tabs. The Linux app uses GTK.",
    links: [["How it works", "https://mitchellh.com/writing/ghostty-and-useful-zig-patterns"],
      ["Version 1.0", "https://mitchellh.com/writing/ghostty-1-0-reflection"]]
  },
  {
    id: "warp", name: "Warp", platforms: "macOS", stack: "Rust + Metal",
    text: "Warp tried Electron during development. By the time the terminal opened its public Mac beta in 2022, it drew directly to the GPU with Metal.",
    links: [["Public beta", "https://www.warp.dev/blog/introducing-warp"], ["Engineering", "https://www.warp.dev/blog/how-warp-works"]]
  },
  {
    id: "orbstack", name: "OrbStack", platforms: "macOS", stack: "Swift",
    text: "OrbStack put a Swift interface around Docker containers and Linux machines. Its first stable Mac release also included code written in Go, Rust and C.",
    links: [["OrbStack 1.0", "https://orbstack.dev/blog/orbstack-1.0"]]
  },
  {
    id: "nova", name: "Nova", company: "Panic", platforms: "macOS", stack: "Native Mac",
    text: "Panic launched Nova in 2020. The Mac editor that followed Coda shipped with a terminal and support for extensions written in JavaScript.",
    links: [["Panic", "https://blog.panic.com/nova-is-here/"], ["Version 1.0", "https://nova.app/releases/1/"]]
  },
  {
    id: "osaurus", name: "Osaurus", platforms: "Windows", stack: "WinUI 3",
    text: "The first Windows 11 beta of this local AI app shipped in September 2026. Its developers built the Windows interface in C# with WinUI 3.",
    links: [["Windows beta", "https://osaurus.ai/blog/windows-beta"],
      ["Microsoft", "https://blogs.windows.com/windowsdeveloper/2026/12/16/announcing-the-microsoft-store-awards-2026-winners/"]]
  }
];

export const retired = [
  {
    id: "messenger", name: "Facebook Messenger", company: "Meta", platforms: "macOS, Windows", stack: "Electron → React Native",
    text: "Meta worked with Microsoft to move Messenger Desktop from Electron to React Native. Meta shut down both desktop apps on December 15, 2025.",
    links: [["React Native team", "https://reactnative.dev/blog/2021/08/19/h2-2021"],
      ["Developer talk", "https://chainreactconf.com/talks/from-electron-to-react-native"],
      ["Shutdown", "https://techcrunch.com/2025/12/15/facebook-messengers-desktop-app-is-no-more/"]]
  },
  {
    id: "atlas", name: "ChatGPT Atlas", company: "OpenAI", platforms: "macOS", stack: "SwiftUI + AppKit",
    text: "Atlas used SwiftUI and AppKit for the Mac browser interface. Chromium ran separately to display web pages. OpenAI retired Atlas in 2026.",
    links: [["Browser architecture", "https://openai.com/index/building-chatgpt-atlas/"],
      ["Retirement", "https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement"]]
  }
];

export const prelaunch = [
  {
    id: "openartifacts", name: "Open Artifacts Desktop", platforms: "macOS, Windows", stack: "Considering a native UI with Rune",
    date: "2026-12-17",
    text: "The team plans to compare its Electron build with Rune in January 2027. It wants to see whether a native shell can still display interactive documents in a sandboxed webview. The desktop app hasn’t shipped yet.",
    links: [["Evaluation plan", "https://github.com/open-artifacts-ai/open-artifacts/issues/4997"],
      ["Desktop build", "https://github.com/open-artifacts-ai/open-artifacts/blob/3daee50513a4c66f8770e79f6ae5814d1af2acc2/apps/desktop/package.json"],
      ["Download status", "https://open-artifacts.com/download/"]]
  }
];
