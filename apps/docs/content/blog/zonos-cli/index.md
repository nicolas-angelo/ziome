---
title: Meet the Ziome CLI
description: Scaffold an agent project, deploy it to Ziome Cloud, and inspect it from your terminal.
type: blog
category: Announcements
date: 2026-12-04
---

The Ziome CLI takes you from a local TypeScript project to a deployed agent. Install it with Bun.

```sh
bun install zonos
```

Create a project and install its dependencies.

```sh
zonos init my-agent --install
cd my-agent
```

Sign in to your Ziome Cloud account.

```sh
zonos login
```

Create a workspace and link the project to it.

```sh
zonos workspace create my-agent
zonos workspace link my-agent
```

Deploy the project to the linked workspace.

```sh
zonos deploy
```

The starter registers an agent named `assistant`. Check its status and active sessions after deployment.

```sh
zonos agents assistant info
```

<!-- [Read the Quickstart](/docs/quickstart) for setup and deployment details. -->
