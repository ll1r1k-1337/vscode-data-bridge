# VS Code Extensions Workspace

This repository contains two local TypeScript VS Code extensions:

- `data-printer`: provides an extension API and command to log arbitrary payloads with `console.log`.
- `data-parser`: sends a hardcoded JavaScript function that returns a plain object through the `data-printer` API or command bridge.

## Prerequisites

Install these before running the project:

| Tool | Minimum version | Why |
| --- | --- | --- |
| VS Code | `1.74.0` | Both extensions declare `"engines": { "vscode": "^1.74.0" }`, and the project uses the matching `@types/vscode` API package. |
| Node.js | `18.0.0` | The root `watch` script uses `concurrently@9.2.1`, which requires Node.js `>=18`. |
| npm | `7.0.0` | This project uses npm workspaces from the root `package.json`. |

You can check Node.js and npm from a terminal:

```bash
node --version
npm --version
```

## Open the Project in VS Code

Open the repository root folder in VS Code. Do not open only `data-printer` or only `data-parser`, because the workspace-level debug configuration launches both extensions together.

From VS Code:

1. Select **File > Open Folder...**.
2. Choose the folder that contains this `README.md`, `package.json`, `data-printer`, and `data-parser`.
3. Open a terminal with **Terminal > New Terminal**.

## Install Dependencies

Run this from the repository root:

```bash
npm install
```

This installs the root workspace dependencies and the dependencies for both local extensions.

## Build

Run this from the repository root:

```bash
npm run build
```

This compiles both TypeScript extensions:

- `data-printer/src/extension.ts` to `data-printer/out/extension.js`
- `data-parser/src/extension.ts` to `data-parser/out/extension.js`

## Run and Debug in VS Code

1. Open the **Run and Debug** view in VS Code.
2. Select the launch configuration named **Run Data Printer + Data Parser**.
3. Press **F5** or click the green play button.

VS Code will run the `build:all` pre-launch task and then open a second VS Code window called the **Extension Development Host**.

Use the **Extension Development Host** window to test the extensions.

## Test the Extension Commands

In the **Extension Development Host** window:

1. Open the Command Palette with **Ctrl+Shift+P**.
2. Run one of these commands:

```text
Data Parser: Send Parsed Data via API
Data Parser: Send Parsed Data via Command
Data Printer: Print Data
```

The parser commands send a sample function payload to `data-printer`. The printer calls function payloads before logging the returned data.

## Where to See Output

Look in the **Debug Console** of the original VS Code window, not the Extension Development Host window.

Logged output starts with:

```text
[Data Printer]
```

The output includes:

- a timestamp
- the source that sent the data
- the data returned by the sample function

## Watch Mode

For continuous TypeScript compilation while editing, run this from the repository root:

```bash
npm run watch
```

This starts TypeScript watch mode for both extensions.

You can leave watch mode running in a terminal, then use **F5** to launch or relaunch the Extension Development Host.

## Useful Files

- `package.json`: root workspace scripts and shared development dependencies.
- `.vscode/launch.json`: debug configuration for launching both extensions.
- `.vscode/tasks.json`: build tasks used before debugging.
- `data-printer/package.json`: command and activation metadata for `data-printer`.
- `data-parser/package.json`: command and activation metadata for `data-parser`.
- `data-printer/src/extension.ts`: logs data and exposes the extension API.
- `data-parser/src/extension.ts`: sends sample data through the API or command bridge.

## Troubleshooting

If the debug launch fails, try these checks:

- Make sure you opened the repository root folder in VS Code.
- Run `npm install` from the repository root.
- Run `npm run build` and fix any TypeScript errors before pressing **F5**.
- Update VS Code if it is older than `1.74.0`.
- Check the original VS Code window's **Debug Console** for extension logs.
