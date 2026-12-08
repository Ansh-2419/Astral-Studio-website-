/**
 * data.ts — ASTRAL Studio addon registry
 * Source TypeScript; compiled to js/data.js
 */
/* ─────────────────────────────────────────────────────────────────────────
   ADDON CARDS (index.html) — what you can set on every addon below

     cfUrl, mcpdlUrl   the two big buttons on the back of the card (leave null / delete to hide one)

     links: [ … ]      OPTIONAL extra SQUARE buttons for any other website.
                       Add a line = add a button.  Delete the line = remove the button.

   Each entry in links: [ … ] looks like ONE of these:

     1) A built-in platform (icon + colour come for free):
          { type: 'discord', url: 'https://discord.gg/your-invite' }
        types: discord, youtube, github, patreon, kofi, modrinth, x, twitch,
               reddit, instagram, bluesky, telegram, website (generic globe)

     2) Any other site, with its OWN icon:
          { url: 'https://example.com/wiki', label: 'Wiki', icon: 'images/icons/wiki.png', color: '#8B5CF6' }
        - url ..... where the button goes (must start with https://)
        - label ... name shown when you hover the button (also used by screen readers)
        - icon .... an image file (put it in images/icons/ — path starts at the site's root folder,
                    or use a full https:// link) OR paste raw <svg …> markup
        - color ... optional accent colour of the button (#rrggbb)

     You can also override a built-in type:  { type: 'discord', url: '…', label: 'Join our server', color: '#7289DA' }
   ───────────────────────────────────────────────────────────────────────── */
