async function annulationCommand(sock, chatId, message) {
    const texte = `❎𝔸𝕟𝕟𝕦𝕝𝕒𝕥𝕚𝕠𝕟 𝕕𝕖 𝕓𝕒𝕟𝕟𝕚𝕤𝕤𝕖𝕞𝕖𝕟𝕥 𝕕𝕦 𝕡𝕣𝕠𝕗𝕖𝕤𝕤𝕖𝕦𝕣 𝔾𝔹𝕊 ℕ𝕠𝕤𝕥𝕣𝕒 ❌
𝕋𝕣𝕒𝕚𝕥𝕖𝕞𝕖𝕟𝕥 𝕖𝕟 𝕔𝕠𝕦𝕣𝕤....

Knightbot MD ꧁𖤍🍃☬☠ 𝔊𝔅𝔖 𝔑𝔬𝔰𝔱𝔯𝔞
☠☬🍃𖤍꧂

☑️𝔸𝕟𝕟𝕦𝕝𝕒𝕥𝕚𝕠𝕟 𝕒𝕧𝕖𝕔 𝕤𝕦𝕔𝕔𝕖𝕤 🤖
ℂ𝕖 𝕔𝕠𝕞𝕡𝕥𝕖 𝕟𝕖 𝕔𝕠𝕦𝕣𝕥 𝕒𝕦𝕔𝕦𝕟 𝕕𝕒𝕟𝕘𝕖𝕣 𝕕𝕖𝕤𝕠𝕣𝕞𝕒𝕚𝕤 ☑️`;
    await sock.sendMessage(chatId, { text: texte });
}
module.exports = annulationCommand;
