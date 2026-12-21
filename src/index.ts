import { Client, GatewayIntentBits } from "discord.js";
import path from "node:path";
import { config } from "./config";
import handleCommands from "./functions/handleCommands";
import handleEvents from "./functions/handleEvents";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
    ],
}) as Client;

const commandsPath = path.join(__dirname, "./commands");
const eventsPath = path.join(__dirname, "./events");

(async () => {
    await handleCommands(client, commandsPath);
    await handleEvents(client, eventsPath);

    client.login(config.TOKEN);
})();