import { ChatInputCommandInteraction, SlashCommandBuilder, Client } from "discord.js";
import { Embed } from "../helpers/embedBuilder";

export default {
    data: new SlashCommandBuilder()
        .setName("help")
        .setDescription('helpful command to get a list of all commands and their descriptions')
    ,
    guild: false,
    async execute(interaction: ChatInputCommandInteraction, client: Client) {
        await interaction.deferReply();

        const commands: any = {};

        client.commands.forEach((command) => {
            commands[command.data.name] = command.data.description;
        })

        const embed = Embed.simple("Command list", `${Object.entries(commands).map(([name, description]) => `**/${name}** - ${description}`).join("\n")}`);

        await interaction.editReply({ embeds: [embed] });

    }
};