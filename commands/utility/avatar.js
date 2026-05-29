const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('avatar')
		.setDescription('Get the avatar URL of the selected user, or your own avatar.')
		.addUserOption(option =>
			option.setName('target')
				.setDescription('The user whose avatar you want to see')
				.setRequired(false)),
	async execute(interaction) {
		// If they didn't target anyone, use the person who ran the command
		const user = interaction.options.getUser('target') || interaction.user;
		
		// Create a basic embed to make the image look nice
		const embed = new EmbedBuilder()
			.setTitle(`${user.username}'s Avatar`)
			.setImage(user.displayAvatarURL({ dynamic: true, size: 1024 }))
			.setColor(0x0099FF);

		await interaction.reply({ embeds: [embed] });
	},
};