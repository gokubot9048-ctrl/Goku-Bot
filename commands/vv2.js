const { resolveViewOnce, toPayload } = require('./viewonce');
async function vv2Command(sock, chatId, message, senderId) {
  const fail = (text) => sock.sendMessage(chatId, { text }, { quoted: message });
  try {
    const dest = String(sock.user.id).replace(/:\d+@/, '@');
    const got = await resolveViewOnce(sock, chatId, message, 'vv2');
    if (!got) return;
    await sock.sendMessage(dest, toPayload(got));
    if (dest !== chatId) {
      await sock.sendMessage(chatId, { text: '✅ Sent to your DM.' }, { quoted: message });
    }
  } catch (error) {
    console.error('[vv2]', error?.message || error);
    await fail('❌ Error processing view-once message: ' + (error.message || 'Unknown error'));
  }
}
module.exports = vv2Command;
