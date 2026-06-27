const smallcaps = require("./smallcaps");
const convert = require("./converter");

require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  REST,
  Routes,
} = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("font")
    .setDescription("Convert text to small caps")
    .addStringOption((option) =>
      option
        .setName("text")
        .setDescription("Text to convert")
        .setRequired(true)
    ),
].map((command) => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

async function registerCommands() {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );

  console.log("Global slash commands registered.");
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "font") {
    const text = interaction.options.getString("text");
    const result = convert(text, smallcaps);

    await interaction.reply(`✿${result}༉`);
  }
});

registerCommands();
client.login(process.env.TOKEN);