// PACK-26 (design docs/designs/pack-26-storage.md, approved by the user 2026-12-23; Orchestrator 12-26: both accumulators): energy storage in line.
// Split the Atom's accumulators: the zinc row (the bottom row of the upright one, the left column of the horizontal one)
// becomes redstone, golden sheet, redstone. Replaced by id: same id, same result, new pattern. The old recipe must be gone (log counts).
ServerEvents.recipes(event => {
  const swap = (id, pattern) => {
    let before = 0
    event.forEachRecipe({ id: id }, r => { before++ })
    event.remove({ id: id })
    event.shaped(Item.of(id, 1), pattern, {
      C: 'sta:cable',
      Z: '#c:ingots/zinc',
      B: 'create:brass_casing',
      R: 'minecraft:redstone',
      G: 'create:golden_sheet'
    }).id(id)
    let after = 0
    event.forEachRecipe({ id: id }, r => { after++; console.info('[pack26_storage] ' + id + ' now ' + String(r.json)) })
    console.info('[pack26_storage] ' + id + ' recipes before ' + before + ', after ' + after)
  }
  swap('sta:accumulator', ['C C', 'ZBZ', 'RGR'])
  swap('sta:horizontal_accumulator', ['RZC', 'GB ', 'RZC'])
})

// Proof after loading: log what the recipe manager really holds for both ids (mid-event counts show 0 for new recipes).
function pack26Report(server, id) {
  var RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  var opt = server.recipeManager.byKey(RL.parse(id))
  if (opt.isPresent()) {
    console.info('[pack26_storage] loaded ' + id + ' -> ' + String(opt.get().value().getIngredients()))
  } else {
    console.info('[pack26_storage] loaded ' + id + ' -> MISSING')
  }
}
ServerEvents.loaded(event => {
  pack26Report(event.server, 'sta:accumulator')
  pack26Report(event.server, 'sta:horizontal_accumulator')
})
