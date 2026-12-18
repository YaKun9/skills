# YaKun9’s Skills

这里收录我在日常开发中编写和维护的 AI Agent 技能。每个技能围绕一个具体任务，记录何时调用、如何执行，以及怎样核对结果。

## 使用方式

选择技能后，先阅读对应目录下的 `SKILL.md`，了解它依赖的工具、需要的权限和使用示例。如果技能包含脚本或参考资料，请保留完整目录。

## 技能目录

### [agy](agy/SKILL.md)

通过 Agent Client Protocol（ACP）将任务派给本机 Google Antigravity CLI，由 Codex 核验结果。支持独立评审、代码修改、指定模型和会话续接。

需要 Node.js 20+ 和已登录的 `agy`，在 Windows 上用 AGY 1.6.0 验证。将完整的 `agy/` 目录复制到 `~/.codex/skills/`，在技能选择器中选择 `agy`。例如，`$agy 只读评审当前改动，给出文件位置和触发条件`。

**权限提醒**：技能使用 `--dangerously-skip-permissions`，AGY 会自动批准包括 MCP 在内的工具请求。请仅在可信项目中使用。任务正文会发送给 AGY，只读指令不提供强制隔离。
