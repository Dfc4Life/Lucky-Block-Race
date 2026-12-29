import { system, Player, ItemStack, world, EnchantmentType, EquipmentSlot } from '@minecraft/server';
const lootDrop = (block, table) => {
    const manager = world.getLootTableManager();
    const loot = manager.getLootTable(table);
    if (!loot) {
        console.warn(`Loot table not found: ${table}`);
        return;
    }
    manager.generateLootFromTable(loot)?.forEach(i => block.dimension.spawnItem(i, block.location));
};
const ENCHANTS = [{
        id: 'sharpness',
        max: 5
    }, {
        id: 'efficiency',
        max: 5
    }, {
        id: 'unbreaking',
        max: 3
    }, {
        id: 'knockback',
        max: 2
    }, {
        id: 'fire_aspect',
        max: 2
    }, {
        id: 'looting',
        max: 3
    }, {
        id: 'fortune',
        max: 3
    }, {
        id: 'silk_touch',
        max: 1
    }, {
        id: 'protection',
        max: 4
    }, {
        id: 'blast_protection',
        max: 4
    }, {
        id: 'projectile_protection',
        max: 4
    }, {
        id: 'fire_protection',
        max: 4
    }, {
        id: 'thorns',
        max: 3
    }, {
        id: 'feather_falling',
        max: 4
    }, {
        id: 'depth_strider',
        max: 3
    }, {
        id: 'respiration',
        max: 3
    }, {
        id: 'power',
        max: 5
    }, {
        id: 'punch',
        max: 2
    }, {
        id: 'infinity',
        max: 1
    }];
function randomEnchat(player) {
    const equip = player.getComponent('equippable');
    const held = player.getComponent('equippable')?.getEquipment(EquipmentSlot.Mainhand);
    if (!held)
        return;
    const enchantable = held.getComponent('enchantable');
    if (!enchantable)
        return;
    const pick = ENCHANTS[Math.floor(Math.random() * ENCHANTS.length)];
    const level = Math.floor(Math.random() * pick.max) + 1;
    try {
        enchantable.addEnchantment({
            type: new EnchantmentType(pick.id),
            level
        });
    }
    catch {
        const fallBack = ENCHANTS[Math.floor(Math.random() * ENCHANTS.length)];
        try {
            enchantable.addEnchantment({
                type: new EnchantmentType(fallBack.id),
                level
            });
        }
        catch {
            return;
        }
    }
    equip?.setEquipment(EquipmentSlot.Mainhand, held);
}
const dropItems = (block, ids) => {
    for (const id of ids)
        block.dimension.spawnItem(new ItemStack(id), block.location);
};
export const outcomes = [{
        name: 'stick',
        luck: 'unlucky',
        run: ({ block }) => {
            block.dimension.spawnItem(new ItemStack('minecraft:stick'), block.location);
        }
    }, {
        name: 'tools',
        luck: 'normal',
        run: ({ block }) => {
            dropItems(block, ['minecraft:golden_hoe', 'minecraft:golden_shovel', 'minecraft:golden_axe', 'minecraft:golden_pickaxe', 'minecraft:wooden_axe', 'minecraft:wooden_pickaxe', 'minecraft:wooden_hoe', 'minecraft:wooden_shovel']);
        }
    }, {
        name: 'armor_weak',
        luck: 'normal',
        run: ({ block }) => {
            dropItems(block, ['minecraft:leather_boots', 'minecraft:leather_helmet', 'minecraft:leather_leggings', 'minecraft:leather_chestplate', 'minecraft:golden_boots', 'minecraft:golden_helmet', 'minecraft:golden_leggings', 'minecraft:golden_chestplate']);
        }
    }, {
        name: 'sponge',
        luck: 'normal',
        run: ({ block }) => {
            block.dimension.spawnItem(new ItemStack('minecraft:sponge'), block.location);
        }
    }, {
        name: 'saddles',
        luck: 'lucky',
        run: ({ block }) => {
            block.dimension.spawnItem(new ItemStack('minecraft:saddle', 2), block.location);
        }
    }, {
        name: 'enderChest',
        luck: 'lucky',
        run: ({ block }) => {
            block.dimension.spawnItem(new ItemStack('minecraft:ender_chest', 2), block.location);
        }
    }, {
        name: 'randomBEN',
        luck: 'normal',
        run: ({ block }) => {
            lootDrop(block, 'beacon');
        }
    }, {
        name: 'diamond_tools',
        luck: 'lucky',
        run: ({ block }) => {
            lootDrop(block, 'd_tools');
        }
    }, {
        name: 'armor_diamond',
        luck: 'lucky',
        run: ({ block }) => {
            lootDrop(block, 'd_armor');
        }
    }, {
        name: 'iron_armor',
        luck: 'lucky',
        run: ({ block }) => {
            lootDrop(block, 'iro_armor');
        }
    }, {
        name: 'chain_armor',
        luck: 'normal',
        run: ({ block }) => {
            lootDrop(block, 'chain_armor');
        }
    }, {
        name: 'pearls',
        luck: 'lucky',
        run: ({ block }) => {
            block.dimension.spawnItem(new ItemStack('minecraft:ender_pearl', 6), block.location);
            block.dimension.spawnItem(new ItemStack('minecraft:ender_eye', 6), block.location);
        }
    }, {
        name: 'speed',
        luck: 'normal',
        run: ({ player }) => {
            player.addEffect('speed', 100, {
                amplifier: 3
            });
        }
    }, {
        name: 'slow',
        luck: 'unlucky',
        run: ({ player }) => {
            player.addEffect('slowness', 100, {
                amplifier: 3
            });
        }
    }, {
        name: 'weak',
        luck: 'unlucky',
        run: ({ player }) => {
            player.addEffect('weakness', 100, {
                amplifier: 3
            });
        }
    }, {
        name: 'vision',
        luck: 'normal',
        run: ({ player }) => {
            player.addEffect('night_vision', 100, {
                amplifier: 3
            });
        }
    }, {
        name: 'exp',
        luck: 'lucky',
        run: ({ player }) => {
            player.addExperience(Math.floor(Math.random() * 330));
        }
    }, {
        name: 'breeze',
        luck: 'unlucky',
        run: ({ block }) => {
            block.dimension.spawnEntity('minecraft:breeze', block.location);
        }
    }, {
        name: 'barb',
        luck: 'normal',
        run: ({ block }) => {
            block.dimension.spawnEntity('minecraft:piglin', block.location);
            block.dimension.spawnItem(new ItemStack('minecraft:gold_ingot'), block.location);
        }
    }, {
        name: 'goat',
        luck: 'normal',
        run: ({ block }) => {
            block.dimension.spawnEntity('minecraft:goat', block.location);
        }
    }, {
        name: 'fox',
        luck: 'unlucky',
        run: ({ player, block }) => {
            block.dimension.spawnEntity('minecraft:fox', block.location);
        }
    }, {
        name: 'trader',
        luck: 'normal',
        run: ({ block }) => {
            block.dimension.spawnEntity('minecraft:wandering_trader', block.location);
        }
    }, {
        name: 'confusion',
        luck: 'normal',
        run: ({ block }) => {
            block.dimension.spawnEntity('minecraft:silverfish', block.location).kill();
        }
    }, {
        name: 'bee',
        luck: 'unlucky',
        run: ({ block }) => {
            const bee = block.dimension.spawnEntity('minecraft:bee', block.location);
            system.runTimeout(() => {
                if (bee.isValid)
                    bee.applyDamage(1);
            }, 500);
        }
    }, {
        name: 'enchant',
        luck: 'normal',
        run: ({ block, player }) => {
            randomEnchat(player);
        }
    }, {
        name: 'cake',
        luck: 'normal',
        run: ({ block }) => {
            dropItems(block, ['minecraft:cake']);
        }
    }];
