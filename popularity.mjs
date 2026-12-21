// One point per app, plus a bonus that halves every 25 places.
// Round here so the multipliers on the page reproduce the score exactly.
export function weightForRank(rank) {
  const bonus = 9 * 2 ** (-(rank - 1) / 25);
  return Math.round((1 + bonus) * 10) / 10;
}

// Approximate recognition among desktop users. The first group is hand-ranked.
// The rest follow GitHub stars on Dec 21, 2026, with latest release downloads
// breaking ties. Products without a public repo sit near comparable apps.
export default [
  "whatsapp", "chatgpt", "teams", "xbox", "discord", "canva", "qq", "douyin", "vscode", "slack",
  "notion", "dropbox", "claude", "signal", "figma", "github", "docker", "1password", "trello",
  "unityhub", "obsidian", "postman", "cursor", "bitwarden", "proton", "asana", "clickup",
  "opencode", "antigravity", "drawio", "arduino", "linear", "wordpress", "streamlabs", "pandora",
  "loom", "notioncalendar", "lmstudio", "rstudioide", "compass", "pgadmin", "mullvad", "joplin",
  "etcher", "gitkraken", "ledger", "itch", "insomnia", "plexamp", "longbridge", "splice",
  "screenstudio", "mattermost", "logseq", "element", "affine", "adguard", "azurestorage",
  "fastmail", "jupyterlab", "flipper", "jitsi", "lemonade", "lobehub", "ccswitch", "jan",
  "rocketchat", "delta", "tuta", "podman", "zulip", "wpstudio", "rancher", "redisinsight",
  "heroic", "kirocrew",

  // Smaller products and open source projects.
  "t3code", "tabby", "marktext", "motrix", "lxmusic", "upscayl", "cherrystudio", "lolka", "bruno",
  "ray", "siyuan", "losslesscut", "chatbox", "trilium", "recordly", "vscodium", "peardesktop",
  "yesplaymusic", "wandenhancer", "gdevelop", "koodo", "clashparty", "picgo", "beekeeper",
  "freetube", "deskreen", "mailspring", "wappler", "electerm", "zettlr", "keeweb", "vidbee",
  "ytdownloader", "lepton", "webtorrentdesktop", "rubick", "billddesk", "pencil", "fluentreader",
  "openscreen", "twinkletray", "musicfree", "zyfun", "cerebro", "macintoshjs", "iptvnator",
  "netcatty", "openmtp", "opstudio", "esearch", "moekoemusic", "publii", "caprine", "final2x",
  "ytmdesktop", "opensky", "kando", "yanknote", "standardnotes", "stretchly", "ohmygame",
  "codepilot", "deepchat", "kun", "blockbench", "ttsvue", "skillrecorder", "postcat", "altair",
  "tagspaces", "gitify", "teamsforlinux", "soundnode", "mqttx", "ferdium", "sqlectron", "franz",
  "imgo", "positron", "ntfstool", "coopanion", "scrcpygui", "echomusic", "pulsar",
  "claudedevtools", "piclist", "opennow", "openchatcut", "legcord", "pagekin", "figmaforlinux",
  "stemroller", "thoriumreader", "exifcleaner", "biu", "extraterm", "sabaki", "ravenreader",
  "ariangnative", "codenomad", "antares", "nodeterm", "aingdesk", "dopamine", "webcord",
  "opencowork", "muffon", "ratssearch", "todometer", "opencomic", "witsy", "tidgi", "appium",
  "colorpicker", "yarle", "electronmail", "opencove", "stykanimate", "sokuji", "stashbase",
  "easyread", "bdash", "aiderdesk", "nexuslauncher", "treemap", "beaver", "echo", "nora",
  "knownote", "tropy", "droppoint", "wnr", "whalebird", "sieve", "gleanrss", "chipmunk",
  "phiewer", "ccseva", "scrcpy", "httptoolkit", "fluxzy", "videohubapp", "screenarc", "altus",
  "meetingly", "apiflow", "pond", "coworkos", "videorc", "ivpn", "hyprism", "kuro", "moji",
  "timetoleave", "aiclinotify", "cursr", "devtools", "batteryhub", "paperquay", "signet",
  "screencap", "resurf", "metalsharp", "timodesk", "syng", "desktopdocs", "litesnap", "ytdlpd",
  "cursorhighlight", "projectham", "nothingxmac", "hstimager", "tokendash", "aspectmodel",
  "truckersmp", "chro", "wsp", "poratake", "ec25manager", "ytdlp", "brewwery", "hoshi",
  "jsoninja", "nikkepresence", "coodeen", "movo", "tekkensaves", "parachute", "rainy",
  "midi2otomad", "mydownloader", "gglife", "mouthpiece", "catalyst", "violetwire", "yara",
  "yessessions", "mcpservermanager", "remindear", "mdow", "razerautopollingrate",
  "legioninterlink", "opentype", "timi", "secretsauce", "tempo", "orc", "grace", "notetaker",
  "industrialis", "memable", "portside", "blueprint", "jittlelamp", "pccontroller", "rocket",
  "prnotifier", "voxflow", "wujihand", "polka", "muswag", "escribo", "minimaldoro",
  "wakeondisplay", "wallpapershuffler", "cleanmac", "glint", "krakenmp3", "a1slice", "munkterm",
  "repotower", "burntracker", "quarry", "rigel", "drift", "nexus", "proofly", "cclauncher",
  "snag", "subtitleextractor", "slate", "onscreenkeyboard",
];
