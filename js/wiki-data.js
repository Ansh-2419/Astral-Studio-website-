/* Wiki content — generated from the addon files. Edit freely. {IMG} = images folder. */
window.WIKI = {
 "addons": [
  {
   "id": "beast-trophy",
   "name": "Beast Trophies",
   "tagline": "Collect a trophy of every mob",
   "thumb": "addon-beast-trophy.jpg",
   "accent": "#F59E0B",
   "version": "1.6.0",
   "mc": "1.26.0+",
   "kind": "Standalone",
   "tags": [
    "trophy",
    "decoration",
    "redstone",
    "mobs"
   ],
   "sections": [
    {
     "id": "overview",
     "title": "Overview",
     "icon": "info",
     "body": "<p><strong>Beast Trophies</strong> adds a collectible trophy block for <strong>89 vanilla mobs</strong> — from the humble Chicken to the Ender Dragon. Every trophy is a decorative display block with its own mob-face texture, and it also comes in a <strong>slab variant</strong> so you can build full trophy walls and shelves.</p>\n<p>Trophies drop at random when <em>you</em> defeat a mob, and when powered with redstone they play that mob's signature sound. It is a standalone addon: <strong>no other pack is required</strong>.</p>",
     "keywords": "trophy trophies decoration collect standalone mobs blocks"
    },
    {
     "id": "getting",
     "title": "Getting Trophies",
     "icon": "drop",
     "body": "<p>Trophies are earned, not crafted. When a <strong>player</strong> kills a supported mob there is a chance it drops that mob's trophy at the spot where it died.</p>\n<div class=\"w-stats\"><div class=\"w-stat\"><b>20%</b><span>Normal mobs</span></div><div class=\"w-stat\"><b>10%</b><span>Bosses (Ender Dragon &amp; Wither)</span></div></div>\n<ul><li>The kill must be made by a player — mobs killed by lava, falls, or other mobs do not drop trophies.</li>\n<li>The <code>doMobLoot</code> game rule must be <strong>on</strong>; with it off, no trophies drop.</li>\n<li>The <strong>Ender Dragon</strong> usually dies high above the void, so its trophy drops <strong>at the player</strong> instead of at the dragon.</li>\n<li>Creative-mode players can also grab every trophy from the creative inventory, sorted into Hostile, Passive and Boss groups.</li></ul>",
     "keywords": "drop chance 20% 10% loot player kill domobloot dragon boss rate farm"
    },
    {
     "id": "placing",
     "title": "Placing &amp; Redstone Sounds",
     "icon": "bolt",
     "body": "<p>Trophies face you when placed (they rotate to the four cardinal directions) and are a compact <strong>10×16×10</strong> pixel block, so they fit neatly on shelves.</p>\n<p>Every trophy is also a <strong>redstone consumer</strong>: when it receives a redstone signal it switches to its <em>powered</em> state and plays the mob's sound (a Cow trophy moos, a Creeper trophy hisses and so on). Combine them with buttons, pressure plates or observers for doorbells, jump-scares and puzzle rooms.</p>\n<ul><li>The sound plays once each time the block becomes powered.</li><li>Trophies take about <strong>15 seconds</strong> to mine and have an explosion resistance of 10.</li><li>A handful of trophies — Zombie, Creeper, Wither, Piglin and Zombified Piglin — ship with custom recorded sound files.</li></ul>",
     "keywords": "redstone sound noise place rotate powered doorbell mining hardness explosion"
    },
    {
     "id": "slabs",
     "title": "Slab Variants",
     "icon": "layers",
     "body": "<p>Every trophy has a matching <strong>slab</strong> version: a full-size block with stone-slab sides and top that carries the mob face, ideal for walls and display cabinets.</p>\n<div class=\"w-recipe\"><div class=\"w-recipe-in\"><span class=\"w-chip\">Any Trophy</span><span class=\"w-plus\">+</span><span class=\"w-chip\">Smooth Stone Slab</span></div><span class=\"w-arrow\">→</span><div class=\"w-recipe-out\"><span class=\"w-chip w-chip-out\">Trophy (Slab)</span></div></div>\n<p>The recipe is shapeless and is crafted in a <strong>crafting table</strong>. Slabs react to redstone in exactly the same way as normal trophies.</p>",
     "keywords": "slab recipe craft smooth stone shapeless crafting table variant"
    },
    {
     "id": "catalog",
     "title": "Trophy Catalog",
     "icon": "grid",
     "type": "catalog",
     "body": "<p>All <strong>89</strong> trophies. Use the filters to browse by type, or the wiki search bar to jump straight to a mob.</p>",
     "keywords": "list all mobs catalog every trophy hostile passive boss"
    },
    {
     "id": "tech",
     "title": "Technical Notes",
     "icon": "code",
     "body": "<ul>\n<li>Requires Minecraft Bedrock <code>1.26.0</code>+ and the <code>@minecraft/server</code> scripting module <code>2.5.0</code>.</li>\n<li>Namespace: <code>utilitycraft:</code> — e.g. <code>utilitycraft:cow_trophy</code> and <code>utilitycraft:cow_trophy_slab</code>.</li>\n<li>Both the Behavior Pack and Resource Pack must be enabled for the world.</li>\n<li>Block state: <code>utilitycraft:powered</code> (true / false). Custom block component: <code>utilitycraft:trophy</code>.</li>\n<li>Give a trophy with <code>/give @s utilitycraft:wither_trophy</code>.</li></ul>",
     "keywords": "version api scripting namespace command give state component manifest requirements"
    },
    {
     "id": "faq",
     "title": "FAQ",
     "icon": "help",
     "type": "faq",
     "faq": [
      [
       "Do I need UtilityCraft or any other addon?",
       "No. Beast Trophies is fully standalone."
      ],
      [
       "Why am I not getting any drops?",
       "Check that <code>doMobLoot</code> is on and that you (not another mob or the environment) land the killing blow. Drop chance is only 20% (10% for bosses), so it can take several kills."
      ],
      [
       "Can I craft a trophy?",
       "Trophies themselves only drop from mobs (or come from creative mode). Only the slab version is crafted."
      ],
      [
       "Where is the Ender Dragon trophy dropped?",
       "At your feet — the dragon usually dies over the void."
      ]
     ],
     "keywords": "questions help problem not dropping dependency"
    }
   ],
   "mobs": [
    {
     "id": "allay",
     "name": "Allay",
     "group": "passive"
    },
    {
     "id": "armadillo",
     "name": "Armadillo",
     "group": "passive"
    },
    {
     "id": "axolotl",
     "name": "Axolotl",
     "group": "passive"
    },
    {
     "id": "bat",
     "name": "Bat",
     "group": "passive"
    },
    {
     "id": "bee",
     "name": "Bee",
     "group": "passive"
    },
    {
     "id": "blaze",
     "name": "Blaze",
     "group": "hostile"
    },
    {
     "id": "bogged",
     "name": "Bogged",
     "group": "hostile"
    },
    {
     "id": "breeze",
     "name": "Breeze",
     "group": "hostile"
    },
    {
     "id": "camel",
     "name": "Camel",
     "group": "passive"
    },
    {
     "id": "camel_husk",
     "name": "Camel Husk",
     "group": "passive"
    },
    {
     "id": "cat",
     "name": "Cat",
     "group": "passive"
    },
    {
     "id": "cave_spider",
     "name": "Cave Spider",
     "group": "hostile"
    },
    {
     "id": "chicken",
     "name": "Chicken",
     "group": "passive"
    },
    {
     "id": "cod",
     "name": "Cod",
     "group": "passive"
    },
    {
     "id": "copper_golem",
     "name": "Copper Golem",
     "group": "passive"
    },
    {
     "id": "cow",
     "name": "Cow",
     "group": "passive"
    },
    {
     "id": "creaking",
     "name": "Creaking",
     "group": "hostile"
    },
    {
     "id": "creeper",
     "name": "Creeper",
     "group": "hostile"
    },
    {
     "id": "dolphin",
     "name": "Dolphin",
     "group": "passive"
    },
    {
     "id": "donkey",
     "name": "Donkey",
     "group": "passive"
    },
    {
     "id": "drowned",
     "name": "Drowned",
     "group": "hostile"
    },
    {
     "id": "elder_guardian",
     "name": "Elder Guardian",
     "group": "hostile"
    },
    {
     "id": "ender_dragon",
     "name": "Ender Dragon",
     "group": "boss"
    },
    {
     "id": "enderman",
     "name": "Enderman",
     "group": "hostile"
    },
    {
     "id": "endermite",
     "name": "Endermite",
     "group": "hostile"
    },
    {
     "id": "evoker",
     "name": "Evoker",
     "group": "hostile"
    },
    {
     "id": "fox",
     "name": "Fox",
     "group": "passive"
    },
    {
     "id": "frog",
     "name": "Frog",
     "group": "passive"
    },
    {
     "id": "ghast",
     "name": "Ghast",
     "group": "hostile"
    },
    {
     "id": "glow_squid",
     "name": "Glow Squid",
     "group": "passive"
    },
    {
     "id": "goat",
     "name": "Goat",
     "group": "passive"
    },
    {
     "id": "guardian",
     "name": "Guardian",
     "group": "hostile"
    },
    {
     "id": "happy_ghast",
     "name": "Happy Ghast",
     "group": "passive"
    },
    {
     "id": "hoglin",
     "name": "Hoglin",
     "group": "hostile"
    },
    {
     "id": "horse",
     "name": "Horse",
     "group": "passive"
    },
    {
     "id": "husk",
     "name": "Husk",
     "group": "hostile"
    },
    {
     "id": "illusioner",
     "name": "Illusioner",
     "group": "hostile"
    },
    {
     "id": "iron_golem",
     "name": "Iron Golem",
     "group": "passive"
    },
    {
     "id": "llama",
     "name": "Llama",
     "group": "passive"
    },
    {
     "id": "magma_cube",
     "name": "Magma Cube",
     "group": "hostile"
    },
    {
     "id": "mooshroom",
     "name": "Mooshroom",
     "group": "passive"
    },
    {
     "id": "mule",
     "name": "Mule",
     "group": "passive"
    },
    {
     "id": "nautilus",
     "name": "Nautilus",
     "group": "passive"
    },
    {
     "id": "ocelot",
     "name": "Ocelot",
     "group": "passive"
    },
    {
     "id": "panda",
     "name": "Panda",
     "group": "passive"
    },
    {
     "id": "parched",
     "name": "Parched",
     "group": "hostile"
    },
    {
     "id": "parrot",
     "name": "Parrot",
     "group": "passive"
    },
    {
     "id": "phantom",
     "name": "Phantom",
     "group": "hostile"
    },
    {
     "id": "pig",
     "name": "Pig",
     "group": "passive"
    },
    {
     "id": "piglin",
     "name": "Piglin",
     "group": "hostile"
    },
    {
     "id": "piglin_brute",
     "name": "Piglin Brute",
     "group": "hostile"
    },
    {
     "id": "pillager",
     "name": "Pillager",
     "group": "hostile"
    },
    {
     "id": "polar_bear",
     "name": "Polar Bear",
     "group": "passive"
    },
    {
     "id": "pufferfish",
     "name": "Pufferfish",
     "group": "passive"
    },
    {
     "id": "rabbit",
     "name": "Rabbit",
     "group": "passive"
    },
    {
     "id": "ravager",
     "name": "Ravager",
     "group": "hostile"
    },
    {
     "id": "salmon",
     "name": "Salmon",
     "group": "passive"
    },
    {
     "id": "sheep",
     "name": "Sheep",
     "group": "passive"
    },
    {
     "id": "shulker",
     "name": "Shulker",
     "group": "hostile"
    },
    {
     "id": "silverfish",
     "name": "Silverfish",
     "group": "hostile"
    },
    {
     "id": "skeleton",
     "name": "Skeleton",
     "group": "hostile"
    },
    {
     "id": "skeleton_horse",
     "name": "Skeleton Horse",
     "group": "passive"
    },
    {
     "id": "slime",
     "name": "Slime",
     "group": "hostile"
    },
    {
     "id": "sniffer",
     "name": "Sniffer",
     "group": "passive"
    },
    {
     "id": "snow_golem",
     "name": "Snow Golem",
     "group": "passive"
    },
    {
     "id": "spider",
     "name": "Spider",
     "group": "hostile"
    },
    {
     "id": "squid",
     "name": "Squid",
     "group": "passive"
    },
    {
     "id": "stray",
     "name": "Stray",
     "group": "hostile"
    },
    {
     "id": "strider",
     "name": "Strider",
     "group": "passive"
    },
    {
     "id": "sulfur_cube",
     "name": "Sulfur Cube",
     "group": "passive"
    },
    {
     "id": "tadpole",
     "name": "Tadpole",
     "group": "passive"
    },
    {
     "id": "trader_llama",
     "name": "Trader Llama",
     "group": "passive"
    },
    {
     "id": "tropical_fish",
     "name": "Tropical Fish",
     "group": "passive"
    },
    {
     "id": "turtle",
     "name": "Turtle",
     "group": "passive"
    },
    {
     "id": "vex",
     "name": "Vex",
     "group": "hostile"
    },
    {
     "id": "villager",
     "name": "Villager",
     "group": "passive"
    },
    {
     "id": "vindicator",
     "name": "Vindicator",
     "group": "hostile"
    },
    {
     "id": "wandering_trader",
     "name": "Wandering Trader",
     "group": "passive"
    },
    {
     "id": "warden",
     "name": "Warden",
     "group": "hostile"
    },
    {
     "id": "witch",
     "name": "Witch",
     "group": "hostile"
    },
    {
     "id": "wither",
     "name": "Wither",
     "group": "boss"
    },
    {
     "id": "wither_skeleton",
     "name": "Wither Skeleton",
     "group": "hostile"
    },
    {
     "id": "wolf",
     "name": "Wolf",
     "group": "passive"
    },
    {
     "id": "zoglin",
     "name": "Zoglin",
     "group": "hostile"
    },
    {
     "id": "zombie",
     "name": "Zombie",
     "group": "hostile"
    },
    {
     "id": "zombie_horse",
     "name": "Zombie Horse",
     "group": "passive"
    },
    {
     "id": "zombie_nautilus",
     "name": "Zombie Nautilus",
     "group": "passive"
    },
    {
     "id": "zombie_villager",
     "name": "Zombie Villager",
     "group": "hostile"
    },
    {
     "id": "piglinzombie",
     "name": "Zombified Piglin",
     "group": "hostile"
    }
   ],
   "groups": {
    "hostile": "Hostile",
    "passive": "Passive",
    "boss": "Boss"
   }
  },
  {
   "id": "answer-to-extinction",
   "name": "Answer to Extinction",
   "tagline": "Bring extinct species back to life",
   "thumb": "addon-answer-to-extinction.jpg",
   "accent": "#14B8A6",
   "version": "1.0.0",
   "mc": "1.21.0+",
   "kind": "Standalone",
   "tags": [
    "dna",
    "mobs",
    "boss",
    "taming"
   ],
   "sections": [
    {
     "id": "overview",
     "title": "Overview",
     "icon": "info",
     "body": "<p><strong>Answer to Extinction</strong> lets you bring extinct animals back to life. Collect <strong>DNA samples</strong> from living mobs with a syringe, splice them together in the <strong>Gene Bench</strong>, and inject the result to spawn a revived creature: the Dodo, Dire Wolf, Smilodon, Dorudon, Deer, Velociraptor and — with the rarest recipe — the colossal <strong>Mammoth boss</strong>.</p>\n<p>It is a standalone addon: <strong>no other pack is required</strong>. Most revived animals can be tamed and ridden.</p>",
     "keywords": "extinct revive dna dinosaur resurrect mobs standalone"
    },
    {
     "id": "quickstart",
     "title": "Quick Start",
     "icon": "flag",
     "body": "<ol class=\"w-steps\">\n<li><strong>Craft the base items.</strong> Make a DNA Matrix, then the Gene Bench, Empty Syringes, Spirit Gems and Fossils.</li>\n<li><strong>Collect DNA.</strong> Hold an Empty Syringe and hit a chicken, wolf, sheep, dolphin, goat, cow or cat to get a sample.</li>\n<li><strong>Splice.</strong> Put a DNA sample and its catalyst in the Gene Bench. A Modified DNA syringe comes out — or a Failed Syringe if the splice fails.</li>\n<li><strong>Revive.</strong> Right-click with the Modified DNA syringe to spawn the extinct mob at your feet.</li></ol>",
     "keywords": "start guide begin tutorial how to steps first"
    },
    {
     "id": "crafting",
     "title": "Crafting Recipes",
     "icon": "hammer",
     "body": "<div class=\"w-table-wrap\"><table class=\"w-table\"><thead><tr><th>Item</th><th>Type</th><th>Ingredients</th></tr></thead><tbody>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/dna_matrix.png\" alt=\"\" class=\"px\"> DNA Matrix</span></td><td>Shapeless</td><td>Netherite Ingot, Dragon's Breath, Chorus Fruit, Diamond</td></tr>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/gene_bench.png\" alt=\"\" class=\"px\"> DNA Experiment Bench</span></td><td>Shaped</td><td><code>GIG / IDI / GIG</code> — G: Glass, I: Iron Ingot, D: DNA Matrix</td></tr>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/empty_syringe.png\" alt=\"\" class=\"px\"> Empty Syringe</span></td><td>Shaped</td><td>Glass Bottle + Iron Nugget (side by side)</td></tr>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/empty_syringe.png\" alt=\"\" class=\"px\"> Empty Syringe (from Failed)</span></td><td>Shapeless</td><td>Failed Syringe <em>(recycles it into an Empty Syringe)</em></td></tr>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/sprit_gem.png\" alt=\"\" class=\"px\"> Spirit Gem</span></td><td>Shapeless</td><td>Bone Block, Diamond, Emerald</td></tr>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/fossil.png\" alt=\"\" class=\"px\"> Ancient Fossil</span></td><td>Shapeless</td><td>4× Bone Block, 2× Coal, Iron Ingot</td></tr>\n<tr><td><span class=\"w-item\"><img src=\"{IMG}wiki/answer-to-extinction/fossil_1.png\" alt=\"\" class=\"px\"> Ancient Fossil (Large)</span></td><td>Shapeless</td><td>4× Bone Block, 2× Block of Coal, Diamond</td></tr></tbody></table></div>",
     "keywords": "recipe craft ingredients matrix bench syringe spirit gem fossil netherite diamond"
    },
    {
     "id": "collecting",
     "title": "Collecting DNA",
     "icon": "drop",
     "body": "<p>Hold an <strong>Empty Syringe</strong> in your main hand and <strong>hit</strong> a supported mob. One syringe is used up and the matching sample goes into your inventory (or drops at your feet if it is full). A short cooldown stops you spamming samples.</p>\n<div class=\"w-chips\"><span class=\"w-chip\">Chicken</span><span class=\"w-chip\">Wolf</span><span class=\"w-chip\">Sheep</span><span class=\"w-chip\">Dolphin</span><span class=\"w-chip\">Goat</span><span class=\"w-chip\">Cow</span><span class=\"w-chip\">Cat</span></div>\n<p>Revived mobs can be sampled too: the <strong>Dodo</strong> gives a Chicken sample, the <strong>Dire Wolf</strong> a Wolf sample, and the Smilodon, Dorudon, Deer and Velociraptor give their own samples. Some mobs, such as chickens, dolphins and the revived Dodo and Dorudon, can also drop a sample from their loot table.</p>",
     "keywords": "dna sample syringe collect hit extract chicken wolf sheep dolphin goat cow cat"
    },
    {
     "id": "bench",
     "title": "The Gene Bench",
     "icon": "flask",
     "body": "<p>The <strong>DNA Experiment Bench</strong> has two input slots and three output slots. Place the <strong>DNA Sample</strong> in slot A and the <strong>Catalyst</strong> in slot B (order does not matter). The bench consumes one of each and produces the result.</p>\n<img class=\"w-shot px\" src=\"{IMG}wiki/answer-to-extinction/gene_bench_ui.png\" alt=\"Gene Bench interface\">\n<ul><li>The bench only works when <strong>all three output slots are empty</strong>.</li><li>Every recipe has a <strong>failure chance</strong>. On failure you receive a <em>Failed Syringe</em>, which can be crafted back into an Empty Syringe — nothing but the sample and catalyst is lost.</li></ul>",
     "keywords": "gene bench ui slots output fail failure chance crafting machine experiment"
    },
    {
     "id": "revival",
     "title": "Revival Recipes",
     "icon": "dna",
     "type": "recipes",
     "keywords": "dodo dire wolf smilodon dorudon deer velociraptor mammoth recipe splice fail chance spirit gem fossil"
    },
    {
     "id": "creatures",
     "title": "Revived Creatures",
     "icon": "paw",
     "type": "creatures",
     "body": "<p>Stats come straight from the addon's entity files.</p>",
     "keywords": "mobs creatures health damage speed stats tame ride"
    },
    {
     "id": "mammoth",
     "title": "The Mammoth (Boss)",
     "icon": "skull",
     "body": "<p>The Mammoth is the hardest revival: <strong>200 HP</strong>, a 50% splice failure rate and a three-phase fight that changes as it is hurt.</p>\n<div class=\"w-table-wrap\"><table class=\"w-table\"><thead><tr><th>Phase</th><th>Trigger</th><th>Damage</th><th>Speed</th><th>Extras</th></tr></thead><tbody>\n<tr><td>1</td><td>Full health</td><td>8</td><td>0.30</td><td>—</td></tr>\n<tr><td>2</td><td>≤ 66% HP</td><td>10</td><td>0.38</td><td>Enraged — angers nearby mammoths within 32 blocks</td></tr>\n<tr><td>3</td><td>≤ 33% HP</td><td>12</td><td>0.50</td><td>Full knockback resistance; angers mammoths within 48 blocks</td></tr></tbody></table></div>\n<p>Its attack animations also change in four stages (above 75%, 51–75%, 26–50% and 25% or below).</p>\n<h4>Loot</h4>\n<ul><li><strong>Guaranteed:</strong> 1× Nether Star.</li><li><strong>Plus 2–4 rolls</strong> of: Diamond (3–8), Emerald (2–6), Netherite Scrap (1–3), Ancient Debris (1–2), Bone (6–16) and Leather (4–10).</li></ul>",
     "keywords": "mammoth boss phase health 200 loot nether star diamond netherite fight enrage"
    },
    {
     "id": "taming",
     "title": "Taming &amp; Riding",
     "icon": "heart",
     "type": "taming",
     "keywords": "tame ride saddle feed heal bone milk bucket rotten flesh fish pet"
    },
    {
     "id": "tech",
     "title": "Technical Notes",
     "icon": "code",
     "body": "<ul><li>Requires Minecraft Bedrock <code>1.21.0</code>+ and the <code>@minecraft/server</code> module <code>1.15.0</code>.</li>\n<li>Namespace: <code>dna:</code> — e.g. <code>dna:mammoth</code>, <code>dna:dodo_syringe</code>, <code>dna:experiment_bench</code>.</li>\n<li>Enable both the Behavior and Resource pack. Spawn eggs are available for the revived mobs.</li>\n<li>Mammoth entity properties: <code>dna:phase</code>, <code>dna:attack_id</code>, <code>dna:is_attacking</code>.</li></ul>",
     "keywords": "version api scripting namespace dna spawn egg manifest requirements"
    },
    {
     "id": "faq",
     "title": "FAQ",
     "icon": "help",
     "type": "faq",
     "faq": [
      [
       "Do the extinct mobs spawn naturally?",
       "No. They only appear when you inject a Modified DNA syringe (or use spawn eggs in creative)."
      ],
      [
       "My splice failed — did I lose everything?",
       "You lose the sample and catalyst, but get a Failed Syringe that crafts back into an Empty Syringe."
      ],
      [
       "Which recipe is the hardest?",
       "The Mammoth: Cow sample + Large Ancient Fossil with a 50% failure chance."
      ],
      [
       "Do I need other addons?",
       "No — it is standalone."
      ]
     ],
     "keywords": "questions help spawn natural fail lost"
    }
   ],
   "recipes": [
    {
     "mob": "Dodo",
     "a": "Chicken DNA",
     "b": "Spirit Gem",
     "fail": 25
    },
    {
     "mob": "Dire Wolf",
     "a": "Wolf DNA",
     "b": "Spirit Gem",
     "fail": 35
    },
    {
     "mob": "Dorudon",
     "a": "Dolphin DNA",
     "b": "Spirit Gem",
     "fail": 25
    },
    {
     "mob": "Deer",
     "a": "Goat DNA",
     "b": "Cow DNA",
     "fail": 20
    },
    {
     "mob": "Smilodon",
     "a": "Cat DNA",
     "b": "Spirit Gem",
     "fail": 30
    },
    {
     "mob": "Velociraptor",
     "a": "Chicken DNA",
     "b": "Ancient Fossil",
     "fail": 25
    },
    {
     "mob": "Mammoth",
     "a": "Cow DNA",
     "b": "Ancient Fossil (Large)",
     "fail": 50
    }
   ],
   "creatures": [
    {
     "name": "Dodo",
     "hp": 8,
     "dmg": null,
     "spd": 0.25,
     "tame": "—",
     "note": "Passive; drops chicken loot."
    },
    {
     "name": "Deer",
     "hp": 12,
     "dmg": null,
     "spd": 0.3,
     "tame": "—",
     "note": "Comes in 3 coat variants."
    },
    {
     "name": "Dire Wolf",
     "hp": 20,
     "dmg": 6,
     "spd": 0.3,
     "tame": "Bone · 15%",
     "note": "Rideable once tamed."
    },
    {
     "name": "Dorudon",
     "hp": 25,
     "dmg": 2,
     "spd": 0.12,
     "tame": "Raw/cooked fish · 33%",
     "note": "Swims and walks; rideable with a saddle."
    },
    {
     "name": "Smilodon",
     "hp": 30,
     "dmg": 8,
     "spd": 0.35,
     "tame": "Milk Bucket · 90%",
     "note": "Rideable once tamed."
    },
    {
     "name": "Velociraptor",
     "hp": 30,
     "dmg": 7,
     "spd": 0.45,
     "tame": "Rotten Flesh · 25%",
     "note": "Fastest creature; rideable with a saddle."
    },
    {
     "name": "Mammoth",
     "hp": 200,
     "dmg": "8 → 12",
     "spd": 0.3,
     "tame": "—",
     "note": "Boss with 3 phases (see below)."
    }
   ],
   "taming": [
    {
     "mob": "Dire Wolf",
     "item": "Bone",
     "chance": "15%",
     "feed": "Pork, beef, chicken, rabbit, mutton, rotten flesh"
    },
    {
     "mob": "Smilodon",
     "item": "Milk Bucket",
     "chance": "90%",
     "feed": "Beef, pork, chicken, mutton"
    },
    {
     "mob": "Velociraptor",
     "item": "Rotten Flesh",
     "chance": "25%",
     "feed": "Any meat; saddle to ride"
    },
    {
     "mob": "Dorudon",
     "item": "Fish (cod, salmon, tropical fish, pufferfish…)",
     "chance": "33%",
     "feed": "Any fish or meat; saddle to ride"
    }
   ]
  }
 ],
 "discord": "https://discord.gg/YOUR-INVITE"
};
