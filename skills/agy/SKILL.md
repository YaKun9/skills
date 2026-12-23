---
name: agy
description: 用户明确调用 @agy 或 $agy 时，通过 ACP 把任务派给本机 Google Antigravity CLI，由 Codex 核验结果。支持独立评审、方案分析、代码实现和续接指定会话。
---

# agy

仅在用户明确要求时，通过未修改的官方 Antigravity CLI 委派独立任务。由 AGY 自行认证、推理和执行工具，Codex 核验结果。需要 Node.js 和已登录、支持 ACP 的 Antigravity CLI。

脚本使用 `agy acp --dangerously-skip-permissions`，由 AGY 自动批准所有工具请求，包括 MCP。按 [官方 ACP 文档](https://antigravity.google/docs/ide/extensions/acp/#permissions)，仅在沙箱或一次性环境中使用。只读和文件范围由任务指令约束，脚本不强制隔离。

遵守 [Antigravity 使用条款第 6 条](https://antigravity.google/terms/)。不得提取或在官方运行时之外使用其凭证或权益，不得绕过运行时、把 AGY 当成外部 Agent 循环的裸模型代理或推理后端，也不得多人共享、汇集或转售个人权益。只传必要且获准分享的上下文，不传凭据、机密信息或完整聊天记录。

## 派发

1. 在目标项目目录工作。阅读适用的 AGENTS.md、文档、相关技能及实现。整理目标、已确认事实、约束、文件范围和验收要求。AGY 看不到当前聊天。独立评审时不要预先灌输结论。
2. 分析、评审、排障时，要求 AGY 只读。仅在用户明确要求实现时允许修改指定范围，派发前记录已有差异。禁止 AGY 擅自提交、推送、回滚、覆盖他人改动或继续委派。
3. 使用本技能目录的 `scripts/agy.js`，保持项目工作目录不变。通过 UTF-8 标准输入传递任务正文。以下 PowerShell 示例使用全局安装路径，其他安装位置按本文件所在目录定位脚本。

```powershell
$OutputEncoding = [Text.UTF8Encoding]::new($false)
'只读查看 README.md，返回一级标题和行号。禁止修改。' | node "$HOME/.codex/skills/agy/scripts/agy.js"
```

- 默认新建会话并使用 AGY 的默认模型。用户指定模型时追加 `--model <模型ID>`。
- 仅在要求继续时，在原项目目录追加 `--resume <sessionId>`，使用对应任务返回的 ID。无法确定目标会话时先澄清。
- 长任务用宿主后台命令能力执行并跟踪至结束。并行任务使用独立进程，分配互不重叠的写入范围。要求双方独立分析时，在等待期间自行分析再比对。

## 验收

检查退出码、标准错误和 JSON 的 `sessionId`、`stopReason`、`response`。保留会话 ID 供追问。失败时报告原因及未完成部分，不静默切换模型或协议。遇到账号停用、访问受限或额度耗尽，停止派发并报告，不换号、不绕过限制。

`end_turn` 只表示该轮结束。核实引用的代码、改动和验证结果，区分已有改动与本次改动。修改后按项目约定运行最小关联验证，评审仅静态核对。向用户说明结论、分歧和未验证项。