window.DATA = {
    comingSoon: [
        {
            id: 'limitless-power',
            title: 'Limitless Power',
            desc: 'An upcoming expansion that pushes Bedrock scripting and world-gen to its absolute limits. Stay tuned.',
            thumb: 'addon-coming-soon.jpg',
            cfUrl: null,
            mcpdlUrl: null,
            eta: 'TBA',
        },
    ],
    dorios: [
        {
            id: 'advance-chemistry',
            title: 'Advance Chemistry',
            desc: 'Chemical processing, fluid multiblocks, wireless I/O and reaction systems for DoriosCore worlds.',
            thumb: 'addon-advance-chemistry.png',
            shortNote: 'Requires UtilityCraft. Adds deep industrial progression, advanced resource processing & factory automation.',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/advance-chemistry',
            mcpdlUrl: 'https://mcpedl.com',
            // 👇 Optional extra square buttons — remove the // at the start of the lines to try it
            // links: [
            //     { type: 'discord', url: 'https://discord.gg/your-invite' },
            //     { type: 'youtube', url: 'https://www.youtube.com/@yourchannel' },
            //     { url: 'https://example.com/wiki', label: 'Wiki', icon: 'images/icons/wiki.png', color: '#8B5CF6' },
            // ],
        },
        {
            id: 'utility-quest-book',
            title: 'Utility Quest Book',
            desc: 'In-game quest book and objective tracker designed for DoriosCore worlds and custom adventures.',
            thumb: 'addon-utility-questbook.png',
            shortNote: '772 quests across 18 chapters — from vanilla basics to endgame machines. Built for UtilityCraft worlds.',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/utility-questbook',
            mcpdlUrl: 'https://mcpedl.com',
        },
        {
            id: 'project-bee',
            title: 'Project Bee',
            desc: 'Automated bee farming, hive management, and honey-based resource production for DoriosCore.',
            thumb: 'addon-project-bee.png',
            shortNote: 'Bee-powered automation for UtilityCraft. Manage hives, harvest honey and automate resource generation.',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/utilitycraft-project-bee',
            mcpdlUrl: 'https://mcpedl.com',
        },
    ],
    standalone: [
        {
            id: 'custom-quest-book',
            title: 'Custom Quest Book',
            desc: 'Bring custom quest chains, objectives and rewards to any Bedrock world — no DoriosCore required.',
            thumb: 'addon-custom-questbook.png',
            shortNote: 'Create custom quest maps, chapter progression & rewards. Includes an in-game quest editor. No dependencies.',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/addons/custom-questbook',
            mcpdlUrl: 'https://mcpedl.com',
        },
        {
            id: 'quick-action',
            title: 'Quick Action',
            desc: 'Bind scripts, commands, and entity spawners to custom items and trigger them in a single tap.',
            thumb: 'addon-quick-action.png',
            shortNote: 'One-tap quick-move for containers + fast craft button. Compatible with Project Chest, Better Containers & UtilityCraft.',
            cfUrl: 'https://www.curseforge.com/minecraft-bedrock/texture-packs/quick-actions-anas',
            mcpdlUrl: 'https://mcpedl.com',
        },
    ],
    // ─────────────────────────────────────────────────────────────────
    // TEAM — one entry = one card on pages/team.html. Add / remove / edit freely.
    //
    //   name ............ big name on the card
    //   desc ............ the developer's description
    //   cfUsername ...... CurseForge username, i.e. the part in
    //                     curseforge.com/members/<THIS>/projects
    //                     (the total downloads are looked up from it automatically)
    //   pfp ............. PROFILE PICTURE. "images/team/yourfile.png"  or a full https:// link.
    //                     Leave "" to show the initials circle instead.
    //   bg .............. BACKGROUND IMAGE of the card (fades into dark at the bottom).
    //                     Same rules as pfp. Leave "" for a soft glow in the "color" below.
    //   color, initials . used for the glow / initials circle when pfp / bg are empty
    //   buttonText ...... text on the pill button (optional, default "CurseForge Profile")
    //   buttonUrl ....... where the button goes (optional, default = their CurseForge profile)
    //   downloadsFallback  last-resort number, shown only if data/downloads.json can't be loaded
    //
    // Image paths start from the site's root folder — drop files into /images/team/.
    // ─────────────────────────────────────────────────────────────────
     team: [
        {
            name: "AnshBeingReal",
            role: "Developer",
            desc: "Bedrock Addon Developer 🛠️ Building custom mechanics, interactive quests & next-level gameplay experiences for Minecraft. Explore my projects and bring new life to your worlds!",
            cfUsername: "anshbeingreal",
            pfp: "https://media.forgecdn.net/avatars/2269/554/639319967056366457.png",   // e.g. "images/team/dev-ansh-pfp.png"
            bg: "../images/team/anas_dev_banner.webp",    // e.g. "images/team/dev-ansh-bg.jpg"
            initials: "DA",
            color: "#5B6CF6",
            downloadsFallback: 4200,
        },
        {
            name: "Dev_Ansh",
            role: "Developer",
            desc: "I am ansh a dev from india. I learn the basic from Dorios Studio, currently makeing mod for mainly as dorios studio expansion open for commission work.",
            cfUsername: "dev__ansh",
            pfp: "https://avatars.githubusercontent.com/u/264103668?v=4",
            bg: "../images/team/ansh_dev_banner.webp",
            initials: "DA",
            color: "#5B6CF6",
            buttonText: "CurseForge Profile",
            downloadsFallback: 5600,
        },
        {
            name: "MasterAatib",
            role: "Developer",
            desc: "Owner of Strawberry productions aka. SPHQ, Developer of 'Genshin X Craft'|.",
            cfUsername: "strawberryproductions",
            pfp: "https://media.forgecdn.net/avatars/1374/789/638892282111361832.png",
            bg: "https://i.pinimg.com/1200x/15/38/5b/15385b496b92328c13245d019b8e5bc5.jpg",
            initials: "MA",
            color: "#5B6CF6",
            buttonUrl:"https://masteraatib.github.io/strawberry-productions/",
            buttonText: "SPHQ Website",
            downloadsFallback: 234400,
        },
        // ... other members
    ],
};