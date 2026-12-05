# omp-di18n

**[简体中文](README.md) | English**

**Runtime Simplified Chinese localization for [oh-my-pi](https://github.com/can1357/oh-my-pi) (omp) — no fork, no rebuild, works on the official binary.**

omp-di18n patches the TUI components through omp's extension API at runtime, translating settings panels, menus, the status bar, slash-command descriptions, the welcome screen and more into Chinese. Model-facing prompts and tool descriptions stay in English, so agent behavior is unaffected.

## Screenshots

| Welcome screen | Slash commands | Settings panel |
|---|---|---|
| ![welcome](screenshots/screenshot-welcome.png) | ![commands](screenshots/screenshot-commands.png) | ![settings](screenshots/screenshot-settings.png) |

## Install

### Option 1: Marketplace (recommended)

Inside an omp session:

```
/marketplace add losewayy/omp-di18n
/marketplace install omp-di18n@omp-di18n
```

### Option 2: Git install

```
omp plugin install github:losewayy/omp-di18n
```

### Option 3: Manual

Copy `omp-di18n/omp-di18n.ts` and `omp-di18n/omp-di18n.zh-CN.json` into `~/.omp/agent/extensions/` and restart omp.

Restart omp after installing. Uninstall with `omp plugin uninstall omp-di18n`, or just delete the files for a manual install.

## What it covers

- Common option names, descriptions and some values across settings tabs; coverage varies by omp version
- Slash-command menu descriptions
- Welcome tips and status text
- Status bar and footer key hints
- Titles and actions in model selection, session resume, rewind, and keyboard shortcuts
- Notifications and dynamic text (e.g. `45 skills` → `45 个技能`)

The dictionary contains over 2,700 translations. Missing translations for welcome tips and command descriptions are logged to `omp-di18n.misses.txt` next to the extension. You can also report them in an issue.

## In-session commands

| Command | Effect |
|---|---|
| `/di18n` | Show status (dictionary size, translated/missed counts) |
| `/di18n off` / `/di18n on` | Toggle localization |
| `/di18n reload` | Hot-reload after editing the dictionary |
| `/di18n misses` | Show where untranslated strings are collected |

## Compatibility

- `omp update` keeps installed extensions. Update this extension too when OMP changes its UI.
- On Windows, terminal views and the Tern native welcome screen, slash-command menu, and settings were verified with OMP 19.2.1, 19.3.0, and 19.4.3. Earlier settings checks covered OMP 18.12.1 and 18.18.1.

## How it works

OMP 19 shares a UI tree between the terminal and Tern’s native renderer. The extension translates display text from `omp-di18n.zh-CN.json` before layout and preserves command names, settings values, user input, and conversation content. Older versions continue to use the original component patches.

## License

MIT. Parts of the zh-CN dictionary are derived from [oh-my-pi-zh](https://github.com/LiuQingHuaYang/oh-my-pi-zh) (MIT) — see [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt).
