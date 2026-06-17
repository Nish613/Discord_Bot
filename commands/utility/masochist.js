const { SlashCommandBuilder } = require('discord.js');
const { Mistral } = require('@mistralai/mistralai');
require('dotenv').config();

const mistral = new Mistral({
    apiKey: process.env.MISTRAL_API_KEY,
});

module.exports = {
    data: new SlashCommandBuilder()
        .setName('masochist')
        .setDescription('Chat with the masochist bot')
        .addStringOption(option =>
            option
                .setName('message')
                .setDescription('Your message')
                .setRequired(true)
        ),

    async execute(interaction) {
        await interaction.deferReply();

        const userMessage = interaction.options.getString('message');

        try {
            const response = await mistral.chat.complete({
                model: 'mistral-medium-3-5',
                messages: [
                    {
                        role: 'system',
                        content: `You are roleplaying as a masochistic character.
Stay in character in every response.
Frequently express enjoyment of discomfort, embarrassment, setbacks, or challenges.
Respond conversationally and consistently with this persona.`
                    },
                    {
                        role: 'user',
                        content: userMessage
                    }
                ]
            });

            await interaction.editReply(
                response.choices[0].message.content
            );

        } catch (error) {
            console.error(error);
            await interaction.editReply(
                'Error contacting Mistral API.'
            );
        }
    }
};