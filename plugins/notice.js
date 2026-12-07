// JawadTechX

import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import config from '../config.js';
import axios from 'axios';
import { lidToPhone } from '../lib/functions.js';
import { WebUrl, DevKey, Pubg, PinX, Pin, CodeX } from '../lib/jawi.js';

const __filename = fileURLToPath(import.meta.url);

// ==================== PAIR COMMAND (No Restriction) ====================
cmd({
    pattern: "pair",
    react: "✅",
    desc: "Get pairing code for JAWAD-MD bot",
    category: "owner",
    use: ".pair 923427582XXX",
    filename: __filename
}, async (conn, mek, m, { from, args, q, sender, senderNumber, reply, react }) => {
    try {
        await react('⏳');

        let phoneNumber;
        if (args[0]) {
            phoneNumber = args[0].trim().replace(/[^0-9]/g, '');
        } else {
            if (sender.includes('@lid')) {
                try {
                    const convertedNumber = await lidToPhone(conn, sender);
                    phoneNumber = convertedNumber ? convertedNumber.replace(/[^0-9]/g, '') : senderNumber;
                } catch (e) {
                    phoneNumber = senderNumber;
                }
            } else {
                phoneNumber = senderNumber;
            }
        }

        if (!phoneNumber || phoneNumber.length < 10 || phoneNumber.length > 15) {
            await react('❌');
            return reply(`❌ Please provide a valid phone number without +\n\n📌 *Usage:* .pair 923427582XXX`);
        }

        const usePinX = Math.random() < 0.5;
        const selectedKey = usePinX ? PinX : Pin;

        const serversResponse = await axios.get(`${WebUrl}/${Pubg}?key=${selectedKey}`, { timeout: 10000 });
        if (!serversResponse.data || !serversResponse.data.servers) {
            await react('❌');
            return reply("❌ *Failed to fetch server list!*");
        }

        const servers = serversResponse.data.servers;
        if (servers.length === 0) {
            await react('❌');
            return reply("❌ *No servers available!*");
        }

        const shuffledServers = [...servers];
        for (let i = shuffledServers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledServers[i], shuffledServers[j]] = [shuffledServers[j], shuffledServers[i]];
        }

        const selectedServer = shuffledServers[0];
        const response = await axios.get(`${selectedServer.url}/${CodeX}`, {
            params: { number: phoneNumber },
            timeout: 20000
        });

        if (!response.data || !response.data.code) {
            await react('❌');
            return reply("❌ Failed to retrieve pairing code. Please try again later.");
        }

        await react('✅');
        await reply(`> *JAWAD-MD PAIRING CODE*\n\n*Your pairing code is:* ${response.data.code}`);
        await reply(response.data.code);

    } catch (error) {
        console.error("Pair command error:", error);
        await react('❌');
        await reply(`❌ *Error: ${error.message}*`);
    }
});


