# Learn Typescript

- Following [TypeScript Tutorial](https://www.youtube.com/watch?v=DTR2p7D6tjk&list=PLAqHAov5SZy4)

# TypeScript Quick Setup

```bash
# Initialize a new Node.js project
npm init -y

# Install TypeScript locally as a development dependency
npm install typescript --save-dev

# Generate a default tsconfig.json configuration file
npx tsc --init

# Display all available TypeScript compiler options and flags
npx tsc --help

# Compile all .ts files into .js files based on tsconfig.json
npx tsc

# Run a TypeScript file directly using Node.js
node fileName.ts

# Check types across the project without generating .js files
npx tsc --noEmit

# Check types for a single specific file without generating .js files
npx tsc --noEmit path/to/file.ts
```

## Use `tsx` While Learning (Fast & No `.js` Files) (If Needed)

Install `tsx` as a development dependency to run `.ts` files in memory without creating `.js` files or modifying `tsconfig.json`:

```bash
npm install -D tsx
npx tsx fileName.ts
```

- Solves the issue where Node strip-only TypeScript rejects constructor parameter properties

### Keyboard Shortcuts (VS Code — macOS)

Add the following shortcut to **Keyboard Shortcuts (JSON)** (`Preferences: Open Keyboard Shortcuts (JSON)` via `Cmd + Shift + P`) to run the currently open `.ts` file with `Cmd + R`:

```json
[
  {
    "key": "cmd+r",
    "command": "runCommands",
    "args": {
      "commands": [
        {
          "command": "workbench.action.terminal.focus"
        },
        {
          "command": "workbench.action.terminal.sendSequence",
          "args": {
            "text": "node '${relativeFile}'\u000D"
          }
        },
        {
          "command": "workbench.action.focusActiveEditorGroup"
        }
      ]
    },
    "when": "editorTextFocus && editorLangId == 'typescript'"
  },

  {
    "key": "shift+cmd+r",
    "command": "runCommands",
    "args": {
      "commands": [
        {
          "command": "workbench.action.terminal.focus"
        },
        {
          "command": "workbench.action.terminal.sendSequence",
          "args": {
            "text": "npx tsx '${relativeFile}'\u000D"
          }
        },
        {
          "command": "workbench.action.focusActiveEditorGroup"
        }
      ]
    },
    "when": "editorTextFocus && editorLangId == 'typescript'"
  }
]
```
