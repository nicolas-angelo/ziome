---
title: CLI quickstart
description: Scaffold a Zonos agent project, connect it to a workspace, and deploy from your terminal.
---

Use the Zonos CLI to scaffold a project, link it to a Zonos Cloud workspace, and deploy its agent registry.

## Get the CLI

The CLI is available from the Zonos Agents source checkout during the alpha. You’ll need Bun and access to the repository. For the cloud steps, you’ll also need a Zonos Cloud account.

From the root of the Zonos Agents checkout, install the dependencies and build the CLI and SDK:

```sh
bun install
bun run build
zonos_cli="$PWD/packages/cli/dist/index.js"
zonos() { bun "$zonos_cli" "$@"; }
```

The shell function runs the source build from any directory in this terminal session.

## Start a project

From the same terminal, choose a location for your new project and run:

```sh
cd /path/to/your/projects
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