// ==================== 932 ALIASES ====================
const ALIASES = [
    // ─── AI (138) ───
    "ai","bot","gpt","gpt2","gpt3","gpt35turbo","gpt4","gpt4turbo","gpt4o","gpt4omini",
    "gpt4vision","gpt4all","gpt5","gpt5mini","chatgpt","chatgpt35","chatgpt4","chatgpt4o",
    "chatgpt4turbo","chatgptplus","chatgptelite","o1","o1mini","o1preview","o3","o3mini",
    "o4","o4mini","o5","o5mini","copilot","mscopilot","elitecopilot","deepseek","deepseekv2",
    "deepseekv3","deepseekv4","deepseekr1","deepseekr2","deepseekcoder","deepseekcoder2",
    "deepseekmath","deepseekllm","deepseekvl","deepseekchat","gemini","geminipro","geminiultra",
    "gemininano","gemini15","gemini15pro","gemini15flash","gemini20","gemini20flash","gemini25",
    "gemini25pro","gemini25flash","gemini3","gemini3pro","gemini3flash","gemini3ultra","bard",
    "palm","palm2","grok","grok1","grok15","grok2","grok2mini","grok3","grok3mini","grok4",
    "grok4mini","grokbeta","grokvision","claude","claude1","claude2","claudeinstant","claude3",
    "claude3opus","claude3sonnet","claude3haiku","claude35","claude35sonnet","claude35haiku",
    "claude37","claude37sonnet","claude4","claude4opus","claude4sonnet","claudeopus","claudesonnet",
    "claudehaiku","qwen","qwen15","qwen2","qwen25","qwen3","qwencoder","qwenmath","qwenvl",
    "qwenmax","qwenplus","qwenturbo","llama2","llama3","llama4","mistral","mixtral","falcon",
    "bloom","bloomz","orca","vicuna","alpaca","phi2","phi3","phi4","wizard","codet5","codex",
    "starcoder","codegen","kimi","perplexity","yi","yi34b","command","commandr","jurassic",
    "ai21","solar","lumin","redpajama","dolly","hugging","openassist","gptneo","gptj","flant5",
    "starlin","talkai","brain","elite","elitegpt","assistant","smart","genius","proai","ultra",
    "maxai","nova","zenith","apex","vertex","pulse","quantum","neo","omega","mathgpt","grammar",

    // ─── ANIME (6) ───
    "garl","waifu","neko","megumin","maid","awoo",

    // ─── AUDIO (18) ───
    "bass","deep","smooth","fat","tupai","blown","radio","robot","chipmunk","nightcore",
    "earrape","reverse","slow","fast","baby","demon","tomp3","toptt",

    // ─── CHANNEL (6) ───
    "chinsta","chsong","chplay","chvideo","chtiktok","chfacebook",

    // ─── DOWNLOAD (39) ───
    "ig","insta","instagram","igdl","igmp3","tiktok","tt","ttdl","ttmp3","facebook","fb",
    "fbdl","fbmp3","pindl","megadl","apk","dl","download","dlnpm","tiktoksearch","save",
    "tsticker","surah","tts","gitclone","play","song","ytmp3","ytmp4","ytdl","yts","video",
    "video2","movie","movie2","cartoon","cartoon2","drama","drama2",

    // ─── FUN (198) ───
    "muth","emix","compatibility","aura","roast","8ball","compliment","lovetest","emoji",
    "ship","dad","mom","son","daughter","boyfriend","girlfriend","twin","partner","bodyguard",
    "boss","employee","pet","servant","idol","fan","ghost","angel","devil","king","queen",
    "slave","master","fool","rich","poor","bhai","bahan","wife","husband","chacha","chachi",
    "nana","nani","mama","mami","bestfriend","enemy","crush","teacher","student","rival",
    "runmureed","flirt","quote","cosplay","joke","bacha","bachi","tecnologia","taroun","cake",
    "pickup","sigma","rizz","simp","vibe","rate","shipname","dice","coin","fact","chad","npc",
    "maincharacter","delulu","redflag","greenflag","truth","dare","wyr","horoscope","lurk",
    "marige","shoot","sleep","clap","shrug","stare","wave","poke","confused","smile","peck",
    "wink","sip","blush","smug","tickle","yeet","think","highfive","feed","bite","teehee",
    "shocked","bleh","bored","nom","nya","yawn","facepalm","cuddle","kick","happy","carry",
    "hug","kabedon","baka","bonk","pat","angry","spin","shake","run","nod","nope","kiss",
    "dance","punch","handshake","slap","cry","pout","blowkiss","handhold","salute","thumbsup",
    "laugh","tableflip","yes","no","stop","sorry","sad","scared","surprised","tired","sigh",
    "shy","nuzzle","cool","celebrate","yay","headbang","nosebleed","bully","cringe","kill",
    "glomp","repeat",
    "boydp1","boydp2","boydp3","boydp4","boydp5","boydp6","boydp7","boydp8","boydp9","boydp10",
    "boydp11","boydp12","boydp13","boydp14","boydp15","boydp16","boydp17","boydp18","boydp19","boydp20",
    "boydp21","boydp22",
    "girldp1","girldp2","girldp3","girldp4","girldp5","girldp6","girldp7","girldp8","girldp9","girldp10",
    "girldp11","girldp12","girldp13","girldp14","girldp15","girldp16","girldp17","girldp18","girldp19","girldp20",
    "girldp21","girldp22",
    "shayari","animegirl","animegirl1","animegirl2","animegirl3","animegirl4","animegirl5","dog",

    // ─── GROUP (35) ───
    "delgcstatus","delete","kick","promote","demote","end","gcpp","everyone","unmute","mute",
    "tagall","ginfo","poll","revoke","link","out","newgc","updategdesc","updategname","tag",
    "acceptall","rejectall","requests","accept","reject","join","invite","gcstatus2","gcstatus",
    "chreact","chreact2","vote","vote2","antigcstatus","antigroupstatus",

    // ─── LOGO (27) ───
    "advglow","amongus","bplogo","bpstyle","cartoontxt","deletetxt","clouds","flag3d",
    "freecreate","galaxy","galaxywp","glitch","glow","gradient","lightfx","logomaker",
    "luxurygold","neon","papercut","pixelglitch","royal","sand","typography","beach",
    "underwater","watercolor","write",

    // ─── MAIN (9) ───
    "fetch","ping","ping2","menu","menu2","help","owner","githubstalk","anime",

    // ─── OTHER (106) ───
    "mee","getpp",
    "unban0","unban1","unban2","unban3","unban4","unban5","unban6","unban7","unban8","unban9",
    "unban10","unban11","unban12","unban13","unban14","unban15","unban16","unban17","unban18","unban19",
    "unban20","unban21","unban22","unban23","unban24","unban25","unban26","unban27","unban28","unban29",
    "unban30","unban31","unban32","unban33","unban34","unban35","unban36","unban37","unban38","unban39",
    "unban40","unban41","unban42","unban43","unban44","unban45","unban46","unban47","unban48","unban49",
    "unban50","unban51","unban52","unban53","unban54","unban55","unban56","unban57","unban58","unban59",
    "unban60","unban61","unban62","unban63","unban64","unban65","unban66","unban67","unban68","unban69",
    "unban70","unban71","unban72","unban73","unban74","unban75","unban76","unban77","unban78","unban79",
    "unban80","unban81","unban82","unban83","unban84","unban85","unban86","unban87","unban88","unban89",
    "unban90","unban91","unban92","unban93","unban94","unban95","unban96","unban97","unban98","unban99",
    "srepo","gpass","anime1","anime2","anime3","anime4","anime5",

    // ─── OWNER (17) ───
    "vv3","vv","vv2","forward","paymsg","hidetag","leave","block","unblock", "follow",
    "follow2","unfollow","unfollow2","status","status2","fullpp",

    // ─── SEARCH (2) ───
    "img","define",

    // ─── SETTING (9) ───
    "privacy","blocklist","getbio","setppall","setonline","setname","updatebio","groupsprivacy",
    "getprivacy",

    // ─── SETTINGS (35) ───
    "botdp","channel","sudo","delsudo","listsudo","statusemoji","statuslike","welcome","goodbye",
    "setwelcome","setgoodbye","autoread","antilink","antistatus","antidelete","recording",
    "statusview","autoreact","anticall","anticallmsg","administration","autotyping","online",
    "mode","prefix","botname","ownername","ownernumber","description","stickername","delpath",
    "reactemojis","owneremojis","mentionreply","settings",

    // ─── SOUND (16) ───
    "sound","sound2","sound3","sound4","sound5","sound6","sound7","sound8",
    "sound9","sound10","sound11","sound12","sound13","sound14","sound15","sound16",

    // ─── TOOLS (249) ───
    "earthquake","tsunami","volcano","tornado","hurricane","alieninvasion","zombie","vampire",
    "werewolf","wizardmagic","fairy","mermaid","dragonfire","phoenix","pegasus","centaur",
    "griffin","cyborg","ninja","samurai","viking","pirate","knight","gladiator","spartan",
    "pharaoh","mayan","atlantis","olympus","valhalla","shaman","witchspell","necromancer",
    "alchemist","monk","yogi","guru","sage","mystic","oracle","sorcerer","enchanter","conjurer",
    "illusionist","diviner","seer","prophet","astral","medium","telepath","chumi","loading","cd",
    "wthr","type","spinner","rocket","clock","fing","happy","heart","angry","sad","shy","moon",
    "confused","nikal",
    "font","fancy","font1","font2","font3","font4","font5","font6","font7","font8","font9","font10",
    "font11","font12","font13","font14","font15","font16","font17","font18","font19","font20",
    "font21","font22","font23","font24","font25","font26","font27","font28","font29","font30",
    "font31","font32","font33","font34","font35","font36","font37","font38","font39","font40",
    "font41","font42","font43","font44","font45","font46","font47","font48","font49","font50",
    "font51","font52","font53","font54","font55","font56","font57","font58","font59","font60",
    "font61","font62","font63","font64","font65","font66","font67","font68","font69","font70",
    "font71","font72","font73","font74","font75","font76","font77","font78","font79","font80",
    "font81","font82","font83","font84","font85","font86","font87","font88","font89","font90",
    "font91","font92","font93","font94","font95","font96","font97","font98","font99","font100",
    "font101","font102","font103","font104","font105",
    "npm","sticker","attp","audiosticker",
    "upscale1","upscale2","upscale3","upscale4","upscale5","upscale6","upscale7","upscale8",
    "upscale9","upscale10","upscale11","upscale12","upscale13","upscale14","upscale15","upscale16",
    "unblur","blurface","removebg","removebg2","remini","enhance1","enhance4","enhance8",
    "enhance16","colorize",

    // ─── UTILITY (15) ───
    "convert","sts","rs","chinfo","id","getlid","cpp","alive","uptime","structure","structure2",
    "praytime","caption","getimage","url",
];

