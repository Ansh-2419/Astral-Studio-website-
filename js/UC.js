/* =====================================================================
   UC.js — UTILITY CRAFT  (edit this file by hand)
   ---------------------------------------------------------------------
   Used by: the Extensions, Home and Studio pages and the Wiki.

   banner      the video + title at the top of the Extensions page
   root        the MAIN addon (shown big). There is only one.
   extensions  the smaller cards (2 per row on phones, 4 on PC)

   FIELDS
     id         unique, lowercase, no spaces
     type       'addon', 'world' or 'resource'  (which Studio row it sits in)
     title      name on the card
     desc       short text on the card
     shortNote  text on the back of the card on the home page (optional)
     by         creator name. Home and Studio only list projects by
                MasterAatib, Dev_Ansh or AnshBeingReal
     thumb      file inside /images/  OR a full https:// link
     cfUrl      CurseForge page   (null = no button)
     mcpdlUrl   MCPEDL page       (null = no button)
     links      extra buttons, e.g. [{ type: 'website', url: 'https://…' }]
     downloads  plain number, e.g. 11740 is shown as 11.7K
     likes      stars 🌟, plain number
                (both are shown exactly as typed here; nothing updates them for you)
     community  true = made by someone outside ASTRAL (card says "Community")

   Numbers last checked: 12 Dec 2026.
   TO ADD AN EXTENSION: copy one { … } block, paste it, change the values.
   ===================================================================== */
window.ASTRAL_UC = {
    id: 'utility-craft',
    label: 'Utility Craft',

    banner: {
        title: 'Utility Craft Extensions',
        video: 'images/videos/utility_video.webm',     // 👈 put your Utility Craft video here
        fallbackVideo: 'images/hero.webm',       // plays until the file above exists
        poster: '',
    },

    root: {
        id: 'utilitycraft',
        type: 'addon',
        title: 'UtilityCraft',
        desc: 'The base automation pack: machines, generators, spawners, bonsais and fluid systems. Install it before the extensions below.',
        by: 'Dorios Studios',
        thumb: 'https://media.forgecdn.net/avatars/thumbnails/1960/887/256/256/639213336091843013.png',
        cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/utilitycraft',
        mcpdlUrl: 'https://mcpedl.com/utilitycraft/',
        downloads: 671261,
        likes: 1400,
    },

    extensions: [
        {
            id: 'advance-chemistry',
            type: 'addon',
            title: 'Advanced Chemistry',
            desc: 'Refineries, cracking towers and a renewable fuel chain from crops to diesel and petrol.',
            shortNote: 'Requires UtilityCraft. Adds deeper resource processing and factory automation.',
            by: 'Dev_Ansh',
            thumb: 'https://media.forgecdn.net/attachments/1835/488/1000272474-png.png',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/advance-chemistry',
            mcpdlUrl: 'https://mcpedl.com/advance-chemistry/',
            downloads: 5100,
            likes: 26,
        },
        {
            id: 'utility-quest-book',
            type: 'addon',
            title: 'Utility Questbook',
            desc: '803 quests across 19 chapters that guide you through UtilityCraft and its companion addons.',
            shortNote: 'An unofficial quest book, from vanilla basics to endgame machines.',
            by: 'AnshBeingReal',
            thumb: 'https://media.forgecdn.net/attachments/2272/901/1000005325-png.png',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/utility-questbook',
            mcpdlUrl: 'https://mcpedl.com/utility-questbook/',
            downloads: 1516,
            likes: 16,
        },
        {
            id: 'project-bee',
            type: 'addon',
            title: 'Project Bee',
            desc: 'Automated bee production with hives, honey resources and centrifuge processing.',
            shortNote: 'Requires UtilityCraft. Manage hives and automate honey resources.',
            by: 'Dev_Ansh',
            thumb: 'https://media.forgecdn.net/avatars/thumbnails/2128/836/256/256/639279153596551894.png',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/utilitycraft-project-bee',
            mcpdlUrl: null,
            downloads: 611,
            likes: 18,
        },
    ],
};
