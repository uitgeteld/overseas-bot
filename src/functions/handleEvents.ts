import { Client } from "discord.js";
import { loadModule } from "../helpers/loadModule";

export default async function handleEvents(client: Client, eventsPath: string) {
    const glob = new Bun.Glob("**/*.ts");

    for await (const file of glob.scan({ cwd: eventsPath, absolute: true })) {
        const { default: evt } = await loadModule(file);

        client[evt.once ? "once" : "on"](
            evt.name,
            (...args) => evt.execute(...args, client)
        );
    }

    console.log(`✅ Loaded ${client.eventNames().length} events`);
}