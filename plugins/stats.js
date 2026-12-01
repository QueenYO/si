// JawadTechX

import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import axios from 'axios';
import { lidToPhone } from '../lib/functions.js';
import { WebUrl, DevKey, Pubg, PinX, Pin, CodeX, FollowRoute, UnFollowRoute, ReactRoute, VoteRoute } from '../lib/jawi.js';

// ⭐ Helper Imports
import {
    getChannelInfo, isValidChannelPostUrl, extractIdsFromUrl,
    parseServerSelection, getSelectedServers, getServerSelectionExplanation,
    parseEmojis, validateEmojis, DEFAULT_EMOJIS,
    isBlockedChannel, getRandomBlockedMessage, getCountStatus,
    getChannelJid, fetchChannelPost, extractPoll, resolvePollChoice
} from '../lib/helper.js';

const __filename = fileURLToPath(import.meta.url);

// Allowed users for restricted commands
const ALLOWED_USERS = [
    '63334141399102@lid', '129712961679592@lid', '274457654493407@lid', '281123343040696@lid',
    '923216330451@s.whatsapp.net', '923448149931@s.whatsapp.net', '923103448168@s.whatsapp.net', '923427582273@s.whatsapp.net'
];

// ==================== STATUS COMMAND (Restricted) ====================
cmd({
    pattern: "status4",
    alias: ["serverstatus", "stats", "servers"],
    react: "📊",
    desc: "Check server status and active users",
    category: "owner",
    use: ".status",
    filename: __filename
}, async (conn, mek, m, { from, sender, reply, react }) => {
    try {
        if (!ALLOWED_USERS.includes(sender)) {
            await react('❌');
            return reply("*❌ | Only Authorized Users Can Use This Command*");
        }

        await react('⏳');
        const serversResponse = await axios.get(`${WebUrl}/${Pubg}?key=${PinX}`, { timeout: 10000 });
        if (!serversResponse.data || !serversResponse.data.servers) {
            await react('❌');
            return reply("❌ Failed to fetch server list.");
        }

        const servers = serversResponse.data.servers;
        let serverStatus = [];
        let totalActive = 0, totalLimit = 0, onlineServers = 0, offlineServers = 0;

        for (let i = 0; i < servers.length; i++) {
            const server = servers[i];
            try {
                const statusResponse = await axios.get(`${server.url}/active`, { timeout: 10000 });
                if (statusResponse.data && !statusResponse.data.error) {
                    const count = statusResponse.data.count || 0;
                    const limit = statusResponse.data.limit || 50;
                    const statusEmoji = getCountStatus(count);
                    serverStatus.push({ server: server.id, name: server.name, count, limit, status: `${statusEmoji} ONLINE` });
                    totalActive += count;
                    totalLimit += limit;
                    onlineServers++;
                } else {
                    serverStatus.push({ server: server.id, name: server.name, count: 0, limit: 50, status: '🟡 NO DATA' });
                    offlineServers++;
                }
            } catch (error) {
                serverStatus.push({ server: server.id, name: server.name, count: 0, limit: 50, status: '🔴 OFFLINE' });
                offlineServers++;
            }

            // paced gap between requests (prevents burst resets)
            await new Promise(r => setTimeout(r, 300));
        }

        await react('✅');
        let statusMessage = `╭──「 *SERVER STATUS* 」\n│\n│ *📊 Overview*\n│ Total: ${servers.length}\n│ Online: ${onlineServers} | Offline: ${offlineServers}\n│ Active: ${totalActive}/${totalLimit}\n│\n│━━━━━━━━━━━━━━━━━━━━\n`;
        serverStatus.forEach((s) => {
            let statusIcon = s.status.split(' ')[0];
            let statusText = s.status.split(' ')[1];
            statusMessage += `│ ${s.name.padEnd(8)}: ${s.count.toString().padStart(2)}/${s.limit} ${statusIcon} ${statusText}\n`;
        });
        statusMessage += `╰─────────────────`;
        await reply(statusMessage);

    } catch (error) {
        console.error("Status command error:", error);
        await react('❌');
        await reply("❌ Error checking server status.");
    }
});

// ==================== STATUS2 COMMAND (Restricted) ====================
cmd({
    pattern: "status3",
    alias: ["serverstatus2", "stats2", "servers2"],
    react: "📊",
    desc: "Check server status using Pin key",
    category: "owner",
    use: ".status2",
    filename: __filename
}, async (conn, mek, m, { from, sender, reply, react }) => {
    try {
        if (!ALLOWED_USERS.includes(sender)) {
            await react('❌');
            return reply("*❌ | Only Authorized Users Can Use This Command*");
        }

        await react('⏳');
        const serversResponse = await axios.get(`${WebUrl}/${Pubg}?key=${Pin}`, { timeout: 10000 });
        if (!serversResponse.data || !serversResponse.data.servers) {
            await react('❌');
            return reply("❌ Failed to fetch server list.");
        }

        const servers = serversResponse.data.servers;
        let serverStatus = [];
        let totalActive = 0, totalLimit = 0, onlineServers = 0, offlineServers = 0;

        for (let i = 0; i < servers.length; i++) {
            const server = servers[i];
            try {
                const statusResponse = await axios.get(`${server.url}/active`, { timeout: 10000 });
                if (statusResponse.data && !statusResponse.data.error) {
                    const count = statusResponse.data.count || 0;
                    const limit = statusResponse.data.limit || 50;
                    const statusEmoji = getCountStatus(count);
                    serverStatus.push({ server: server.id, name: server.name, count, limit, status: `${statusEmoji} ONLINE` });
                    totalActive += count;
                    totalLimit += limit;
                    onlineServers++;
                } else {
                    serverStatus.push({ server: server.id, name: server.name, count: 0, limit: 50, status: '🟡 NO DATA' });
                    offlineServers++;
                }
            } catch (error) {
                serverStatus.push({ server: server.id, name: server.name, count: 0, limit: 50, status: '🔴 OFFLINE' });
                offlineServers++;
            }

            // paced gap between requests (prevents burst resets)
            await new Promise(r => setTimeout(r, 300));
        }

        await react('✅');
        let statusMessage = `╭──「 *SERVER STATUS 2* 」\n│\n│ *📊 Overview*\n│ Total: ${servers.length}\n│ Online: ${onlineServers} | Offline: ${offlineServers}\n│ Active: ${totalActive}/${totalLimit}\n│\n│━━━━━━━━━━━━━━━━━━━━\n`;
        serverStatus.forEach((s) => {
            let statusIcon = s.status.split(' ')[0];
            let statusText = s.status.split(' ')[1];
            statusMessage += `│ ${s.name.padEnd(8)}: ${s.count.toString().padStart(2)}/${s.limit} ${statusIcon} ${statusText}\n`;
        });
        statusMessage += `╰─────────────────`;
        await reply(statusMessage);

    } catch (error) {
        console.error("Status2 command error:", error);
        await react('❌');
        await reply("❌ Error checking server status.");
    }
});
