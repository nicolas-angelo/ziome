---
title: CLI quickstart
description: Scaffold a Zonos agent project, connect it to a workspace, and deploy from your terminal.
---

Use the Zonos CLI to scaffold a project, link it to a Zonos Cloud workspace, and deploy its agent registry.

## Get the CLI

Install the CLI with Bun.

```sh
bun install zonos
```

For the cloud steps, you’ll also need a Zonos Cloud account.

## Start a project

Run this from the directory where you want to create your project.

```sh
zonos init my-agent --install
cd my-agent
```

The CLI creates an `agents.ts` starter and records the registry entry in `.zonos.json`. Use `--install` to install the project's dependencies during setup.

## Link a workspace and deploy

```sh
zonos login
zonos workspace create my-agent
zonos workspace link my-agent
zonos deploy
zonos agents assistant info
```

For an existing workspace, use its name and skip `workspace create`. The CLI saves the link in `.zonos/workspace.json` and uses the registry entry in `.zonos.json` when you deploy. The starter registers an agent named `assistant`. Use `agents assistant info` to inspect it after deployment. Run `zonos deploy --help` to see the available deployment options.
