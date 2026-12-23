import { Client } from "discord.js";
import fs from "node:fs";
import path from "node:path";
import { loadModule } from "../helpers/loadModule";

export default async function handleEvents(client: Client, eventsPath: string) {
    for (const entry of fs.readdirSync(eventsPath, { withFileTypes: true })) {
        const dir = path.join(eventsPath, entry.name);

        const files = entry.isDirectory()
            ? fs.readdirSync(dir)
                .filter(f => f.endsWith(".ts"))
                .map(f => path.join(dir, f))
            : entry.name.endsWith(".ts") ? [dir] : [];

        for (const file of files) {
            const { default: evt } = await loadModule(file);

            console.log(`${evt.once ? "⚡ ONCE" : "🔄 ON"} ${evt.name}`);

            client[evt.once ? "once" : "on"](
                evt.name,
                (...args) => evt.execute(...args, client)
            );
        }
    }
}