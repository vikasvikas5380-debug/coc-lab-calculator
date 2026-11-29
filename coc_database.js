/**
 * Clash of Clans Comprehensive Game Data & Building Recognition Database
 * Version: 18.200.9 (Supercell Game Asset Logic & Texts Data)
 * Source: Supercell official game asset logic definitions & localization
 * Generated: 2026-11-29
 *
 * Maintains complete attributes for:
 * - All Home Village & Builder Base buildings
 * - Defenses, Resources, Army, Walls, Hero Altars, Traps, and Special structures
 * - Upgrade eligibility, upgrade timer capability, village distinction, and categories
 * - Full unknown ID detection, registration, and diagnostic reporting
 */

(function(global) {
    'use strict';

    const COC_DATABASE = {
        metadata: {
            gameVersion: "19.x (Town Hall 19)",
            dataSource: "Supercell Clash of Clans Game Data (ClashKing static_data.json + v18.200.9 CSV definitions)",
            totalBuildings: 109,
            totalTraps: 21,
            totalUnits: 100,
            totalSpells: 21,
            totalHeroes: 8,
            totalPets: 12,
            lastUpdated: "2026-11-29"
        },

        helpers: {
            93000000: { id: 93000000, name: "Builder's Apprentice", icon: "🔨", key: "builder" },
            93000001: { id: 93000001, name: "Lab Assistant", icon: "🧪", key: "lab" }
        },

        // Comprehensive Building Database
        BUILDINGS: {
    "1000000": {
        "id": 1000000,
        "name": "Army Camp",
        "internalName": "Army Camp",
        "tid": "TID_BUILDING_HOUSING",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 13,
        "icon": "⛺"
    },
    "1000001": {
        "id": 1000001,
        "name": "Town Hall",
        "internalName": "Town Hall",
        "tid": "TID_BUILDING_TOWN_HALL",
        "village": "home",
        "category": "Special",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 18,
        "icon": "🏛️"
    },
    "1000002": {
        "id": 1000002,
        "name": "Elixir Collector",
        "internalName": "Elixir Collector",
        "tid": "TID_BUILDING_ELIXIR_PUMP",
        "village": "home",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 17,
        "icon": "🧴"
    },
    "1000003": {
        "id": 1000003,
        "name": "Elixir Storage",
        "internalName": "Elixir Storage",
        "tid": "TID_BUILDING_ELIXIR_STORAGE",
        "village": "home",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 19,
        "icon": "🧪"
    },
    "1000004": {
        "id": 1000004,
        "name": "Gold Mine",
        "internalName": "Gold Mine",
        "tid": "TID_BUILDING_GOLD_MINE",
        "village": "home",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 17,
        "icon": "⛏️"
    },
    "1000005": {
        "id": 1000005,
        "name": "Gold Storage",
        "internalName": "Gold Storage",
        "tid": "TID_BUILDING_GOLD_STORAGE",
        "village": "home",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 19,
        "icon": "💰"
    },
    "1000006": {
        "id": 1000006,
        "name": "Barracks",
        "internalName": "Barracks",
        "tid": "TID_BUILDING_BARRACK",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 19,
        "icon": "⛺"
    },
    "1000007": {
        "id": 1000007,
        "name": "Laboratory",
        "internalName": "Laboratory",
        "tid": "TID_BUILDING_LABORATORY",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 16,
        "icon": "⚗️"
    },
    "1000008": {
        "id": 1000008,
        "name": "Cannon",
        "internalName": "Cannon",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 21,
        "icon": "🛡️"
    },
    "1000009": {
        "id": 1000009,
        "name": "Archer Tower",
        "internalName": "Archer Tower",
        "tid": "TID_BUILDING_ARCHER_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 21,
        "icon": "🛡️"
    },
    "1000010": {
        "id": 1000010,
        "name": "Wall",
        "internalName": "Wall",
        "tid": "TID_BUILDING_WALL",
        "village": "home",
        "category": "Wall",
        "canUpgrade": true,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 19,
        "icon": "🧱"
    },
    "1000011": {
        "id": 1000011,
        "name": "Wizard Tower",
        "internalName": "Wizard Tower",
        "tid": "TID_BUILDING_WIZARD_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 17,
        "icon": "🛡️"
    },
    "1000012": {
        "id": 1000012,
        "name": "Air Defense",
        "internalName": "Air Defense",
        "tid": "TID_BUILDING_AIR_DEFENSE",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 16,
        "icon": "🛡️"
    },
    "1000013": {
        "id": 1000013,
        "name": "Mortar",
        "internalName": "Mortar",
        "tid": "TID_BUILDING_MORTAR",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 18,
        "icon": "🛡️"
    },
    "1000014": {
        "id": 1000014,
        "name": "Clan Castle",
        "internalName": "Clan Castle",
        "tid": "TID_BUILDING_ALLIANCE_CASTLE",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 14,
        "icon": "🏰"
    },
    "1000015": {
        "id": 1000015,
        "name": "Builder's Hut",
        "internalName": "Builders Hut",
        "tid": "TID_WORKER_BUILDING",
        "village": "home",
        "category": "Special",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 7,
        "icon": "🛖"
    },
    "1000016": {
        "id": 1000016,
        "name": "Communications mast",
        "internalName": "Communications mast",
        "tid": "TID_CAPBUILD_GOBLIN_HUT",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000017": {
        "id": 1000017,
        "name": "Goblin Hall",
        "internalName": "Goblin Hall",
        "tid": "TID_BUILDING_GOBLIN_HALL",
        "village": "home",
        "category": "Special",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 2,
        "icon": "🏠"
    },
    "1000018": {
        "id": 1000018,
        "name": "Goblin Hut",
        "internalName": "Goblin Hut",
        "tid": "TID_CAPBUILD_GOBLIN_HUT",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000019": {
        "id": 1000019,
        "name": "Hidden Tesla",
        "internalName": "Hidden Tesla",
        "tid": "TID_BUILDING_TESLA_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 17,
        "icon": "⚡"
    },
    "1000020": {
        "id": 1000020,
        "name": "Spell Factory",
        "internalName": "Spell Factory",
        "tid": "TID_BUILDING_SPELL_FORGE",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 9,
        "icon": "⚗️"
    },
    "1000021": {
        "id": 1000021,
        "name": "X-Bow",
        "internalName": "X-Bow",
        "tid": "TID_BUILDING_BOW",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "🎯"
    },
    "1000022": {
        "id": 1000022,
        "name": "Barbarian King Altar",
        "internalName": "Barbarian King Altar",
        "tid": "TID_BARBARIAN_KING",
        "village": "home",
        "category": "Hero",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "👑"
    },
    "1000023": {
        "id": 1000023,
        "name": "Dark Elixir Drill",
        "internalName": "Dark Elixir Drill",
        "tid": "TID_BUILDING_DARK_ELIXIR_PUMP",
        "village": "home",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 11,
        "icon": "🛢️"
    },
    "1000024": {
        "id": 1000024,
        "name": "Dark Elixir Storage",
        "internalName": "Dark Elixir Storage",
        "tid": "TID_BUILDING_DARK_ELIXIR_STORAGE",
        "village": "home",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 13,
        "icon": "💎"
    },
    "1000025": {
        "id": 1000025,
        "name": "Archer Queen Altar",
        "internalName": "Archer Queen Altar",
        "tid": "TID_ARCHER_QUEEN",
        "village": "home",
        "category": "Hero",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "👑"
    },
    "1000026": {
        "id": 1000026,
        "name": "Dark Barracks",
        "internalName": "Dark Barracks",
        "tid": "TID_DARK_ELIXIR_BARRACK",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "⛺"
    },
    "1000027": {
        "id": 1000027,
        "name": "Inferno Tower",
        "internalName": "Inferno Tower",
        "tid": "TID_BUILDING_DARK_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "🔥"
    },
    "1000028": {
        "id": 1000028,
        "name": "Air Sweeper",
        "internalName": "Air Sweeper",
        "tid": "TID_AIR_BLASTER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 7,
        "icon": "💨"
    },
    "1000029": {
        "id": 1000029,
        "name": "Dark Spell Factory",
        "internalName": "Dark Spell Factory",
        "tid": "TID_BUILDING_MINI_SPELL_FACTORY",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 7,
        "icon": "⚗️"
    },
    "1000030": {
        "id": 1000030,
        "name": "Grand Warden Altar",
        "internalName": "Grand Warden Altar",
        "tid": "TID_GRAND_WARDEN",
        "village": "home",
        "category": "Hero",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "👑"
    },
    "1000031": {
        "id": 1000031,
        "name": "Eagle Artillery",
        "internalName": "Eagle Artillery",
        "tid": "TID_BUILDING_ARTILLERY",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 7,
        "icon": "🦅"
    },
    "1000032": {
        "id": 1000032,
        "name": "Bomb Tower",
        "internalName": "Bomb Tower",
        "tid": "TID_BUILDING_BOMB_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 13,
        "icon": "💣"
    },
    "1000033": {
        "id": 1000033,
        "name": "Wall (Builder Base)",
        "internalName": "BB Wall",
        "tid": "TID_BUILDING_WALL",
        "village": "builderBase",
        "category": "Wall",
        "canUpgrade": true,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🧱"
    },
    "1000034": {
        "id": 1000034,
        "name": "Builder Hall",
        "internalName": "BB Builder Hall",
        "tid": "TID_BUILDING_TOWN_HALL2",
        "village": "builderBase",
        "category": "Special",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 10,
        "icon": "🏛️"
    },
    "1000035": {
        "id": 1000035,
        "name": "Elixir Collector (Builder Base)",
        "internalName": "BB Elixir Collector",
        "tid": "TID_BUILDING_ELIXIR_PUMP",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🧴"
    },
    "1000036": {
        "id": 1000036,
        "name": "Elixir Storage (Builder Base)",
        "internalName": "BB Elixir Storage",
        "tid": "TID_BUILDING_ELIXIR_STORAGE",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🧪"
    },
    "1000037": {
        "id": 1000037,
        "name": "Gold Mine (Builder Base)",
        "internalName": "BB Gold Mine",
        "tid": "TID_BUILDING_GOLD_MINE",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "⛏️"
    },
    "1000038": {
        "id": 1000038,
        "name": "Gold Storage (Builder Base)",
        "internalName": "BB Gold Storage",
        "tid": "TID_BUILDING_GOLD_STORAGE",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "💰"
    },
    "1000039": {
        "id": 1000039,
        "name": "Clock Tower",
        "internalName": "BB Clock Tower",
        "tid": "TID_BUILDING_CLOCK_TOWER",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "⏰"
    },
    "1000040": {
        "id": 1000040,
        "name": "Builder Barracks",
        "internalName": "BB Barracks",
        "tid": "TID_BUILDING_BARRACK2",
        "village": "builderBase",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "⛺"
    },
    "1000041": {
        "id": 1000041,
        "name": "Double Cannon",
        "internalName": "BB Double Cannon",
        "tid": "TID_BUILDING_DOUBLE_CANNON",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🛡️"
    },
    "1000042": {
        "id": 1000042,
        "name": "Army Camp (Builder Base)",
        "internalName": "BB Army Camp",
        "tid": "TID_BUILDING_HOUSING",
        "village": "builderBase",
        "category": "Army",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "⛺"
    },
    "1000043": {
        "id": 1000043,
        "name": "Hidden Tesla (Builder Base)",
        "internalName": "BB Hidden Tesla",
        "tid": "TID_BUILDING_TESLA_TOWER2",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "⚡"
    },
    "1000044": {
        "id": 1000044,
        "name": "Cannon (Builder Base)",
        "internalName": "BB Cannon",
        "tid": "TID_BUILDING_CANNON2",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🛡️"
    },
    "1000045": {
        "id": 1000045,
        "name": "Multi Mortar",
        "internalName": "BB Multi Mortar",
        "tid": "TID_BUILDING_MULTI_MORTAR",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🛡️"
    },
    "1000046": {
        "id": 1000046,
        "name": "Star Laboratory",
        "internalName": "BB Star Laboratory",
        "tid": "TID_BUILDING_TELESCOPE",
        "village": "builderBase",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "⚗️"
    },
    "1000047": {
        "id": 1000047,
        "name": "Master Builder's Hut",
        "internalName": "BB UNUSED",
        "tid": "TID_WORKER2_BUILDING",
        "village": "builderBase",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": true,
        "maxLevel": 1,
        "icon": "🛖"
    },
    "1000048": {
        "id": 1000048,
        "name": "Archer Tower (Builder Base)",
        "internalName": "BB Archer Tower",
        "tid": "TID_BUILDING_ARCHER_TOWER2",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🛡️"
    },
    "1000049": {
        "id": 1000049,
        "name": "Reinforcement Camp",
        "internalName": "BB Reinforcement Camp",
        "tid": "TID_BUILDING_REINFORCEMENT_CAMP",
        "village": "builderBase",
        "category": "Army",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "⛺"
    },
    "1000050": {
        "id": 1000050,
        "name": "Firecrackers",
        "internalName": "BB Firecrackers",
        "tid": "TID_BUILDING_AIR_DEFENSE_SMALL",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🎆"
    },
    "1000051": {
        "id": 1000051,
        "name": "Guard Post",
        "internalName": "BB Guard Post",
        "tid": "TID_BUILDING_GUARD_POST",
        "village": "builderBase",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🛡️"
    },
    "1000052": {
        "id": 1000052,
        "name": "Mega Tesla",
        "internalName": "BB Mega Tesla",
        "tid": "TID_BUILDING_MEGA_TESLA",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "⚡"
    },
    "1000053": {
        "id": 1000053,
        "name": "Battle Machine Altar",
        "internalName": "BB Battle Machine Altar",
        "tid": "TID_WARMACHINE",
        "village": "builderBase",
        "category": "Hero",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "👑"
    },
    "1000054": {
        "id": 1000054,
        "name": "Air Bombs (Builder Base)",
        "internalName": "BB Air Bombs",
        "tid": "TID_BUILDING_AIR_DEFENSE2",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "💣"
    },
    "1000055": {
        "id": 1000055,
        "name": "Crusher",
        "internalName": "BB Crusher",
        "tid": "TID_BUILDING_CRUSHER",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🔨"
    },
    "1000056": {
        "id": 1000056,
        "name": "Roaster",
        "internalName": "BB Roaster",
        "tid": "TID_BUILDING_FLAMER",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🔥"
    },
    "1000057": {
        "id": 1000057,
        "name": "Giant Cannon",
        "internalName": "BB Giant Cannon",
        "tid": "TID_BUILDING_GIANT_CANNON",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🛡️"
    },
    "1000058": {
        "id": 1000058,
        "name": "Gem Mine",
        "internalName": "BB Gem Mine",
        "tid": "TID_BUILDING_GEM_MINE",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "💎"
    },
    "1000059": {
        "id": 1000059,
        "name": "Siege Workshop",
        "internalName": "Siege Workshop",
        "tid": "TID_SIEGE_WORKSHOP",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 8,
        "icon": "🛠️"
    },
    "1000060": {
        "id": 1000060,
        "name": "Cannon",
        "internalName": "Tutorial Cannon",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000061": {
        "id": 1000061,
        "name": "Goblin Castle",
        "internalName": "Goblin Castle",
        "tid": "TID_BUILDING_GOBLIN_CASTLE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000062": {
        "id": 1000062,
        "name": "Foreboding Cave",
        "internalName": "Foreboding Cave",
        "tid": "TID_BUILDING_DRAGON_CAVE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000063": {
        "id": 1000063,
        "name": "Lava Launcher",
        "internalName": "BB Lava Launcher",
        "tid": "TID_BUILDING_LAVA_LAUNCHER",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "🌋"
    },
    "1000064": {
        "id": 1000064,
        "name": "B.O.B's Hut",
        "internalName": "BOBs Hut",
        "tid": "TID_BOB_HUT",
        "village": "home",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": true,
        "maxLevel": 1,
        "icon": "🤖"
    },
    "1000065": {
        "id": 1000065,
        "name": "B.O.B Control",
        "internalName": "BB BOB Control",
        "tid": "TID_BOB_UNLOCK_BUILDING",
        "village": "builderBase",
        "category": "Resource",
        "canUpgrade": true,
        "canHaveTimer": false,
        "isSpecial": true,
        "maxLevel": 5,
        "icon": "🤖"
    },
    "1000066": {
        "id": 1000066,
        "name": "Royal Champion Altar",
        "internalName": "Royal Champion Altar",
        "tid": "TID_HERO_ROYAL_CHAMPION",
        "village": "home",
        "category": "Hero",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "👑"
    },
    "1000067": {
        "id": 1000067,
        "name": "Scattershot",
        "internalName": "Scattershot",
        "tid": "TID_BUILDING_SCATTERSHOT",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 6,
        "icon": "🪨"
    },
    "1000068": {
        "id": 1000068,
        "name": "Pet House",
        "internalName": "Pet House",
        "tid": "TID_PET_SHOP",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "🐾"
    },
    "1000069": {
        "id": 1000069,
        "name": "Goblin Boss TH",
        "internalName": "Goblin Boss TH",
        "tid": "TID_BUILDING_GOBLIN_HALL",
        "village": "home",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000070": {
        "id": 1000070,
        "name": "Blacksmith",
        "internalName": "Blacksmith",
        "tid": "TID_SMITHY",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 9,
        "icon": "⚒️"
    },
    "1000071": {
        "id": 1000071,
        "name": "Hero Hall",
        "internalName": "Hero Hall",
        "tid": "TID_HERO_TAVERN",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "🏛️"
    },
    "1000072": {
        "id": 1000072,
        "name": "Spell Tower",
        "internalName": "Spell Tower",
        "tid": "TID_BUILDING_SPELL_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 4,
        "icon": "🔮"
    },
    "1000073": {
        "id": 1000073,
        "name": "TroopCage",
        "internalName": "TroopCage",
        "tid": "TID_BUILDING_TROOP_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000074": {
        "id": 1000074,
        "name": "Foreboding Cave",
        "internalName": "DragonLair",
        "tid": "TID_BUILDING_DRAGON_CAVE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000075": {
        "id": 1000075,
        "name": "SpellCage",
        "internalName": "SpellCage",
        "tid": "TID_BUILDING_SPELL_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000076": {
        "id": 1000076,
        "name": "Foreboding Cave",
        "internalName": "PEKKA's Playhouse",
        "tid": "TID_BUILDING_DRAGON_CAVE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000077": {
        "id": 1000077,
        "name": "Monolith",
        "internalName": "Monolith",
        "tid": "TID_BUILDING_MONOLITH",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 4,
        "icon": "🗿"
    },
    "1000078": {
        "id": 1000078,
        "name": "O.T.T.O's Outpost",
        "internalName": "BB OTTOs Outpost",
        "tid": "TID_BUILDING_OTTOS_OUTPOST",
        "village": "builderBase",
        "category": "Special",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": true,
        "maxLevel": 10,
        "icon": "🤖"
    },
    "1000079": {
        "id": 1000079,
        "name": "Multi-Gear Tower",
        "internalName": "Multi Gear Tower",
        "tid": "TID_BUILDING_ARCHER_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 3,
        "icon": "⚙️"
    },
    "1000080": {
        "id": 1000080,
        "name": "Battle Copter Altar",
        "internalName": "BB Battle Copter Altar",
        "tid": "TID_HERO_BATTLE_COPTER",
        "village": "builderBase",
        "category": "Hero",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "👑"
    },
    "1000081": {
        "id": 1000081,
        "name": "X-Bow (Builder Base)",
        "internalName": "BB X-Bow",
        "tid": "TID_BUILDING_XBOW2",
        "village": "builderBase",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 5,
        "icon": "🎯"
    },
    "1000082": {
        "id": 1000082,
        "name": "Healing Hut",
        "internalName": "BB Healing Hut",
        "tid": "TID_RECOVERY_BUILDING",
        "village": "builderBase",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 6,
        "icon": "💖"
    },
    "1000083": {
        "id": 1000083,
        "name": "Sour Elixir Cauldron",
        "internalName": "Sour Elixir Cauldron",
        "tid": "TID_BUILDING_CLASHOWEEN_BUILDING",
        "village": "home",
        "category": "Resource",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🧪"
    },
    "1000084": {
        "id": 1000084,
        "name": "Multi-Archer Tower",
        "internalName": "Multi Archer Tower",
        "tid": "TID_BUILDING_MULTI_ARCHER_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 4,
        "icon": "🏹"
    },
    "1000085": {
        "id": 1000085,
        "name": "Ricochet Cannon",
        "internalName": "Ricochet Cannon",
        "tid": "TID_BUILDING_RICOCHET_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 4,
        "icon": "🛡️"
    },
    "1000086": {
        "id": 1000086,
        "name": "Revenge Tower",
        "internalName": "Revenge Tower",
        "tid": "TID_BUILDING_DEBRIS_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 2,
        "icon": "🛡️"
    },
    "1000087": {
        "id": 1000087,
        "name": "Cannon",
        "internalName": "Unused2",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000088": {
        "id": 1000088,
        "name": "Cannon",
        "internalName": "Unused3",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000089": {
        "id": 1000089,
        "name": "Firespitter",
        "internalName": "Firespitter",
        "tid": "TID_BUILDING_GATLING_GUN",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 3,
        "icon": "🔥"
    },
    "1000090": {
        "id": 1000090,
        "name": "PetCage",
        "internalName": "PetCage",
        "tid": "TID_BUILDING_PET_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000091": {
        "id": 1000091,
        "name": "DefenseTroopCage",
        "internalName": "DefenseTroopCage",
        "tid": "TID_BUILDING_DEFENSE_TROOP_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000092": {
        "id": 1000092,
        "name": "DirectHeroChallengeMainBuilding",
        "internalName": "DirectHeroChallengeMainBuilding",
        "tid": "TID_BUILDING_DIRECT_HERO_CONTROL_MAIN_BUILDING",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000093": {
        "id": 1000093,
        "name": "Helper Hut",
        "internalName": "Helper Hut",
        "tid": "TID_BUILDING_VILLAGER_APPRENTICE",
        "village": "home",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": true,
        "maxLevel": 1,
        "icon": "🛖"
    },
    "1000094": {
        "id": 1000094,
        "name": "Cannon",
        "internalName": "Unused4",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000095": {
        "id": 1000095,
        "name": "Cannon",
        "internalName": "Unused5",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000096": {
        "id": 1000096,
        "name": "Cannon",
        "internalName": "Unused6",
        "tid": "TID_BUILDING_CANNON",
        "village": "home",
        "category": "Defense",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000097": {
        "id": 1000097,
        "name": "Crafting Station",
        "internalName": "Crafting Station",
        "tid": "TID_BUILDING_SEASONAL_PLATFORM",
        "village": "home",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": true,
        "maxLevel": 1,
        "icon": "⚙️"
    },
    "1000098": {
        "id": 1000098,
        "name": "GenericSpellCage",
        "internalName": "GenericSpellCage",
        "tid": "TID_BUILDING_GEN_SPELL_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000099": {
        "id": 1000099,
        "name": "GenericTroopCage",
        "internalName": "GenericTroopCage",
        "tid": "TID_BUILDING_GEN_TROOP_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000100": {
        "id": 1000100,
        "name": "DefenseGenericTroopCage",
        "internalName": "DefenseGenericTroopCage",
        "tid": "TID_BUILDING_GEN_DEFENCE_TROOP_CAGE",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000101": {
        "id": 1000101,
        "name": "DirectHeroChallengeGenericMainBuilding",
        "internalName": "DirectHeroChallengeGenericMainBuilding",
        "tid": "TID_BUILDING_GEN_DIRECT_HERO_CONTROL_MAIN_BUILDING",
        "village": "home",
        "category": "Npc",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000102": {
        "id": 1000102,
        "name": "Super Wizard Tower",
        "internalName": "Super Wizard Tower",
        "tid": "TID_BUILDING_MERGED_WIZARD_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 2,
        "icon": "🧙"
    },
    "1000103": {
        "id": 1000103,
        "name": "Town Hall 18 Teaser",
        "internalName": "Town Hall 18 Teaser",
        "tid": "TID_BUILDING_TOWN_HALL",
        "village": "home",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000104": {
        "id": 1000104,
        "name": "Town Hall (Upgrading)",
        "internalName": "Town Hall 17 Upgrading",
        "tid": "TID_BUILDING_TOWN_HALL",
        "village": "home",
        "category": "Special",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🏠"
    },
    "1000105": {
        "id": 1000105,
        "name": "Guardian Shrine",
        "internalName": "Guardian Shrine",
        "tid": "TID_BUILDING_GUARDIAN_SHRINE",
        "village": "home",
        "category": "Army",
        "canUpgrade": false,
        "canHaveTimer": false,
        "isSpecial": true,
        "maxLevel": 1,
        "icon": "🏛️"
    },
    "1000106": {
        "id": 1000106,
        "name": "Squad Barracks",
        "internalName": "Squad Barracks",
        "tid": "TID_BUILDING_SQUAD_BARRACKS",
        "village": "home",
        "category": "Army",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 12,
        "icon": "⚔️"
    },
    "1000107": {
        "id": 1000107,
        "name": "Spiky Tower",
        "internalName": "Spiky Tower",
        "tid": "TID_BUILDING_SPIKY_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 2,
        "icon": "🗼"
    },
    "1000108": {
        "id": 1000108,
        "name": "Firecracker Tower",
        "internalName": "Firecracker Tower",
        "tid": "TID_BUILDING_FIRECRACKER_TOWER",
        "village": "home",
        "category": "Defense",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 2,
        "icon": "🎆"
    }
},

        // Trap Database (Maintained as separate category)
        TRAPS: {
    "12000000": {
        "id": 12000000,
        "name": "Bomb",
        "internalName": "Bomb",
        "tid": "TID_TRAP_MINE",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 14,
        "icon": "💣"
    },
    "12000001": {
        "id": 12000001,
        "name": "Spring Trap",
        "internalName": "Spring Trap",
        "tid": "TID_TRAP_EJECTOR",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 13,
        "icon": "🌀"
    },
    "12000002": {
        "id": 12000002,
        "name": "Giant Bomb",
        "internalName": "Giant Bomb",
        "tid": "TID_TRAP_SUPERBOMB",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 11,
        "icon": "💣"
    },
    "12000003": {
        "id": 12000003,
        "name": "Pumpkin Bomb",
        "internalName": "Halloweenbomb",
        "tid": "TID_TRAP_HALLOWEENBOMB",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🎃"
    },
    "12000004": {
        "id": 12000004,
        "name": "Bomb",
        "internalName": "Slowbomb",
        "tid": "TID_TRAP_MINE",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "💣"
    },
    "12000005": {
        "id": 12000005,
        "name": "Air Bomb",
        "internalName": "Air Bomb",
        "tid": "TID_TRAP_AIR",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 13,
        "icon": "🎈"
    },
    "12000006": {
        "id": 12000006,
        "name": "Seeking Air Mine",
        "internalName": "Seeking Air Mine",
        "tid": "TID_TRAP_AIR_MEGA",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 8,
        "icon": "💥"
    },
    "12000007": {
        "id": 12000007,
        "name": "Santa Strike",
        "internalName": "SantaTrap",
        "tid": "TID_TRAP_SANTA",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🎁"
    },
    "12000008": {
        "id": 12000008,
        "name": "Skeleton Trap",
        "internalName": "Skeleton Trap",
        "tid": "TID_TRAP_HALLOWEEN_SKEL",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 5,
        "icon": "💀"
    },
    "12000009": {
        "id": 12000009,
        "name": "Freeze Trap",
        "internalName": "FreezeBomb",
        "tid": "TID_TRAP_FREEZE",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "❄️"
    },
    "12000010": {
        "id": 12000010,
        "name": "Spring Trap (Builder Base)",
        "internalName": "BB Spring Trap",
        "tid": "TID_TRAP_EJECTOR",
        "village": "builderBase",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 5,
        "icon": "🌀"
    },
    "12000011": {
        "id": 12000011,
        "name": "Push Trap",
        "internalName": "BB Push Trap",
        "tid": "TID_PUSHER",
        "village": "builderBase",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "👟"
    },
    "12000012": {
        "id": 12000012,
        "name": "Air Trap",
        "internalName": "AirTrap2",
        "tid": "TID_TRAP_AIR2",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🎈"
    },
    "12000013": {
        "id": 12000013,
        "name": "Mine (Builder Base)",
        "internalName": "BB Mine",
        "tid": "TID_ADVANCED_TRAP",
        "village": "builderBase",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "💣"
    },
    "12000014": {
        "id": 12000014,
        "name": "Mega Mine",
        "internalName": "BB Mega Mine",
        "tid": "TID_ADVANCED_MEGA_TRAP",
        "village": "builderBase",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 10,
        "icon": "💣"
    },
    "12000015": {
        "id": 12000015,
        "name": "Shrink Trap",
        "internalName": "ShrinkTrap",
        "tid": "TID_TRAP_SHRINK",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🔍"
    },
    "12000016": {
        "id": 12000016,
        "name": "Tornado Trap",
        "internalName": "Tornado Trap",
        "tid": "TID_TRAP_TORNADO",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 3,
        "icon": "🌪️"
    },
    "12000017": {
        "id": 12000017,
        "name": "Goblin Shrink Trap",
        "internalName": "ShrinkTrap_SinglePlayer",
        "tid": "TID_TRAP_SHRINK_SP",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "🔍"
    },
    "12000018": {
        "id": 12000018,
        "name": "Goblin Freeze Trap",
        "internalName": "FreezeTrap_SinglePlayer",
        "tid": "TID_TRAP_FREEZE_SP",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "❄️"
    },
    "12000019": {
        "id": 12000019,
        "name": "Skeleton Trap",
        "internalName": "Ghost Trap",
        "tid": "TID_TRAP_HALLOWEEN_SKEL",
        "village": "home",
        "category": "Trap",
        "canUpgrade": false,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 1,
        "icon": "💀"
    },
    "12000020": {
        "id": 12000020,
        "name": "Giga Bomb",
        "internalName": "Giga Bomb",
        "tid": "TID_TRAP_GIGA_BOMB",
        "village": "home",
        "category": "Trap",
        "canUpgrade": true,
        "canHaveTimer": true,
        "isSpecial": false,
        "maxLevel": 4,
        "icon": "💣"
    }
},

        // Units for Laboratory Research
        UNITS: {
    "4000000": {
        "name": "Barbarian",
        "icon": "⚔️"
    },
    "4000001": {
        "name": "Archer",
        "icon": "🏹"
    },
    "4000002": {
        "name": "Goblin",
        "icon": "💰"
    },
    "4000003": {
        "name": "Giant",
        "icon": "🥊"
    },
    "4000004": {
        "name": "Wall Breaker",
        "icon": "💣"
    },
    "4000005": {
        "name": "Balloon",
        "icon": "🎈"
    },
    "4000006": {
        "name": "Wizard",
        "icon": "🧙"
    },
    "4000007": {
        "name": "Healer",
        "icon": "🧚"
    },
    "4000008": {
        "name": "Dragon",
        "icon": "🐉"
    },
    "4000009": {
        "name": "P.E.K.K.A",
        "icon": "🤖"
    },
    "4000010": {
        "name": "Minion",
        "icon": "🦇"
    },
    "4000011": {
        "name": "Hog Rider",
        "icon": "🐗"
    },
    "4000012": {
        "name": "Valkyrie",
        "icon": "🪓"
    },
    "4000013": {
        "name": "Golem",
        "icon": "🪨"
    },
    "4000015": {
        "name": "Witch",
        "icon": "🧙‍♀️"
    },
    "4000017": {
        "name": "Lava Hound",
        "icon": "🐕"
    },
    "4000022": {
        "name": "Bowler",
        "icon": "🎳"
    },
    "4000023": {
        "name": "Baby Dragon",
        "icon": "🐲"
    },
    "4000024": {
        "name": "Miner",
        "icon": "⛏️"
    },
    "4000026": {
        "name": "Super Barbarian",
        "icon": "⚔️"
    },
    "4000027": {
        "name": "Super Archer",
        "icon": "🏹"
    },
    "4000028": {
        "name": "Super Wall Breaker",
        "icon": "💣"
    },
    "4000029": {
        "name": "Super Giant",
        "icon": "🥊"
    },
    "4000030": {
        "name": "Ice Wizard",
        "icon": "⚔️"
    },
    "4000045": {
        "name": "Battle Ram",
        "icon": "⚔️"
    },
    "4000047": {
        "name": "Royal Ghost",
        "icon": "⚔️"
    },
    "4000048": {
        "name": "Pumpkin Barbarian",
        "icon": "⚔️"
    },
    "4000050": {
        "name": "Giant Skeleton",
        "icon": "⚔️"
    },
    "4000051": {
        "name": "Wall Wrecker",
        "icon": "🚜"
    },
    "4000052": {
        "name": "Battle Blimp",
        "icon": "🛸"
    },
    "4000053": {
        "name": "Yeti",
        "icon": "❄️"
    },
    "4000055": {
        "name": "Sneaky Goblin",
        "icon": "⚔️"
    },
    "4000056": {
        "name": "Super Miner",
        "icon": "⚔️"
    },
    "4000057": {
        "name": "Rocket Balloon",
        "icon": "⚔️"
    },
    "4000058": {
        "name": "Ice Golem",
        "icon": "🧊"
    },
    "4000059": {
        "name": "Electro Dragon",
        "icon": "⚡"
    },
    "4000061": {
        "name": "Skeleton Barrel",
        "icon": "⚔️"
    },
    "4000062": {
        "name": "Stone Slammer",
        "icon": "🪨"
    },
    "4000063": {
        "name": "Inferno Dragon",
        "icon": "⚔️"
    },
    "4000064": {
        "name": "Super Valkyrie",
        "icon": "⚔️"
    },
    "4000065": {
        "name": "Dragon Rider",
        "icon": "🐲"
    },
    "4000066": {
        "name": "Super Witch",
        "icon": "⚔️"
    },
    "4000067": {
        "name": "M.E.C.H.A",
        "icon": "⚔️"
    },
    "4000072": {
        "name": "Party Wizard",
        "icon": "⚔️"
    },
    "4000075": {
        "name": "Siege Barracks",
        "icon": "⚔️"
    },
    "4000076": {
        "name": "Ice Hound",
        "icon": "⚔️"
    },
    "4000080": {
        "name": "Super Bowler",
        "icon": "⚔️"
    },
    "4000081": {
        "name": "Super Dragon",
        "icon": "⚔️"
    },
    "4000082": {
        "name": "Headhunter",
        "icon": "🎯"
    },
    "4000083": {
        "name": "Super Wizard",
        "icon": "⚔️"
    },
    "4000084": {
        "name": "Super Minion",
        "icon": "⚔️"
    },
    "4000087": {
        "name": "Log Launcher",
        "icon": "⚔️"
    },
    "4000091": {
        "name": "Flame Flinger",
        "icon": "⚔️"
    },
    "4000092": {
        "name": "Battle Drill",
        "icon": "⚔️"
    },
    "4000094": {
        "name": "Ram Rider",
        "icon": "⚔️"
    },
    "4000095": {
        "name": "Electro Titan",
        "icon": "⚡"
    },
    "4000097": {
        "name": "Apprentice Warden",
        "icon": "⚔️"
    },
    "4000098": {
        "name": "Super Hog Rider",
        "icon": "⚔️"
    },
    "4000101": {
        "name": "Barcher",
        "icon": "⚔️"
    },
    "4000102": {
        "name": "Witch Golem",
        "icon": "⚔️"
    },
    "4000103": {
        "name": "Hog Wizard",
        "icon": "⚔️"
    },
    "4000104": {
        "name": "Lavaloon",
        "icon": "⚔️"
    },
    "4000109": {
        "name": "Ruin Witch",
        "icon": "⚔️"
    },
    "4000110": {
        "name": "Root Rider",
        "icon": "🌳"
    },
    "4000118": {
        "name": "C.O.O.K.I.E",
        "icon": "⚔️"
    },
    "4000119": {
        "name": "Firecracker",
        "icon": "⚔️"
    },
    "4000120": {
        "name": "Azure Dragon",
        "icon": "⚔️"
    },
    "4000121": {
        "name": "Barbarian Kicker",
        "icon": "⚔️"
    },
    "4000122": {
        "name": "Giant Thrower",
        "icon": "⚔️"
    },
    "4000123": {
        "name": "Druid",
        "icon": "🌿"
    },
    "4000125": {
        "name": "Broom Witch",
        "icon": "⚔️"
    },
    "4000130": {
        "name": "Ice Minion",
        "icon": "⚔️"
    },
    "4000132": {
        "name": "Thrower",
        "icon": "⚔️"
    },
    "4000135": {
        "name": "Troop Launcher",
        "icon": "⚔️"
    },
    "4000136": {
        "name": "Debt Collector",
        "icon": "⚔️"
    },
    "4000142": {
        "name": "Snake Barrel",
        "icon": "⚔️"
    },
    "4000147": {
        "name": "Super Yeti",
        "icon": "⚔️"
    },
    "4000150": {
        "name": "Furnace",
        "icon": "⚔️"
    },
    "4000156": {
        "name": "Giant Giant",
        "icon": "⚔️"
    },
    "4000157": {
        "name": "K.A.N.E",
        "icon": "⚔️"
    },
    "4000158": {
        "name": "The Disarmer",
        "icon": "⚔️"
    },
    "4000159": {
        "name": "YEETer",
        "icon": "⚔️"
    },
    "4000167": {
        "name": "Meteor Golem",
        "icon": "⚔️"
    },
    "4000177": {
        "name": "Meteor Golem",
        "icon": "⚔️"
    },
    "4000185": {
        "name": "Elephant Rider",
        "icon": "⚔️"
    },
    "4000188": {
        "name": "Sky Wagon",
        "icon": "⚔️"
    },
    "4000190": {
        "name": "Yeti Undertaker",
        "icon": "⚔️"
    },
    "4000194": {
        "name": "Totem Thrower",
        "icon": "⚔️"
    },
    "4000195": {
        "name": "Barch Squad",
        "icon": "🛡️"
    },
    "4000196": {
        "name": "Giant Wizard Squad",
        "icon": "🛡️"
    },
    "4000197": {
        "name": "Wall Breaker Squad",
        "icon": "🛡️"
    },
    "4000198": {
        "name": "Minion Squad",
        "icon": "🛡️"
    },
    "4000199": {
        "name": "Balloon Squad",
        "icon": "🛡️"
    },
    "4000200": {
        "name": "Golem Witch Squad",
        "icon": "🛡️"
    },
    "4000201": {
        "name": "Hog Rider Squad",
        "icon": "🛡️"
    },
    "4000202": {
        "name": "Miner Squad",
        "icon": "🛡️"
    },
    "4000203": {
        "name": "Healer Squad",
        "icon": "🛡️"
    },
    "4000204": {
        "name": "P.E.K.K.A Titan Squad",
        "icon": "🛡️"
    },
    "4000205": {
        "name": "Dragons Squad",
        "icon": "🛡️"
    },
    "4000206": {
        "name": "Baby Dragon Squad",
        "icon": "🛡️"
    }
},

        // Spells for Laboratory Research
        SPELLS: {
    "26000000": {
        "name": "Lightning Spell",
        "icon": "⚡"
    },
    "26000001": {
        "name": "Healing Spell",
        "icon": "💖"
    },
    "26000002": {
        "name": "Rage Spell",
        "icon": "😡"
    },
    "26000003": {
        "name": "Jump Spell",
        "icon": "🦘"
    },
    "26000005": {
        "name": "Freeze Spell",
        "icon": "❄️"
    },
    "26000006": {
        "name": "Santa's Surprise",
        "icon": "✨"
    },
    "26000009": {
        "name": "Poison Spell",
        "icon": "☠️"
    },
    "26000010": {
        "name": "Earthquake Spell",
        "icon": "🌋"
    },
    "26000011": {
        "name": "Haste Spell",
        "icon": "💨"
    },
    "26000016": {
        "name": "Clone Spell",
        "icon": "👥"
    },
    "26000017": {
        "name": "Skeleton Spell",
        "icon": "💀"
    },
    "26000028": {
        "name": "Bat Spell",
        "icon": "🦇"
    },
    "26000035": {
        "name": "Invisibility Spell",
        "icon": "👻"
    },
    "26000053": {
        "name": "Recall Spell",
        "icon": "🌀"
    },
    "26000070": {
        "name": "Overgrowth Spell",
        "icon": "🌿"
    },
    "26000073": {
        "name": "Bag of Frostmites",
        "icon": "✨"
    },
    "26000098": {
        "name": "Revive Spell",
        "icon": "💫"
    },
    "26000109": {
        "name": "Ice Block Spell",
        "icon": "🧊"
    },
    "26000120": {
        "name": "Totem Spell",
        "icon": "🗿"
    },
    "26000123": {
        "name": "Angry Spell",
        "icon": "😤"
    },
    "26000153": {
        "name": "Heroic Spell",
        "icon": "⚔️"
    }
},

        // Heroes
        HEROES: {
    "28000000": {
        "id": 28000000,
        "name": "Barbarian King",
        "village": "home",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000001": {
        "id": 28000001,
        "name": "Archer Queen",
        "village": "home",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000002": {
        "id": 28000002,
        "name": "Grand Warden",
        "village": "home",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000003": {
        "id": 28000003,
        "name": "Battle Machine",
        "village": "builderBase",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000004": {
        "id": 28000004,
        "name": "Royal Champion",
        "village": "home",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000005": {
        "id": 28000005,
        "name": "Battle Copter",
        "village": "builderBase",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000006": {
        "id": 28000006,
        "name": "Minion Prince",
        "village": "home",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    },
    "28000007": {
        "id": 28000007,
        "name": "Dragon Duke",
        "village": "home",
        "category": "Hero",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "👑"
    }
},

        // Hero Pets
        PETS: {
    "73000000": {
        "id": 73000000,
        "name": "L.A.S.S.I",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000001": {
        "id": 73000001,
        "name": "Mighty Yak",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000002": {
        "id": 73000002,
        "name": "Electro Owl",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000003": {
        "id": 73000003,
        "name": "Unicorn",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000004": {
        "id": 73000004,
        "name": "Phoenix",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000007": {
        "id": 73000007,
        "name": "Poison Lizard",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000008": {
        "id": 73000008,
        "name": "Diggy",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000009": {
        "id": 73000009,
        "name": "Frosty",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000010": {
        "id": 73000010,
        "name": "Spirit Fox",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000011": {
        "id": 73000011,
        "name": "Angry Jelly",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000016": {
        "id": 73000016,
        "name": "Sneezy",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    },
    "73000017": {
        "id": 73000017,
        "name": "Greedy Raven",
        "village": "home",
        "category": "Pet",
        "canUpgrade": true,
        "canHaveTimer": true,
        "icon": "🐾"
    }
},

        // Diagnostic registry for unknown or unrecognized IDs encountered during parse sessions
        diagnostics: {
            unknownBuildings: [],
            unknownTraps: [],
            unknownEntities: []
        },

        resetDiagnostics() {
            this.diagnostics.unknownBuildings = [];
            this.diagnostics.unknownTraps = [];
            this.diagnostics.unknownEntities = [];
        },

        getBuilding(id) {
            return this.BUILDINGS[id] || null;
        },

        getTrap(id) {
            return this.TRAPS[id] || null;
        },

        getUnit(id) {
            return this.UNITS[id] || null;
        },

        getSpell(id) {
            return this.SPELLS[id] || null;
        },

        getHero(id) {
            return this.HEROES[id] || null;
        },

        getPet(id) {
            return this.PETS[id] || null;
        },

        /**
         * Comprehensive Entity Lookup with Unknown ID Tracking
         * @param {number} id - The Global ID (data field)
         * @param {object} options - Lookup options { village, type, defaultIcon, defaultPrefix }
         * @returns {object} Entity info with name, icon, village, category, etc.
         */
        lookupEntity(id, options = {}) {
            if (typeof id !== 'number') {
                return {
                    id: id,
                    name: "Invalid ID",
                    icon: "❓",
                    village: "unknown",
                    category: "Unknown",
                    canUpgrade: false,
                    canHaveTimer: false,
                    isSpecial: false,
                    isUnknown: true
                };
            }

            // 1. Check Buildings
            if (this.BUILDINGS[id]) {
                return Object.assign({}, this.BUILDINGS[id], { isUnknown: false });
            }

            // 2. Check Traps
            if (this.TRAPS[id]) {
                return Object.assign({}, this.TRAPS[id], { isUnknown: false });
            }

            // 3. Check Units
            if (this.UNITS[id]) {
                return {
                    id: id,
                    name: this.UNITS[id].name,
                    icon: this.UNITS[id].icon || "⚔️",
                    village: "home",
                    category: "Army",
                    type: "Troop",
                    canUpgrade: true,
                    canHaveTimer: true,
                    isSpecial: false,
                    isUnknown: false
                };
            }

            // 4. Check Spells
            if (this.SPELLS[id]) {
                return {
                    id: id,
                    name: this.SPELLS[id].name,
                    icon: this.SPELLS[id].icon || "🧪",
                    village: "home",
                    category: "Spell",
                    type: "Spell",
                    canUpgrade: true,
                    canHaveTimer: true,
                    isSpecial: false,
                    isUnknown: false
                };
            }

            // 4b. Check Heroes
            if (this.HEROES[id]) {
                return Object.assign({}, this.HEROES[id], { type: "Hero", isSpecial: false, isUnknown: false });
            }

            // 4c. Check Pets
            if (this.PETS[id]) {
                return Object.assign({}, this.PETS[id], { type: "Pet", isSpecial: false, isUnknown: false });
            }

            // 5. Check Helpers
            if (this.helpers[id]) {
                return {
                    id: id,
                    name: this.helpers[id].name,
                    icon: this.helpers[id].icon || "👥",
                    village: "home",
                    category: "Helper",
                    canUpgrade: true,
                    canHaveTimer: false,
                    isSpecial: true,
                    isUnknown: false
                };
            }

            // 6. Unknown ID Handling - Never silently misidentify
            let defaultPrefix = options.defaultPrefix || (options.type === "trap" ? "Trap" : "Building");
            if (!defaultPrefix.toLowerCase().startsWith("unknown")) {
                defaultPrefix = "Unknown " + defaultPrefix;
            }
            const defaultIcon = options.defaultIcon || (options.type === "trap" ? "💣" : "❓");
            const village = options.village || "unknown";

            if (options.type === "trap" || (id >= 12000000 && id < 13000000)) {
                if (!this.diagnostics.unknownTraps.includes(id)) {
                    this.diagnostics.unknownTraps.push(id);
                }
            } else if (id >= 1000000 && id < 2000000) {
                if (!this.diagnostics.unknownBuildings.includes(id)) {
                    this.diagnostics.unknownBuildings.push(id);
                }
            } else {
                if (!this.diagnostics.unknownEntities.includes(id)) {
                    this.diagnostics.unknownEntities.push(id);
                }
            }

            return {
                id: id,
                name: `${defaultPrefix} (ID: ${id})`,
                internalName: "unknown",
                tid: "",
                village: village,
                category: "Unknown",
                canUpgrade: false,
                canHaveTimer: true,
                isSpecial: false,
                isUnknown: true,
                icon: defaultIcon
            };
        },

        /**
         * Dynamic Registration for Newly Introduced Game Buildings
         * Enables adding newly released structures after verification
         */
        registerCustomBuilding(entry) {
            if (!entry || typeof entry.id !== "number") {
                throw new Error("Invalid custom building entry: must contain numeric 'id'.");
            }
            this.BUILDINGS[entry.id] = {
                id: entry.id,
                name: entry.name || `Building #${entry.id}`,
                internalName: entry.internalName || entry.name || "",
                tid: entry.tid || "",
                village: entry.village || "home",
                category: entry.category || "Other",
                canUpgrade: Boolean(entry.canUpgrade),
                canHaveTimer: entry.canHaveTimer !== undefined ? Boolean(entry.canHaveTimer) : true,
                isSpecial: Boolean(entry.isSpecial),
                maxLevel: entry.maxLevel || 1,
                icon: entry.icon || "🏠"
            };
            return this.BUILDINGS[entry.id];
        },

        /**
         * Dynamic Registration for Newly Introduced Traps
         */
        registerCustomTrap(entry) {
            if (!entry || typeof entry.id !== "number") {
                throw new Error("Invalid custom trap entry: must contain numeric 'id'.");
            }
            this.TRAPS[entry.id] = {
                id: entry.id,
                name: entry.name || `Trap #${entry.id}`,
                internalName: entry.internalName || entry.name || "",
                tid: entry.tid || "",
                village: entry.village || "home",
                category: "Trap",
                canUpgrade: Boolean(entry.canUpgrade),
                canHaveTimer: entry.canHaveTimer !== undefined ? Boolean(entry.canHaveTimer) : true,
                isSpecial: Boolean(entry.isSpecial),
                maxLevel: entry.maxLevel || 1,
                icon: entry.icon || "💣"
            };
            return this.TRAPS[entry.id];
        }
    };

    // Export to global scope (browser window, globalThis, or Node module)
    if (typeof window !== 'undefined') {
        window.COC_DATABASE = COC_DATABASE;
    }
    if (typeof globalThis !== 'undefined') {
        globalThis.COC_DATABASE = COC_DATABASE;
    }
    if (typeof global !== 'undefined') {
        global.COC_DATABASE = COC_DATABASE;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = COC_DATABASE;
    }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
