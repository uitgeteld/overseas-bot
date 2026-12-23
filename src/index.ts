import { Client, GatewayIntentBits } from "discord.js";
import handleEvents from "./functions/handleEvents";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
    ],
});

(async () => {
    await handleEvents(client, "src/events");

    client.login(process.env.DISCORD_TOKEN);
})();