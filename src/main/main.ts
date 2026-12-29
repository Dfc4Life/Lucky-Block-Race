import {world, system, Player} from "@minecraft/server"
import { rollOutcome, LuckParams, teamPicker } from "../registry/registry";
teamPicker();
system.beforeEvents.startup.subscribe(({blockComponentRegistry}) => {
    blockComponentRegistry.registerCustomComponent("lbr:luck", {
        onPlayerBreak(event, params) {
            const {player, block} = event;
            if (!player) return;
            const {mode = 'random'} = params.params as LuckParams
            rollOutcome({player, block}, mode)
        }
    });
});
world.afterEvents.buttonPush.subscribe((event) => {
    const { block, dimension, source } = event;
    // block.location = { x, y, z } of the button
    console.warn(`Button at ${block.location.x}, ${block.location.y}, ${block.location.z}`);
    console.warn(`Pushed by: ${source?.typeId}`);
});