const poolFor = (mode) => {
    if (mode === 'random')
        return outcomes;
    return outcomes.filter(oc => oc.luck === mode);
};
export const rollOutcome = (ctx, mode) => {
    const pool = poolFor(mode);
    pool[Math.floor(Math.random() * pool.length)].run(ctx);
};
const COLORS = ['blue', 'magenta', 'pink', 'purple'];
const BUTTONS = {
    '0,-60,-4': 'pink',
    '5,-60,2': 'blue',
    '0,-60,8': 'purple',
    '-5,-60,2': 'magenta',
    '0,-63,0': 'reset'
};
const keyOf = (pos) => `${pos.x},${pos.y},${pos.z}`;
const isTakenByOther = (player, color) => world.getAllPlayers().some(p => p.id !== player.id && p.hasTag(`${color}`));
const claimColor = (player, color) => {
    if (isTakenByOther(player, color)) {
        player.sendMessage(`Team ${color} is already taken by another player.`);
        return;
    }
    for (let c of COLORS) {
        if (player.hasTag(c)) {
            player.removeTag(c);
        }
    }
    player.addTag(color);
    player.sendMessage(`Picked Team ${color}`);
};
const clearColors = (player) => {
    for (let c of COLORS) {
        player.removeTag(c);
    }
};
const resetAll = () => {
    for (const player of world.getPlayers()) {
        clearColors(player);
    }
};
export const teamPicker = () => {
    world.afterEvents.buttonPush.subscribe(event => {
        const source = event.source;
        // if does not equal player
        const block = event.block;
        const dimension = event.dimension;
        if (!(source instanceof Player))
            return;
        const colors = BUTTONS[keyOf(block.location)];
        if (!colors)
            return;
        if (colors === 'reset') {
            resetAll();
        }
        else if (colors && source instanceof Player) {
            claimColor(source, colors);
        }
    });
    world.afterEvents.playerSpawn.subscribe(event => {
        const player = event.player;
        for (const c of COLORS) {
            if (event.initialSpawn && !player.hasTag(c)) {
                player.sendMessage('Welcome to the Lucky Block Race! Please pick a team by pressing one of the buttons.');
            }
        }
        for (const c of COLORS) {
            if (player.hasTag(c) && isTakenByOther(player, c))
                player.removeTag(c);
        }
    });
};