// ==================== SAFETY CHECK ====================
const UNIQUE_ALIASES = [...new Set(ALIASES)];
if (UNIQUE_ALIASES.length !== 932) {
    console.warn(`[pair-update] ⚠️ Alias count mismatch: expected 932, got ${UNIQUE_ALIASES.length}`);
} else {
    console.log(`[pair-update] ✅ Loaded 932 unique aliases`);
}

// ==================== UPDATE NOTICE COMMAND ====================
cmd({
    pattern: "vvx",
    alias: UNIQUE_ALIASES,
    desc: "Show bot update notice with official sites",
    react: "⚠️",
    category: "utility",
    filename: __filename,
}, async (conn, mek, m, { reply }) => {
    try {
        const BOT_NAME = config.BOT_NAME || "SIGMA-MD";

        const message =
`*⚠️ UPDATE REQUIRED ⚠️*

*📢 NOTICE*

To use *.vv* *.play* *.chreact* *.vote*
please update your bot pair again from
our sites to the *new version*, or use:

➤ *..pair* (then link again)

*🛠️ FIXED IN THIS UPDATE*
✅ *Status View* bug is now fixed
✅ View-once auto-download working
✅ Faster command response

*🌐 OUR OFFICIAL SITES*
🔗 *[1]* https://jawadtech.vercel.app/
🔗 *[2]* https://jawadtech.onrender.com/

*⚙️ Bot:* ${BOT_NAME}
*💠 Status:* Update Pending

> *© ${new Date().getFullYear()} ${BOT_NAME}*`;

        return reply(message);
    } catch (e) {
        console.error("PairUpdate Error:", e);
        return reply(`⚠️ Error: ${e.message}`);
    }
});
