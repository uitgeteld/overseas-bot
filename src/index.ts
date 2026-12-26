import { Client, GatewayIntentBits } from "discord.js";
import handleEvents from "./functions/handleEvents";
import handleCommands from "./functions/handleCommands";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
    ],
});

(async () => {
    await handleEvents(client, "src/events");
    await handleCommands(client, "src/commands");

    client.login(process.env.DISCORD_TOKEN);
})();