# omp-di18n

**简体中文 | [English](README.en.md)**

**[oh-my-pi](https://github.com/can1357/oh-my-pi)（omp）的简体中文界面扩展——无需 fork、无需重新编译，直接作用于官方二进制。**

通过 omp 的运行时扩展机制 patch TUI 组件，把设置面板、菜单、状态栏、斜杠命令说明、欢迎屏等界面文案实时翻译为中文。模型侧提示词与工具描述保持英文原文，不影响 agent 行为。

## 截图

| 欢迎屏 | 斜杠命令 | 设置面板 |
|---|---|---|
| ![欢迎屏](screenshots/screenshot-welcome.png) | ![斜杠命令](screenshots/screenshot-commands.png) | ![设置面板](screenshots/screenshot-settings.png) |

## 安装

### 方式一：Marketplace（推荐）

在 omp 会话中执行：

```
/marketplace add losewayy/omp-di18n
/marketplace install omp-di18n@omp-di18n
```

### 方式二：Git 直装

```
omp plugin install github:losewayy/omp-di18n
```

### 方式三：手动

把 `omp-di18n/omp-di18n.ts` 和 `omp-di18n/omp-di18n.zh-CN.json` 两个文件放进 `~/.omp/agent/extensions/`，重启 omp 即可。

安装后重启 omp 生效。卸载：`omp plugin uninstall omp-di18n` 或删除上述文件。

## 覆盖范围

- 设置面板各标签页的常见选项、说明和部分选项值，覆盖情况随 omp 版本变化
- `/` 斜杠命令菜单的命令说明
- 欢迎屏的提示和状态文案
- 底部状态栏与快捷键提示
- 模型选择、会话恢复、回退和快捷键等界面的标题和操作说明
- 状态通知与动态文案（如 `45 skills` → `45 个技能`）

字典包含 2700 多条翻译。缺少翻译的欢迎提示和命令说明会记录到扩展目录下的 `omp-di18n.misses.txt`，也可以通过 issue 反馈。

## 会话内命令

| 命令 | 作用 |
|---|---|
| `/di18n` | 查看状态（字典条数、已翻译/未命中统计） |
| `/di18n off` / `/di18n on` | 临时关闭/开启汉化 |
| `/di18n reload` | 修改字典后热重载 |
| `/di18n misses` | 查看未翻译字符串收集位置 |

## 兼容性

- `omp update` 会保留已装扩展。OMP 更新界面后，可以同时更新汉化扩展。
- Windows 已在 OMP 19.2.1、19.3.0 和 19.4.3 上验证终端界面，以及 Tern 原生欢迎页、斜杠命令菜单和设置页。此前验证过 OMP 18.12.1 及 18.18.1 的设置页。

## 工作原理

OMP 19 的终端和 Tern 原生界面共享同一棵界面树。扩展在布局前根据 `omp-di18n.zh-CN.json` 翻译界面文案，保留命令名、设置值、用户输入和对话内容。旧版本仍使用原有的组件补丁。

## License

MIT。字典部分翻译数据派生自 [oh-my-pi-zh](https://github.com/LiuQingHuaYang/oh-my-pi-zh)（MIT），详见 [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)。
