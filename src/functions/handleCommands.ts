
import { Client, Collection, REST, Routes } from "discord.js";
import { config } from "../config";
import { loadModule } from "../helpers/loadModule";

export default async function handleCommands(client: Client, commandsPath: string) {
    client.commands = new Collection();
    const body = [];
    const glob = new Bun.Glob("**/*.ts");

    for await (const file of glob.scan({ cwd: commandsPath, absolute: true })) {
        const { default: command } = await loadModule(file);
        client.commands.set(command.data.name, command);

        body.push({
            ...command.data.toJSON(),
            integration_types: command.guild ? [0] : [0, 1],
            contexts: command.guild ? [0] : [0, 1, 2],
        });
    }

    await new REST()
        .setToken(config.DISCORD_TOKEN)
        .put(Routes.applicationCommands(config.CLIENT_ID), { body });

    console.log(`✅ Loaded ${body.length} commands`);
}