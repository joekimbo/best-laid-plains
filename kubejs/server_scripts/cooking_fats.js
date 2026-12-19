// GEN-594: butter and cooking oil are interchangeable (POP, 2026-12-19; design approved by the Orchestrator).
// Every recipe that takes either fat takes any of them. Recipes whose OUTPUT is a fat (butter, cooking oil, sunflower oil, plant-oil filling)
// are left alone so one fat never turns into the other. The tag is data (kubejs/data/plainolpatches/tags/item/cooking_fats.json).
// replaceInput reaches crafting recipes; the farmersdelight:cooking pot recipes are overridden as data files in kubejs/data/<ns>/recipe/.
const FATS = '#plainolpatches:cooking_fats'
const CRAFTING = ['culturaldelights:butterbeer', 'culturaldelights:buttered_toast', 'culturaldelights:popcorn_bucket', 'farmersdelight:pie_crust']
const OLD = ['culturaldelights:butter', '#c:butter', 'rusticdelight:cooking_oil', 'culturaldelights:cooking_oil', '#c:cooking_oil', '#rusticdelight:cooking_oil']

ServerEvents.recipes(event => {
  let done = [], missed = []
  CRAFTING.forEach(id => {
    OLD.forEach(o => event.replaceInput({ id: id }, o, FATS))
    let hit = false
    event.forEachRecipe({ id: id }, r => { if (r.hasChanged()) hit = true })
    if (hit) done.push(id); else missed.push(id)
  })
  console.info('cooking_fats: replaced by script in ' + done.join(', ') + '; not reached by script (data override or already done): ' + missed.join(', '))
})
