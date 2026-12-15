/* =====================================================================
   GC.js — GENSHIN X CRAFT  (edit this file by hand)
   ---------------------------------------------------------------------
   Used by: the Extensions, Home and Studio pages and the Wiki.
   Same fields as UC.js (the field list is explained at the top of that file).

   Numbers last checked: 12 Dec 2026.
   ===================================================================== */
window.ASTRAL_GC = {
    id: 'genshin-x-craft',
    label: 'Genshin X Craft',

    banner: {
        title: 'Genshin X Craft Extensions',
        video: 'images/videos/genshin_video.webm',                  // 👈 put your Genshin video here
        fallbackVideo: '',
        poster: 'images/projects/genshin-x-craft.webp',       // shown until the video exists
        posterPosition: 'center 68%',                         // which part of the picture to keep
    },

    root: {
        id: 'genshin-x-craft',
        type: 'addon',
        title: 'Genshin x Craft V2',
        desc: 'Genshin Impact weapons, outfits, mobs and companions in Minecraft Bedrock.',
        by: 'MasterAatib',
        thumb: 'projects/genshin-x-craft.webp',
        cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/genshin-x-craft',
        mcpdlUrl: 'https://mcpedl.com/genshin-x-craft/',
        links: [{ type: 'website', url: 'https://masteraatib.github.io/strawberry-productions/pages/genshin_x_craft.html' }],
        downloads: 11740,
        likes: 53,
    },

    // These two come from your mockup. They are NOT from the ASTRAL developers'
    // profiles, so they are marked community: true. Delete a block to remove it.
    extensions: [
        {
            id: 'wind-glider',
            type: 'addon',
            title: 'Genshin Impact Wind Glider Elytra Pack',
            desc: 'Genshin Impact wind glider textures for Minecraft Bedrock.',
            community: true,
            thumb: 'https://media.forgecdn.net/attachments/737/241/08_17_2023_01_05_16_402_2.png',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/genshin-impact-wind-glider-elytra-pack-bedrock',
            mcpdlUrl: null,
            downloads: 6986,
            likes: 117,
        },
        {
            id: 'baron-bunny',
            type: 'addon',
            title: 'Baron Impact',
            desc: 'Adds Genshin Impact features to Bedrock, starting with the explosive Baron Bunny puppet.',
            by: 'Indobean',
            community: true,
            thumb: 'https://media.forgecdn.net/attachments/1747/759/mcpedl-png.png',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/baron-impact',
            mcpdlUrl: 'https://mcpedl.com/baron-impact/',
            downloads: 451,
            likes: 2,
        },
    ],
};
