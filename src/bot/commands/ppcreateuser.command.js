const { SlashCommandBuilder } = require('discord.js');
const authService = require('../../services/auth.service');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ppcreateuser')
    .setDescription('Create a VyomXpress user linked to your Discord account')
    .addStringOption((option) =>
      option.setName('username').setDescription('Unique username').setRequired(true)
    )
    .addStringOption((option) =>
      option.setName('email').setDescription('Email address').setRequired(true)
    )
    .addStringOption((option) =>
      option.setName('password').setDescription('Password').setRequired(true)
    ),

  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    const result = await authService.signup({
      username: interaction.options.getString('username', true),
      email: interaction.options.getString('email', true),
      password: interaction.options.getString('password', true),
      discordId: interaction.user.id,
    });

    await interaction.editReply(
      `User created successfully. Username: ${result.user.username}. Your Discord account is now linked.`
    );
  },
};
