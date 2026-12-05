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
- 欢迎屏（欢迎语、提示、最近会话、LSP 状态）
- 底部状态栏与快捷键提示
- 各类选择器/对话框（模型、会话、主题、回溯等 60+ 个组件）
- 状态通知与动态文案（如 `45 skills` → `45 个技能`）

字典包含 2500 多条翻译。遇到未翻译的界面文案会自动记录到扩展目录下的 `omp-di18n.misses.txt`，欢迎提 issue 反馈。

## 会话内命令

| 命令 | 作用 |
|---|---|
| `/di18n` | 查看状态（字典条数、已翻译/未命中统计） |
| `/di18n off` / `/di18n on` | 临时关闭/开启汉化 |
| `/di18n reload` | 修改字典后热重载 |
| `/di18n misses` | 查看未翻译字符串收集位置 |

## 兼容性

- `omp update` 会保留已装扩展。上游改动设置页的渲染方式时，需同时更新汉化扩展。
- 上游新增 UI 文案最坏情况是显示英文并记入 misses，不会影响功能
- 所有 patch 独立容错，单个失效不影响其余部分
- Windows 已验证 OMP 19.2.1、19.3.0 和 19.4.3 的终端设置页，以及 19.2.1 和 19.3.0 的 Tern 原生设置窗。OMP 19 的其他界面可能继续显示英文。此前验证过 OMP 18.12.1 及 18.18.1 的设置页。

## 工作原理

扩展在 omp 启动时加载，patch `pi-tui`/`pi-coding-agent` 导出的 UI 组件渲染入口，按"精确匹配 → 模板匹配 → ANSI 分段 → 动态规则"的顺序查找 `omp-di18n.zh-CN.json` 字典进行替换，并保持终端显示宽度以维持边框对齐。聊天内容类组件（消息、代码、diff）仅做精确匹配，不会误翻模型输出。

## License

MIT。字典部分翻译数据派生自 [oh-my-pi-zh](https://github.com/LiuQingHuaYang/oh-my-pi-zh)（MIT），详见 [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)。
