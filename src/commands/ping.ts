import { ChatInputCommandInteraction, SlashCommandBuilder, Client } from "discord.js";
import { Embed } from "../helpers/embedBuilder";

export default {
    data: new SlashCommandBuilder()
        .setName("ping")
        .setDescription('helpful command to check if the bot is online and responsive')
    ,
    guild: false,
    async execute(interaction: ChatInputCommandInteraction, client: Client) {
        await interaction.deferReply();

        const ping = client.ws.ping;

        await interaction.editReply({ embeds: [Embed.simple("", `🏓 Pong! \nPing: ${ping}ms \nLatency: ${Date.now() - interaction.createdTimestamp}ms`)] });
    }
};