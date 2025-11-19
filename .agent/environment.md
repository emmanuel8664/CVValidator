# Development Environment Configuration

This document tracks the development environment configuration for this machine.

**Last Updated**: 2025-11-19

## System Information

- **Operating System**: macOS
- **Architecture**: ARM64 (Apple Silicon)
- **Shell**: zsh

## Installed Development Tools

### Node.js Ecosystem

| Tool | Version | Installation Method | Install Date |
|------|---------|---------------------|--------------|
| NVM | v0.40.1 | Script (curl) | 2025-11-19 |
| Node.js | v25.2.1 | NVM | 2025-11-19 |
| npm | v11.6.2 | Bundled with Node.js | 2025-11-19 |

**NVM Location**: `~/.nvm/`

**NVM Configuration**: 
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
```

### System Developer Tools

- **Xcode Command Line Tools**: ✅ Installed (2025-11-19)

## Project-Specific Setup

### cv-screen-ai

**Project Type**: React + Vite + TypeScript

**Dependencies Installed**: 2025-11-19
- Total packages: 174
- Security vulnerabilities: 0

**Environment Variables** (`.env.local`):
- `GEMINI_API_KEY`: Configured

**Development Server**:
- Command: `npm run dev` or `./node_modules/.bin/vite`
- Local URL: http://localhost:3000/
- Network URL: http://192.168.18.48:3000/

## Notes for Future Projects

1. **NVM Usage**: Always ensure NVM is loaded before running npm/node commands
2. **Path to binaries**: If npm scripts fail, use `./node_modules/.bin/<command>` directly
3. **Turbo Mode**: The setup-nodejs workflow has turbo annotations for automated setup
4. **API Keys**: Remember to configure `.env.local` files for projects requiring API keys

## Useful Commands

```bash
# Load NVM in current session
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Check Node.js version
node --version

# Check npm version
npm --version

# List installed Node.js versions
nvm ls

# Install project dependencies
npm install

# Run development server
npm run dev
```
