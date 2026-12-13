/* ============================================================
   GAN'S PIZZA SPINNER: EDIT ME
   Change anything here, save, and refresh the page.
   Keep the quotes and commas exactly as they are.
   ============================================================ */

// Name, colors, and the optional order button
const BRAND = {
  name: 'Gan’s',
  sub: 'PIZZERIA',
  tagline: 'Spin to build your pizza',
  orderLabel: 'Order from Gan',   // button text
  orderUrl: '',                   // paste an Instagram / website link here to show the button
};
const THEME = {
  '--oat': '#f4eee3',       // page background
  '--sand': '#e9dfce',      // machine
  '--espresso': '#3a2f28',  // buttons and text
  '--sage': '#8a9275',      // accent
};

// 1) THE REELS: ['emoji (not shown right now)', 'Name shown on the reel']
//    Add or remove lines freely.
const REELS = [
  {key:'Dough', items:[['🫓','Thin Crust'],['🍕','Standard Crust'],['🔲','Detroit Style']]},
  {key:'Sauce', items:[['🍅','Homemade Red'],['🥫','Marinara'],['🌿','Pesto'],['🥛','White Sauce'],['🍛','Malai Tikka']]},
  {key:'Cheese', items:[['🧀','Shredded Mozzarella'],['⚪','Fresh Mozzarella'],['🧀','Parmesan'],['🧈','Feta'],['🤍','Burrata']]},
  {key:'Topping', items:[['🍄','Mushrooms'],['🫑','Bell Peppers'],['🍅','Tomatoes'],['🧅','Red Onions'],['🧅','White Onions'],['🟤','Caramelized Onions'],['🟨','Paneer'],['🫒','Olives'],['🌱','Plant Pepperoni'],['🥬','Artichoke'],['🌶️','Jalapeño']]},
  {key:'Finish', items:[['🫒','Olive Oil'],['🔥','Chili Oil'],['🌿','Oregano'],['🌾','Chives'],['🍃','Fresh Basil'],['💚','Pesto Drizzle'],['🍯','Hot Honey'],['🌶️','Red Chili Flakes'],['🧀','Grated Parmesan']]},
  {key:'Dip', items:[['🥣','House Ranch'],['🌶️','Spicy Ranch'],['🔴','Sriracha'],['🍯','Hot Honey'],['💚','Green “Papu” Sauce']]}
];
// Jackpots: [name, {reelIndex: itemName or [itemNames]}]
const JACKPOTS = [
  ['Burrata Pizza',   {2:'Burrata', 4:'Fresh Basil'}],
  ['Gora Special',    {1:'White Sauce', 3:'Mushrooms'}],
  ['Curry Muncher',   {1:'Malai Tikka', 3:'Paneer'}],
  ['Veggie Za',       {1:'Marinara', 3:'Bell Peppers'}],
  ['Classic Cheese',  {0:'Standard Crust', 1:'Marinara', 2:'Shredded Mozzarella'}],
  ['Detroit Style',   {0:'Detroit Style', 1:'Homemade Red', 2:'Shredded Mozzarella'}],
  ['Honey Honey',     {4:'Hot Honey', 5:'Hot Honey'}],
  ['Pesto Overload',  {1:'Pesto', 4:'Pesto Drizzle'}]
];


// 2) MOOD PICKER: which dough each "how hungry" answer gives,
//    and which ingredients each craving leans toward (names must match the reels above)
const DOUGH_FOR = {Snack:'Thin Crust', Hungry:'Standard Crust', Starving:'Detroit Style'};
const TAGS = {
  Cheesy:['Burrata','Fresh Mozzarella','Shredded Mozzarella','Parmesan','Grated Parmesan','House Ranch','Feta'],
  Spicy:['Malai Tikka','Jalapeño','Chili Oil','Red Chili Flakes','Hot Honey','Spicy Ranch','Sriracha','Green “Papu” Sauce'],
  Veggie:['Mushrooms','Bell Peppers','Tomatoes','Red Onions','White Onions','Caramelized Onions','Olives','Artichoke','Plant Pepperoni','Pesto','Homemade Red','Fresh Basil','Oregano','Chives'],
  Creamy:['White Sauce','Malai Tikka','Burrata','Fresh Mozzarella','Paneer','House Ranch','Feta','Pesto']
};

// 3) What Gan says when someone wins
const QUIPS = ['Gan approves.','Now we’re talking.','That’s a keeper.','Perfetto!','Order that one.'];

// 4) PERSONAL TOUCHES: swap these for Ganeev's real phrases, inside-jokes and nicknames
const PERSONAL = {
  welcome: 'Fresh out of the oven, made for friends and family. Spin to see what Gan builds you.',
  footer: 'Made with love, for the people who show up hungry.',
  // shown while the reels spin (one is picked at random)
  spinLines: ['Stretching the dough…', 'Spooning the sauce…', 'Fire’s hot…', 'Gan’s cooking…'],
  // shown under a normal (non-jackpot) pizza
  okLines: ['Gan would make this for you in a heartbeat.', 'Dinner at Gan’s. Pull up a chair.', 'Not a jackpot, but I’d eat it.', 'Tell Gan you want this one.'],
  // custom note for each jackpot (name must match the JACKPOTS list above)
  jackpotNotes: {
    'Burrata Pizza': 'The creamy one. Everyone asks for seconds.',
    'Gora Special': 'A Gora special, made just right.',
    'Curry Muncher': 'For the ones who love a little masala.',
    'Veggie Za': 'Fresh, colorful, and gone in minutes.',
    'Classic Cheese': 'Simple done right.',
    'Detroit Style': 'Thick, crispy, corner pieces for everyone.',
    'Honey Honey': 'Sweet heat. Handle with care.',
    'Pesto Overload': 'Extra green, zero regrets.'
  },
  jackpotDefault: 'A Gan’s classic. Come get one.',
  // text used when someone taps "Share my pizza"; {pizza} and {parts} get filled in
  shareText: 'I spun "{pizza}" at Gan’s Pizzeria: {parts}. Come hungry.'
};
