const { SlashCommandBuilder } = require('discord.js');
const userService = require('../../services/user.service');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ppgetuser')
    .setDescription('Get the VyomXpress user linked to your Discord account'),

  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    const user = await userService.getUserByDiscordId(interaction.user.id);
    const servicesCount = user.services ? user.services.length : 0;

    await interaction.editReply(
      `User found. Username: ${user.username}, Email: ${user.email}, Services: ${servicesCount}.`
    );
  },
};
