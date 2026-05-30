const { REST, Routes } = require('discord.js');
const env = require('../config/env');
const logger = require('../config/logger');
const { commands } = require('./client');

async function registerCommands() {
  if (!env.discord.token || !env.discord.clientId || !env.discord.guildId) {
    throw new Error('DISCORD_TOKEN, DISCORD_CLIENT_ID, and DISCORD_GUILD_ID are required');
  }

  const rest = new REST({ version: '10' }).setToken(env.discord.token);
  const commandPayload = commands.map((command) => command.data.toJSON());

  await rest.put(
    Routes.applicationGuildCommands(env.discord.clientId, env.discord.guildId),
    { body: commandPayload }
  );

  logger.info(`Registered ${commandPayload.length} Discord slash commands`);
}

registerCommands().catch((error) => {
  logger.error(error);
  process.exit(1);
});
