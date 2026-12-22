# 主题牌心理学短片 · psych-card-film

给 Claude Code 用的 skill：说一个心理学主题，做出一支约 75 秒的竖屏动画短片（1080×1920，60 fps，无旁白，字幕加配乐）。

先讲一个小故事，再翻出一张主题牌「今天要讲的主题是……」，然后讲实验、反转，落到人心。画面由代码逐帧绘制，每个镜头和音效都对着音乐的鼓点。

<p align="center"><img src="docs/cover.jpg" width="270" alt="《你看错了》封面"></p>

范例《你看错了》（煤气灯效应）的 17 场：

![17 场画面](docs/shots.jpg)

## 需要

- macOS。画面用本机的 Google Chrome 绘制，字幕用系统自带的宋体。
- Node.js 22 以上、FFmpeg、Python 3.10 以上。
- [beat-story](https://github.com/d2dmh/beat-story)：排拍、混音和响度检查用它的引擎。
- 一首自己有权使用的配乐。仓库不含音乐。

## 安装

在一个空文件夹里运行：

```bash
git clone https://github.com/d2dmh/beat-story.git
git clone https://github.com/d2dmh/psych-card-film.git .claude/skills/psych-card-film
python3 -m venv .venv
.venv/bin/pip install -r beat-story/requirements.txt
```

用 Claude Code 打开这个文件夹，说「用旁观者效应做一期心理学短片，配乐用某某.mp3」。

## 手动试跑范例

```bash
.venv/bin/python .claude/skills/psych-card-film/scripts/new_episode.py 试跑 --example --music 歌曲.mp3 --bar 1.82 --drop 91.5
cd beat-story/episodes/试跑
../../../.venv/bin/python build.py
```

`--bar` 是一小节的秒数，`--drop` 是歌曲高潮的秒数，片子会让高潮落在第 17 小节。成片在 `runs/v01/film.mp4`。

## 目录

| 位置 | 内容 |
|---|---|
| `SKILL.md` | 制作流程、自审清单、必须做到的事 |
| `ref/` | 故事和分镜、画法和转场、封面和发布 |
| `engine/` | 画面引擎、栏目记号、渲染、出图检查、音效采样 |
| `cards/`、`scripts/` | 主题牌的画法，建工程和导出牌面的脚本 |
| `template/`、`example/` | 空白模板，《你看错了》的完整源文件 |

## 说明

- 范例里的故事是虚构的。打字实验的 69% 和 28% 引自后来的资料，没有核对 1996 年的论文原文。
- 音效采样来自 Kenney 和 BigSoundBank，均为 CC0，见 [engine/sounds/来源.md](engine/sounds/来源.md)。
