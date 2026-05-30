const { SlashCommandBuilder } = require('discord.js');
const serviceService = require('../../services/service.service');
const userService = require('../../services/user.service');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ppcreateservice')
    .setDescription('Create a service for your linked VyomXpress user')
    .addStringOption((option) =>
      option.setName('name').setDescription('Service name').setRequired(true)
    )
    .addStringOption((option) =>
      option.setName('description').setDescription('Service description').setRequired(false)
    ),

  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    const user = await userService.getUserByDiscordId(interaction.user.id);
    const service = await serviceService.createService({
      name: interaction.options.getString('name', true),
      description: interaction.options.getString('description') || null,
      userId: user.id,
    });

    await interaction.editReply(
      `Service created successfully. ID: ${service.id}, Name: ${service.name}, Status: ${service.status}.`
    );
  },
};
