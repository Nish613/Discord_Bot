const { SlashCommandBuilder } = require('discord.js');
// Import your developerId from the config file in the root folder
const { developerId } = require('../../config.json'); 

module.exports = {
    data: new SlashCommandBuilder()
        .setName('reload')
        .setDescription('Reloads a command.')
        .addStringOption((option) => 
            option.setName('command')
                .setDescription('The command to reload.')
                .setRequired(true)
        ),
    async execute(interaction) {
        // --- SECURITY CHECK ---
        // Now it securely checks the ID from your config file!
        if (interaction.user.id !== developerId) {
            return interaction.reply({ 
                content: 'You do not have permission to use this command!', 
                ephemeral: true 
            });
        }
        // ----------------------

        const commandName = interaction.options.getString('command', true).toLowerCase();
        const command = interaction.client.commands.get(commandName);
        
        if (!command) {
            return interaction.reply(`There is no command with name \`${commandName}\`!`);
        }   

        delete require.cache[require.resolve(`./${command.data.name}.js`)];

        try {
            const newCommand = require(`./${command.data.name}.js`);
            interaction.client.commands.set(newCommand.data.name, newCommand);
            await interaction.reply({ 
                content: `Command \`${newCommand.data.name}\` was reloaded successfully!`,
                ephemeral: true 
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: `There was an error while reloading a command \`${command.data.name}\`:\n\`${error.message}\``,
                ephemeral: true
            });
        }
    },
};