ServerEvents.recipes(event => {
  const ids = [
    'create:smelting/ingot_uranium_compat_ic2',
    'create:blasting/ingot_uranium_compat_ic2',
    'create:splashing/ic2/crushed_raw_uranium',
  ]
  const filters = ids.map(id => ({ id: id }))
  filters.push({ input: 'create:crushed_raw_uranium', output: 'ic2:ingot_uranium' })
  let matched = []
  filters.forEach(f => {
    let n = 0
    event.forEachRecipe(f, r => { n++; matched.push(String(r.getId())) })
    console.info('[uranium_ic2_cut] matched ' + n + ' for ' + JSON.stringify(f))
    event.remove(f)
  })
  console.info('[uranium_ic2_cut] removed ids: ' + matched.join(', '))
})

// IC2 2.5.0 (plutonium): IC2's ores no longer carry the shared uranium tags, so Create's crushing wheels ignore them.
// One recipe per ore: 1 of IC2's raw item, a second at 75%, Create's usual experience nugget (times as for Create's iron and zinc ores).
ServerEvents.recipes(event => {
  const crush = (id, ore, time) => event.custom({
    type: 'create:crushing',
    ingredients: [{ item: ore }],
    processing_time: time,
    results: [
      { id: 'ic2:ore_uranium' },
      { id: 'ic2:ore_uranium', chance: 0.75 },
      { id: 'create:experience_nugget', chance: 0.75 }
    ]
  }).id(id)
  crush('kubejs:crushing/ic2_uranium_ore', 'ic2:uranium_ore', 250)
  crush('kubejs:crushing/ic2_deepslate_uranium_ore', 'ic2:deepslate_uranium_ore', 350)
  console.info('[uranium_ic2_cut] added crushing recipes for ic2:uranium_ore and ic2:deepslate_uranium_ore')
})
