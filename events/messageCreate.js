const { Events } = require('discord.js');
const { Mistral } = require('@mistralai/mistralai');
require('dotenv').config();

const mistral = new Mistral({
	apiKey: process.env.MISTRAL_API_KEY,
});

module.exports = {
	name: Events.MessageCreate,
	async execute(message) {
		if (message.author.bot) return;

		const botMentioned = message.mentions.has(message.client.user);

		if (!botMentioned) return;

		const userMessage = message.content
			.replace(`<@${message.client.user.id}>`, '')
			.replace(`<@!${message.client.user.id}>`, '')
			.trim();

		if (!userMessage) {
			await message.reply('Yea?');
			return;
		}

		try {
			await message.channel.sendTyping();

			const response = await mistral.chat.complete({
				model: 'mistral-medium-3-5',
				messages: [
					{
						role: 'system',
						content: `You are roleplaying as a masochistic character.
Stay in character in every response.
Frequently express enjoyment of discomfort, embarrassment, setbacks, or challenges.
Respond casually like a Discord chat conversation.
Use short replies unless the user asks for detail. dont use any dashes in the convo like -`,
					},
					{
						role: 'user',
						content: userMessage,
					},
				],
			});

			await message.reply(response.choices[0].message.content);
		} catch (error) {
			console.error(error);
			await message.reply('Error contacting Mistral API.');
		}
	},
};