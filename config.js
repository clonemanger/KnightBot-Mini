/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['9876543210'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['Knight Bot Mini'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: 'Knight Bot Mini',
    prefix: '.',
    sessionName: 'session',
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VUXZOiOBT9L3nVmgZEBaq6akTlS1DxA4WteYgQMIIBQxBhyv++Rff0zDzszva+hRvq3HPPOTffAclxiRaoAcp3UFB8hwx1R9YUCChAreIYUdAHEWQQKGBiWJuwDp1ScwipN7d2600N6UaCqm48+yadAo9d62uaz8tX8OyDojplOPwDoH2gy2WiI43n9fuFSKpl9/Kw0MXjgAtpUZuucaRZFQRa+gqeHSLEFJNkXpzRFVGYLVCzhph+jr45GWHncBl6ASdYSIwOey3crXpxBNfLIvIz1dvSno6Ic91/jv75LMzJzrKsB7cKXmpHMnVTbM29E6tR+XjYKXppT4fyagvmO/0SJwRFZoQIw6z5tO7pLOWrhOxkuhumbWm5nq4PJZHfRIftIrnvhETb7uytEPCfJH7kNLK6JMPFZZBzmz180BP0UyJz2PZdNmz9ttq8tHpcueLvxNf0Iyvp/9EdGYXgrW9BVrK22kdVwpZXs7r0NDNp250Q7oTd2OfuM8ibn6PvFgvrfLMeztBc9rZE3I2922IU7/cTaHn8sh7y/lCdRl7ZJL/oQ1bRP7FcGrCYHQUJM90kfpWe7CzUD2Eu4Uxeua25OSzqkYdEjj5yPyjX9fXI+05RzC/Y3gUr9UQl92UycGiMJ8Rejd3lzJolr28TpagxI6Dwzz6gKMElo5DhnHQ1QRj0AYzuWxRSxN7kBXzLjSjLhaY0llgSbeH+kPdcXT+M3Wm0r2o+Hd+4qlfdsPsK+qCgeYjKEkUGLllOGweVJUxQCZS/vvUBQQ/2blzXbsD3QYxpyfakKrIcRh+uflzCMMwrwrYNCafdAVGgcL/KiDFMkrLTsSKQhmd8R9MzZCVQYpiV6OeEiKIIKIxW6OfWTvOoE9477iRtYYmgD65vhuAIKEAQB5IsjuSxKHOK/LX8UneosCi+EMRAH2Rvf4m8LEg8JwljieNkRf7alZ8/6XVoEWIQZyVQwHQxTsow0efrRZtFqa5PpGQyTSbg1zgfuXjX/dgzZZSnZT1vrTa9rDi0mudHGB7rs3pN7vAxM/D05TyeTfPXfwABCrhoGhq0PJXYeOTk9km1tY18cLEl83OaabdAqgLfnznNRdvz/LYXD+hmFJ7dYLBe6sX9crndq3Sm4+vD9/m0Gfp0qKpdiPogQnccot+bPR7unPhnb5Hmt8zw+OP4xLnY4JdpyKeF5JDsct0b+nC6lip+qc6qJikM0fTC4yrAMT+JR4dZcTZWq+VxKrJmm3kxp9bviX3bmOzHS4XfstQZ1X3GGL0tPoGdff9p3DvvLl7cs/8bxI+X5F+2UfVe8Pp4s2xHdZpwaLbMuJwXmkA0yXSD3BZK9yEmdxHV9Q08n9/6oMggi3N6BQqAJKI5jkAf0Lzq8mqSOP9Ds6lqmqqbLLvBM1iyya8d2OErKhm8FkDhx/J4xMnyePz8GzDDtv05BwAA', //Paste your session here 
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/mruniquehacker/KnightBot-Mini/archive/refs/heads/main.zip', // URL to latest code zip for .update command
    
        // Sticker Configuration
        packname: 'Knight Bot',
    
        // Bot Behavior
        selfMode: false, // Private mode - only owner can use commands
        autoRead: false,
        autoTyping: false,
        autoBio: false,
        autoSticker: false,
        autoReact: false,
        autoReactMode: 'bot',
        autoDownload: false,
        
        // Group Settings Defaults
        defaultGroupSettings: {
          antilink: false,
          antilinkAction: 'delete', // 'delete', 'kick', 'warn'
          antitag: false,
          antitagAction: 'delete',
          antiall: false, // Owner only - blocks all messages from non-admins
          antiviewonce: false,
          antibot: false,
          antibotAction: 'warn', // 'warn' | 'kick'
          anticall: false, // Anti-call feature
          antigroupmention: false, // Anti-group mention feature
          antigroupmentionAction: 'delete', // 'delete', 'kick'
          antigroupstatus: false, // Block group status posts
          antigroupstatusAction: 'delete', // 'delete', 'kick'
          antisticker: false, // Stickers not allowed in group
          antistickerAction: 'delete', // 'delete', 'kick'
          antibadword: false, // Block bad words in group
          antibadwordAction: 'delete', // 'delete', 'kick', 'warn'
          welcome: false,
          welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
          goodbye: false,
          goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
          antiSpam: false,
          antiSpamAction: 'warn', // 'warn' | 'kick'
          antidelete: false,
          detect: false,
          chatbot: false,
          suppress: false, // Members get no command reply; owner and admins still can
          autosticker: false // Auto-convert images/videos to stickers
        },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: '',
      telegram: '8834454929:AAFObZTD28Aa4w7fh3FbpPcZyPlPIkyi5ew' // @BotFather token — required for .tg / .tgsticker
    },
    
    // KnightBot Mini media API (song/video/tiktok/facebook downloaders)
    // Optional backup host via YT_API_FALLBACK_URL (none by default)
    mediaApiUrl: (process.env.YT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    mediaApiFallbackUrl: (process.env.YT_API_FALLBACK_URL || '').replace(/\/$/, ''),
    mediaApiKey: process.env.YT_API_KEY || process.env.KNIGHT_API_KEY || 'knight',
    // KnightBot public API (reactions GIFs, etc.)
    knightApiUrl: (process.env.KNIGHT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    knightApiKey: process.env.KNIGHT_API_KEY || 'knight',
    princeApiUrl: (process.env.PRINCE_API_URL || 'https://api.princetechn.com').replace(/\/$/, ''),
    princeApiKey: process.env.PRINCE_API_KEY || 'prince',

    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/mruniquehacker',
      instagram: 'https://instagram.com/kngightbotmd',
      youtube: 'http://youtube.com/@mr_unique_hacker'
    }
};
  
