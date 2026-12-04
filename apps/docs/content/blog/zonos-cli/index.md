---
title: Meet the Zonos CLI
description: Scaffold an agent project, deploy it to Zonos Cloud, and inspect it from your terminal.
type: blog
category: Announcements
date: 2026-12-04
---

The Zonos CLI takes you from a local TypeScript project to a deployed agent. Install it with Bun.

```sh
bun install zonos
```

Create a project and install its dependencies.

```sh
zonos init my-agent --install
cd my-agent
```

With a Zonos Cloud account, sign in, link your project to a workspace, and deploy.

```sh
zonos login
zonos workspace create my-agent
zonos workspace link my-agent
zonos deploy
zonos agents assistant info
```

The starter registers an agent named `assistant`. The last command shows its status and active sessions.

[Read the CLI quickstart](/docs/cli) for setup and deployment details.
