const { Client, Collection, Events, GatewayIntentBits } = require('discord.js');
const env = require('../config/env');
const logger = require('../config/logger');
const ppcreateuser = require('./commands/ppcreateuser.command');
const ppcreateservice = require('./commands/ppcreateservice.command');
const ppgetuser = require('./commands/ppgetuser.command');

const commands = [ppcreateuser, ppcreateservice, ppgetuser];

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.commands = new Collection();

for (const command of commands) {
  client.commands.set(command.data.name, command);
}

client.once(Events.ClientReady, (readyClient) => {
  logger.info(`Discord bot logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) {
    return;
  }

  const command = interaction.client.commands.get(interaction.commandName);

  if (!command) {
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    logger.error(error);

    const payload = {
      content: error.message || 'Something went wrong while processing this command.',
      ephemeral: true,
    };

    if (interaction.deferred || interaction.replied) {
      await interaction.editReply(payload);
    } else {
      await interaction.reply(payload);
    }
  }
});

async function startBot() {
  if (!env.discord.token) {
    logger.warn('DISCORD_TOKEN is not configured. Skipping Discord bot startup.');
    return;
  }

  await client.login(env.discord.token);
}

module.exports = { client, commands, startBot };
