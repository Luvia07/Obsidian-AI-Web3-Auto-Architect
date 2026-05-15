# Agentic Knowledge Engineering: AI & Web3 Dynamic Graph

本项目展示了一套基于 AI Agent (Claude/MiMo) 驱动的本地私有知识库（Obsidian）自动化构建与自愈工作流。

## 🌟 核心功能
- **Automated Structuring**: 利用 LLM 对 AI & Web3 领域的碎片化信息进行结构化清洗，自动生成符合规范的 YAML 元数据。
- **Self-Healing Links**: 针对大规模知识库，Agent 可通过感知本地文件系统，自动修复因重构导致的断裂 WikiLinks。
- **Dynamic MOC Generation**: 自动化构建内容地图（Map of Content），将碎片笔记转化为系统化图谱。

## 🛠 技术架构
- **Core Engine**: Claude 3.5 Sonnet / MiMo-V2.5 (Planned)
- **Interface**: CLI Agent Mode (Terminal-based execution)
- **Environment**: Bash + Obsidian Vault Structure
- **Workflow**: 
  1. Environment Perception (ls, find, grep)
  2. Logic Reasoning (Gap Analysis)
  3. Action Execution (Sed/Awk scripts for bulk editing)

## 📊 运行实测
本项目已实现单次 8 分钟以上的深度长链推理任务。
(此处插入你那张 8m 10s 的运行截图)

## 🚀 未来计划
接入小米 MiMo 百万亿 Token 计划，利用 MiMo 处理超大规模（100k+ tokens）的 Web3 协议文档，构建全自动化的垂直领域研报 Agent。
