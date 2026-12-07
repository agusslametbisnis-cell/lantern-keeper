// puzzle.js — the story state of The Lantern Keeper.
// One scene, one chain of five honest actions. Maro remembers
// everything the player has done, and his lines change with it.

export const STORM_SECONDS = 300; // five minutes before the storm hits

export function freshState() {
  return {
    hasKey: false, // brass key found under the rug
    hasOil: false, // oil can taken from the shelf
    chestOpen: false, // sea-chest unlocked with the brass key
    hasMatches: false, // matches found inside the chest
    lanternOiled: false, // oil poured into the lantern
    lanternLit: false, // the beacon is lit: the win
    clicks: 0, // every meaningful click, for the final score
    wrongUses: 0, // using the wrong thing on the wrong place
    elapsed: 0, // seconds since the game started
    over: false, // true once won or lost
    won: false,
    selected: null, // id of the selected inventory item, or null
  };
}

export function inventoryOf(state) {
  const items = [];
  if (state.hasKey) items.push('key');
  if (state.hasOil) items.push('oil');
  if (state.hasMatches) items.push('matches');
  return items;
}

// What the keeper says right now. He remembers the player's deeds.
export function maroLine(state) {
  if (state.lanternLit) return 'Look at her burn! The ships will see us tonight. Thank you, friend.';
  if (state.lanternOiled) return 'She is full of oil now. Strike a match and light her wick, quick.';
  if (state.chestOpen) return 'Matches! The chest kept them dry all these years. Oil the lantern first.';
  if (state.hasKey) return 'The brass key! That opens my sea-chest by the window. What is inside, I wonder...';
  if (state.hasOil) return 'Good, the oil can. The chest is locked, but I hid its key under the rug years ago.';
  return 'The storm is coming and my lantern is dark. Find the oil, find the key — and light the beacon.';
}
