// Delights unlisting (Orchestrator rulings 2026-12-13, Vat kept). PREPARED, NOT INSTALLED.
// Items stay registered (existing worlds safe); only recipes go.
const DRINKS = ['acid','apple_cider','beer','bloody_mary','brandy','butterbeer','cola','gin','ginger_beer','glow_wine',
  'lemon_liqueur','lemonade','margarita','mead','mojito','rum','tequila','vodka','whiskey','wine','vinegar']
const LEMON = ['lemon','lemon_crate','lemon_leaves','fruiting_lemon_leaves','lemon_log','lemon_wood','lemon_sapling','lemon_muffin']
ServerEvents.recipes(event => {
  // Vat stays: cheese, tofu, ice cream, pickles keep their aging recipes. Only drink/vinegar/cider outputs go.
  DRINKS.concat(LEMON).forEach(i => event.remove({ output: 'culturaldelights:' + i }))
  // pickles and pickled eggs use Kaleidoscope Tavern's vinegar now
  event.replaceInput({}, 'culturaldelights:vinegar', 'kaleidoscope_tavern:vinegar')
  event.remove({ input: 'culturaldelights:lemon' })
  // calamari + cooking oil: Rustic Delight's items are kept
  event.replaceInput({}, 'culturaldelights:raw_calamari', 'rusticdelight:calamari')
  event.replaceInput({}, 'culturaldelights:cooked_calamari', 'rusticdelight:cooked_calamari')
  event.replaceInput({}, 'culturaldelights:cooking_oil', 'rusticdelight:cooking_oil')
  event.remove({ output: 'culturaldelights:raw_calamari' })
  event.remove({ output: 'culturaldelights:cooked_calamari' })
  event.remove({ output: 'culturaldelights:cooking_oil' })
})
