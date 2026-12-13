/* ============================================================
   GAN'S PIZZA SPINNER: EDIT ME
   Change anything here, save, and refresh the page.
   Keep the quotes and commas exactly as they are.
   TIP: if a sentence has an apostrophe, use the curly one ’
   (like Gan’s). A straight ' inside 'quotes' breaks the page.
   ============================================================ */

const BRAND = {
  name: 'Gan’s',
  sub: 'PIZZA',
  tagline: 'craving pizza AGAIN but confused on what Gan special to have? give this a spin.',
  orderLabel: 'order from Gan',
  orderUrl: '',                   // paste an Instagram / website link here to show the button
};
const THEME = {
  '--red': '#9b1c1f',       // page background
  '--oat': '#f6efe2',       // cream text on dark buttons
  '--sand': '#f1e6d3',      // machine
  '--espresso': '#4a1013',  // deep wine: buttons and text
  '--sage': '#5f6b34',      // basil green accent
};

// 1) THE REELS
//    key = label on the reel, en = English name used in the order ticket
//    slots: 3 means that reel gets 3 windows (for pizzas with multiple toppings)
//    'No Topping' lets a slot come up empty.
const REELS = [
  {key:'ਡੋ', en:'Dough', items:[['🫓','Thin Crust'],['🍕','Standard Crust'],['🔲','Detroit Style']]},
  {key:'ਸੌਸ', en:'Sauce', items:[['🍅','Homemade Red'],['🥫','Marinara'],['🌿','Pesto'],['🥛','White Sauce'],['🍛','Malai Tikka']]},
  {key:'ਚੀਜ਼', en:'Cheese', items:[['🧀','Shredded Mozzarella'],['⚪','Fresh Mozzarella'],['🧀','Parmesan'],['🧈','Feta'],['🤍','Burrata']]},
  {key:'ਟੋਪਿੰਗ', en:'Toppings', slots:3, items:[['🍄','Mushrooms'],['🫑','Bell Peppers'],['🍅','Tomatoes'],['🧅','Red Onions'],['🧅','White Onions'],['🟤','Caramelized Onions'],['🟨','Paneer'],['🫒','Olives'],['🌱','Plant Pepperoni'],['🥬','Artichoke'],['🌶️','Jalapeño'],['⬜','No Topping']]},
  {key:'ਫਿਨਿਸ਼', en:'Finish', items:[['🫒','Olive Oil'],['🔥','Chili Oil'],['🌿','Oregano'],['🌾','Chives'],['🍃','Fresh Basil'],['💚','Pesto Drizzle'],['🍯','Hot Honey'],['🌶️','Red Chili Flakes'],['🧀','Grated Parmesan']]},
  {key:'ਡਿਪ', en:'Dip', items:[['🥣','House Ranch'],['🌶️','Spicy Ranch'],['🔴','Sriracha'],['🍯','Hot Honey'],['💚','Green “Papu” Sauce']]}
];
// Jackpots: [name, {reelNumber: 'Item' or ['Item','Item']}]
// Reel numbers: 0 dough, 1 sauce, 2 cheese, 3 toppings, 4 finish, 5 dip
// For toppings, list the ones that must show up in any of the 3 windows.
const JACKPOTS = [
  ['Burrata Pizza',   {2:'Burrata', 4:'Fresh Basil'}],
  ['Gora Special',    {1:'White Sauce', 3:['Mushrooms','Red Onions']}],
  ['Curry Muncher',   {1:'Malai Tikka', 3:['Paneer','Bell Peppers']}],
  ['Veggie Za',       {1:'Marinara', 3:['Mushrooms','Bell Peppers']}],
  ['Classic Cheese',  {0:'Standard Crust', 1:'Marinara', 2:'Shredded Mozzarella'}],
  ['Detroit Style',   {0:'Detroit Style', 1:'Homemade Red', 2:'Shredded Mozzarella'}],
];

// 2) MOOD PICKER
const DOUGH_FOR = {Snack:'Thin Crust', Hungry:'Standard Crust', Starving:'Detroit Style'};
const TAGS = {
  Cheesy:['Burrata','Fresh Mozzarella','Shredded Mozzarella','Parmesan','Grated Parmesan','Feta'],
  Spicy:['Malai Tikka','Jalapeño','Chili Oil','Red Chili Flakes','Hot Honey','Spicy Ranch','Sriracha','Green “Papu” Sauce'],
  Veggie:['Mushrooms','Bell Peppers','Tomatoes','Red Onions','White Onions','Caramelized Onions','Olives','Artichoke','Plant Pepperoni','Pesto','Homemade Red','Fresh Basil','Oregano','Chives'],
  Creamy:['White Sauce','Malai Tikka','Burrata','Fresh Mozzarella','Paneer','House Ranch','Feta','Pesto']
};

// 3) What Gan says when someone wins
const QUIPS = ['daas approves.','now we’re talking.','don’t forget the hot honey hehe','perfect!','order that one.'];

// 4) PERSONAL TOUCHES
const PERSONAL = {
  welcome: 'fresh out of the oven, made for all of Ganeev’s pyaares.',
  footer: 'made with love.',
  spinLines: ['stretching the dough…', 'spooning the sauce…', 'oven’s hot…', 'gan’s prepping…'],
  okLines: ['daas would make this for you in a heartbeat.', 'dinner at Ganeev’s. pull up a chair.', 'I HEART GAN’S PIZZA.'],
  jackpotNotes: {
    'Burrata Pizza': 'the creamiest one.',
    'Gora Special': 'a white special, made just right.',
    'Curry Muncher': 'for the ones who love a lil pizzazz.',
    'Veggie Za': 'fresh, colorful, and gone in miliseconds.',
    'Classic Cheese': 'simple done right. Gan's best.',
    'Detroit Style': 'thick, crispy, corner pieces for everyone.'
  },
  jackpotDefault: 'a 407 Riviera Drive classic. come get one.',
  shareText: 'I spun "{pizza}" at Gan’s Pizzeria: {parts}. Come hungry.'
};
