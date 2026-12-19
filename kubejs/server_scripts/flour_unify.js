// GEN-526: one flour in the pack (POP, 2026-12-18; design approved by the Orchestrator).
// The canonical flour is one constant: change it here and in the POP normaliser, nothing else.
const CANON = 'bountifulfares:flour'
const DUPES = ['create:wheat_flour', 'ic2:flour']

// Food recipes that took raw wheat (item or #c:crops/wheat) now need flour. Wheat stays in hay, thatch, brooms, sacks, sun hats, whiskey and beer,
// Cobblemon pasture feeding and the milling recipes themselves (they make the flour).
const FOOD = [
  'minecraft:bread', 'minecraft:cookie', 'minecraft:cake',
  'brewinandchewin:pizza_from_wheat',
  'cobblemon:cake_with_moomoo_milk', 'cobblemon:campfire_pot/big_malasada', 'cobblemon:campfire_pot/cake_in_campfire_pot',
  'cobblemon:campfire_pot/casteliacone', 'cobblemon:campfire_pot/lumiose_galette', 'cobblemon:campfire_pot/poke_bait',
  'cobblemon:campfire_pot/rage_candy_bar', 'cobblemon:mod_compatibility/create/mixing/rage_candy_bar',
  'cobblemon:mod_compatibility/farmersdelight/apple_pie', 'cobbreeding:cake',
  'culturaldelights:pie_crust_alt', 'culturaldelights:cooking/raw_pasta',
  'farmersdelight:apple_pie', 'farmersdelight:bread_from_wheat', 'farmersdelight:cake_from_milk_bottle', 'farmersdelight:cake_from_wheat',
  'farmersdelight:cookies_from_wheat', 'farmersdelight:honey_cookie', 'farmersdelight:honey_cookies_from_wheat', 'farmersdelight:pie_crust',
  'farmersdelight:sweet_berry_cookie', 'farmersdelight:sweet_berry_cookies_from_wheat', 'farmersdelight:wheat_dough_from_egg',
  'rusticdelight:cherry_blossom_cookie', 'rusticdelight:coffee_cookie', 'rusticdelight:cooking/batter', 'rusticdelight:syrup_cookie',
  'supplementaries:pancake',
  'tomtaru:cooking_pot/big_malasada_in_cooking_pot', 'tomtaru:cooking_pot/casteliacone_in_cooking_pot',
  'tomtaru:cooking_pot/lumiose_galette_in_cooking_pot', 'tomtaru:cooking_pot/medicine/carbos_in_cooking_pot',
  'tomtaru:cooking_pot/rage_candy_bar_in_cooking_pot', 'tomtaru:campfire_cooking/fried_hoglin_chop_in_campfire_pot'
]

ServerEvents.tags('item', event => {
  // one tag set: all three flour tags hold the canonical flour only
  ;['c:flour', 'c:flours', 'c:flours/wheat'].forEach(t => {
    event.removeAll(t)
    event.add(t, CANON)
  })
})

ServerEvents.recipes(event => {
  let n = 0
  DUPES.forEach(d => {
    // machines make the canonical flour; every recipe that takes a duplicate takes any flour
    event.replaceOutput({}, d, CANON)
    event.replaceInput({}, d, '#c:flour')
  })
  // GEN-526/GEN-585: replaceInput only reaches recipe types KubeJS has a schema for (crafting, Create). The pot and oven types
  // (cobblemon:cooking_pot*, farmersdelight:cooking, culturaldelights:baking) return false here and are overridden as data files in
  // kubejs/data/<namespace>/recipe/ instead; the log names the ids this loop could not reach so the two lists can be compared.
  let missed = []
  // replaceInput returns nothing; a recipe it changed reports hasChanged(), so count those.
  FOOD.forEach(id => {
    event.replaceInput({ id: id }, 'minecraft:wheat', '#c:flour')
    event.replaceInput({ id: id }, '#c:crops/wheat', '#c:flour')
    let hit = false
    event.forEachRecipe({ id: id }, r => { if (r.hasChanged()) hit = true })
    if (hit) n++; else missed.push(id)
  })
  console.info('flour_unify: strict flour replaced in ' + n + ' of ' + FOOD.length + ' listed recipes by script; ' + missed.length + ' left to data overrides or already flour: ' + missed.join(', ') + '; duplicates ' + DUPES.join(', ') + ' -> ' + CANON)
})
