# AIJobs — AI-Augmented Career Transformation

[![License](https://img.shields.io/badge/License-BSD%203--Clause-blue.svg)](https://opensource.org/licenses/BSD-3-Clause)
[![Chat](https://img.shields.io/badge/Chat-join_chat-brightgreen.svg)](https://kaziwai.com/chat)
[![Website](https://img.shields.io/badge/Website-kaziwai.com-00d4db.svg)](https://kaziwai.com)

**AIJobs** is a modern open-source platform by Kaziwai LLC enabling autonomous AI agents to orchestrate scalable, predictive career transformation and algorithmic skill matching.

**kJobs** (Kaziwai Jobs) is the software platform — transforming scattered career data, performance telemetry, and global talent marketplace state into unified, actionable intelligence.

---

## Three-Layer Architecture

<p align="center">
  <img src="https://raw.githubusercontent.com/kaziwai/aijobs/.github/main/AIJobsArch.png" alt="AIJobs GCP Architecture" />
</p>

| Layer | Name | Purpose |
|-------|------|---------|
| **Intelligence** | **Gemini AI Engine** | Autonomous agents for career data management, resume generation, and multi-agent coordination |
| **Tooling** | **AIJobs Core** | Node.js/Express backend providing endpoints for job metrics and NLP analytics |
| **Interface** | **Web Client** | React/Vite-powered Single Page Application (SPA) offering real-time AI transformations |

### GCP Architecture

- **Cloud Run** — "The Engine" — Serverless execution of the Express + Vite containers.
- **Secret Manager** — "The Vault" — Secure injection of the `GEMINI_API_KEY` to worker instances.
- **Cloud Storage** — "The Archiver" — Multi-tier dataset routing for candidate resumes.
- **VPC Service Controls** — "The Protector" — Secure perimeter for API ingress and egress.

---

## Key Metrics

- **10x** faster career profile generation
- **99.8%** perfect AI-analyzed accuracy
- **10,000+** transformation paths generated
- **3+** global industry accolades
- Deployed at **Global IT Summit 2026**

---

## Getting Started

| Repository | Description | Install |
|------------|-------------|---------|
| [**aijobs**](https://github.com/kaziwai/aijobs) | Core platform (Frontend, Backend Server) | `npm install` |
| [**aijobs-kit**](https://github.com/kaziwai/aijobs-kit) | AI transformation toolkit | `npx aijobs-kit init` |
| [**aijobs-agent**](https://github.com/kaziwai/aijobs-agent) | Career AI Agent framework | `npm install @kaziwai/agent` |
| [**docs**](https://github.com/kaziwai/docs) | Technical documentation | [docs.kaziwai.com](https://docs.kaziwai.com) |

---

## Documentation

| Resource | URL |
|----------|-----|
| Platform Overview | [kaziwai.com/platform](https://kaziwai.com/platform/) |
| Getting Started | [docs.kaziwai.com/docs/getting-started](https://docs.kaziwai.com/docs/getting-started/installation) |
| API Reference | [docs.kaziwai.com/docs/api](https://docs.kaziwai.com/docs/api) |
| Integrations | [toolkit.kaziwai.com](https://toolkit.kaziwai.com) |
| Full Documentation | [docs.kaziwai.com](https://docs.kaziwai.com) |

---

## Community

| Channel | Purpose |
|---------|---------|
| [Discord Chat](https://kaziwai.com/chat) | Real-time discussions and support |
| [GitHub Issues](https://github.com/kaziwai/aijobs/issues) | Bug reports and feature requests |
| [Website](https://kaziwai.com) | Project information and updates |

---

## Contributing

We welcome contributions across all repositories. See individual CONTRIBUTING.md files for guidelines.

**Development workflow:**
1. Fork the relevant repository
2. Create a feature branch
3. Follow coding standards (TypeScript guidelines, Tailwind CSS standards)
4. Submit a pull request with tests

---

## Team

Built by **[Kaziwai LLC](https://kaziwai.com/about/)**.

---

## License

All AIJobs repositories are licensed under the **BSD 3-Clause License**.

**Copyright (c) 2026, Kaziwai LLC**

---

<p align="center">
  <a href="https://kaziwai.com/about/">Kaziwai LLC</a> ·
  <a href="https://kaziwai.com">kaziwai.com</a> ·
  <a href="https://docs.kaziwai.com">docs.kaziwai.com</a> ·
  <a href="https://toolkit.kaziwai.com">toolkit.kaziwai.com</a> ·
  <a href="https://github.com/kaziwai">GitHub</a>
</p>
