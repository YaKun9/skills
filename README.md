![Agent Skills](./assets/skills-banner.png)

面向日常开发的 AI Agent 技能合集。每个技能都可以独立安装。欢迎[贡献技能](#参与贡献)或改进现有技能。

## 技能索引

| 技能 | 用途 |
| --- | --- |
| [agy](./skills/agy/SKILL.md) | 通过官方 ACP 将评审、分析和开发任务派给本机 Google Antigravity CLI，自动批准工具请求。仅用于沙箱或一次性环境。 |

## 安装

把下面这句话发给你的 Agent，将 `agy` 换成你需要的技能名即可。

> 请从 https://github.com/YaKun9/skills 仓库的 `skills/agy/` 目录全局安装该技能，检查依赖并验证能否正常调用。

## 参与贡献

欢迎直接提交 PR，分享新技能、修复问题或改进文档。

新增技能时，在 `skills/<技能名>/` 下编写 `SKILL.md`，说明用途、依赖和所需权限，并在上方索引中加一行。请在 PR 中附一个实际调用示例和验证结果，方便其他人试用。

## 许可证

[MIT](./LICENSE)
