# Overseas Bot

A Discord bot built with TypeScript, Discord.js v14 and Bun.

## Project Status

🚧 **Under Development**

Overseas Bot is currently being rebuilt from the ground up. The project has migrated to Bun, and the previous command system has been removed to make room for a fresh start.

## Coming Soon

Here's what I'm planning to add at first:

- [ ] User information commands
- [ ] Utility commands

*Features may change as development progresses.*

## Getting Started

### Requirements

- [Bun](https://bun.sh/) (latest version recommended)
- A Discord bot application ([Discord Developer Portal](https://discord.com/developers/applications))

### Setup

Clone the repository:

```bash
git clone https://github.com/uitgeteld/overseas-bot.git
cd overseas-bot
```

Install dependencies:

```bash
bun install
```

Create a `.env` file in the project root:

```env
DISCORD_TOKEN=your_discord_bot_token
CLIENT_ID=your_bot_application_id
```

### Running the Bot

Start the bot:

```bash
bun run start
```

For development:

```bash
bun run dev
```

## Development

Overseas Bot uses Bun for package management and runtime execution.

### Scripts

| Command | What it does |
|---------|--------------|
| `bun run dev` | Development mode with hot reload |
| `bun run build` | Build the project |
| `bun run start` | Start the bot |

## Changelog

- Migrated from Node.js/npm to Bun.
- Removed the previous command system.
- Started rebuilding the bot with a fresh structure.

## License

Apache License 2.0 - see [LICENSE](LICENSE).

## Author

**uitgeteld** - [GitHub](https://github.com/uitgeteld)

## Contributing

Issues and pull requests are welcome!

Feel free to check the [issues page](https://github.com/uitgeteld/overseas-bot/issues).