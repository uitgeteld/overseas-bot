
import { Client, Interaction, MessageFlags } from "discord.js";

export default {
    name: "interactionCreate",
    once: false,

    async execute(interaction: Interaction, client: Client) {
        if (!interaction.isChatInputCommand()) return;

        const command = client.commands.get(interaction.commandName);
        if (!command) return;

        try {
            await command.execute(interaction, client);
        } catch (error) {
            console.error(`[${interaction.commandName}]`, error);

            const message = "There was an error while executing this command!";

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: message }).catch(console.error);
            } else {
                await interaction.reply({
                    content: message,
                    flags: MessageFlags.Ephemeral,
                }).catch(console.error);
            }
        }
    },
};
