# AI Lead Qualifier

Instantly qualify leads using AI. Built by [AI Ops Expert](https://aiopsexpert.com).

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set your Anthropic API key:**
   ```bash
   # Create a .env file from the example
   cp .env.example .env
   # Edit .env and add your real API key
   ```

   Or set it directly in your shell:
   ```bash
   # Windows PowerShell
   $env:ANTHROPIC_API_KEY = "sk-ant-..."

   # macOS/Linux
   export ANTHROPIC_API_KEY="sk-ant-..."
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## How It Works

1. A prospect fills out the intake form (or click **"See a Demo"** to auto-fill)
2. The AI agent (Claude claude-sonnet-4-6) analyzes the submission
3. Three cards are generated instantly:
   - **Lead Score** — Hot/Warm/Cold rating with reasoning
   - **Personalized Email** — Ready-to-send first response
   - **CRM Action Card** — Deal stage, pipeline, routing, and automation suggestions

## Tech Stack

- React 19 + Vite
- Anthropic Claude API (claude-sonnet-4-6)
- Vanilla CSS design system
- No database, no login — fully self-contained
