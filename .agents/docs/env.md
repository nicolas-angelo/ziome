# Website environment with Dotenvx Armor

The website's development environment is stored in `apps/website/.env.armored`. Git tracks the encrypted file, and Dotenvx Armor holds its decryption key.

Install dotenvx with Armor support and check out a branch that contains the encrypted file. Run these commands from the repository root:

```sh
dotenvx armor login
dotenvx armor pull -f apps/website/.env.armored
dotenvx run --strict -f apps/website/.env.armored -- bun run dev
```

Log in once per machine. The pull command restores the matching decryption key to `apps/website/.env.keys`. The run command decrypts the values and passes them to the dev process.

`-f` is short for `--file`. For `armor pull`, the file identifies the key to retrieve. For `run`, it selects the environment file to load. `--strict` stops the command if dotenvx encounters an error.

Keep `apps/website/.env.keys` and plaintext files such as `apps/website/.env.local` out of Git.
