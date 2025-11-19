---
description: Setup Node.js development environment on macOS
---

# Node.js Development Environment Setup

This workflow documents how to set up Node.js on a macOS system that doesn't have it installed yet.

## Environment Information

**Current Installation (as of 2025-11-19):**
- **Node.js Version**: v25.2.1
- **npm Version**: v11.6.2
- **NVM Version**: v0.40.1
- **Platform**: macOS (Apple Silicon/ARM64)
- **Installation Method**: NVM (Node Version Manager)

## Prerequisites

Before installing Node.js, ensure you have:

1. **Xcode Command Line Developer Tools** - Required for compiling native modules

## Installation Steps

### Step 1: Install Xcode Command Line Tools

```bash
xcode-select --install
```

This will open a popup window. Click "Install" and accept the terms. Wait for the installation to complete (may take several minutes).

### Step 2: Install NVM (Node Version Manager)

// turbo
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

NVM will be installed to `~/.nvm/`

### Step 3: Load NVM and Install Node.js

// turbo
```bash
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && nvm install node
```

This installs the latest version of Node.js and npm.

### Step 4: Verify Installation

// turbo
```bash
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && node --version && npm --version
```

You should see the installed versions of Node.js and npm.

## Using NVM in Future Sessions

Since NVM was installed, you need to load it in each terminal session. The installation script attempted to add these lines to your shell profile, but if they're not there, add them manually:

**Add to `~/.zshrc` (for zsh):**
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
```

After adding, reload your shell:
```bash
source ~/.zshrc
```

## Running Node.js Projects

Once Node.js is installed, you can run any Node.js project:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   
   Or if the script is not found, use the direct path:
   ```bash
   ./node_modules/.bin/vite  # For Vite projects
   ```

## Useful NVM Commands

- `nvm install node` - Install the latest Node.js version
- `nvm install 18` - Install a specific major version
- `nvm use 18` - Switch to Node.js version 18
- `nvm ls` - List installed Node.js versions
- `nvm current` - Show current active version
- `nvm alias default node` - Set default Node.js version

## Troubleshooting

### "command not found: npm" or "command not found: node"

Make sure NVM is loaded in your current session:
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
```

### Script not found when running npm commands

Use npx or the direct path to the binary:
```bash
npx vite
# or
./node_modules/.bin/vite
```

### Xcode Command Line Tools not installing

Try the manual approach:
1. Download from https://developer.apple.com/download/more/
2. Search for "Command Line Tools"
3. Download the version matching your macOS version
4. Install the downloaded package
