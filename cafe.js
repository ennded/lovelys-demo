// Everything about one cafe lives in this file. For a new cafe, change this file and the photos in img/.
// One dish per line:  mark  name | price,price | chillies 0-3 | sizes (only if different from the section)
// mark: v = veg, n = non-veg, x = the menu does not say.  A price of "-" means that size is not sold.
const CAFE = {
  key: 'demo-lovelys-1',
  name: 'Lovely’s Baker Street', short: 'Lovely’s', by: 'Sangam',
  phone: '+917774022299', phoneText: '77740 22299',
  address: 'Shop 4, Laxmi Niwas, near NIT Garden, Adarsh Colony, Trimurti Nagar, Nagpur 440022',
  map: 'https://www.google.com/maps/search/?api=1&query=Lovely%27s+Baker+Street+Trimurti+Nagar+Nagpur',
  opens: 11, closes: 22, tables: 6, rating: '4.2', reviews: '1,154', quote: 'The food is amazing.',
  hero: { img: 'hero', alt: 'A tall crispy chicken burger with melted cheese', title: 'Handcrafted burgers, stacked high', dish: 'Classic American cheese burger', size: 'Crispy fried' },
  favs: [['Peri peri fries', 'fries'], ['Paneer tikka pizza', 'pizza'], ['Smoky ghost pepper chicken wings', 'wings'], ['Nutella overload waffle', 'waffle']],
  tiles: ['Chicken burgers', 'Veg burgers', 'Fries', 'Veg pizza', 'Chicken bucket', 'Shakes', 'Waffles', 'Chocolava', 'Freezers'],
  combo: { mains: ['Chicken burgers', 'Veg burgers', 'Veg pizza', 'Wraps', 'Pasta'], drinks: ['Classic cold coffee', 'Mojito mint', 'Oreo shake'], sweets: ['Chocochip brownie', 'Choco delight waffle', 'Oreo chocolava bomb'] },
  menu: [
    { name: 'Chicken burgers', img: 'burger', sizes: ['Grilled juicy patty', 'Chicken patty', 'Crispy fried chicken'], extras: ['Multigrain bun for a burger'], items: `
n Classic chicken burger | 179,199,219
n Classic American cheese burger | 189,219,239
n OG peri peri chicken burger | 199,229,249 | 2
n OG hot n spicy chicken burger | 199,229,249 | 2
n Creamy peri peri chicken burger | -,-,259 | 1
n Jamaican chicken burger | 199,229,249 | 1
n Butter chicken burger | -,-,259
n El Mexicano chicken burger | 229,249,269
n El Mexicano crisp chicken burger | 239,259,279
n Mac n cheese chicken burger | 239,259,279
n NYC chicken burger | 249,269,289
n Bhoot jholokia chicken burger | 249,269,289 | 3
n Classic Chicago chicken burger | 249,269,289 | 1
n Smoky tandoori chicken burger | 249,269,289
n Spicy Korean BBQ chicken burger | 249,269,289 | 1
n Chimichurri chicken burger | 249,269,289
n TRex chicken burger | 279,299,319
n Cheese dip chicken burger | 259,279,299
n Cheddar cheese melt chicken burger | -,-,299
n Fat boy chicken burger | 279,299,319 | 1
n Big shot chicken burger | -,299,319
n Hot shot chicken burger | -,319,339
n Big bang chicken burger | 279,299,319
n Big bang chicken pro burger | 299,319,339
n Big mess chicken burger | 289,309,329
n Big mess chicken pro burger | 299,319,339
n Heavy duty chicken burger | -,-,349 | 2 | ,,Grilled patty and fried chicken
n Big smash chicken burger | -,-,399` },
    { name: 'Veg burgers', img: 'vegburger', sizes: ['Veggie aloo patty', 'Paneer patty'], extras: ['Multigrain bun for a burger'], items: `
v Classic veg cheese burger | 139,159 | 1
v Classic American cheese veg burger | 149,169
v OG veg burger | 149,169
v Herb corn n cheese burger | 149,169
v Cheese fries burger | 159,179
v Cheese fries pro burger | 179,199 | 1
v Smoky tandoori veg burger | 199,219
v OG hot n spicy veg burger | 199,219 | 2
v OG peri peri veg burger | 199,219 | 2
v El Mexicano veg burger | 199,219
v El Mexicano crisp veg burger | 209,229 | 1
v Bhoot jholokia veg burger | 209,229 | 3
v Mac n cheese veg burger | 209,229
v Pizza veg burger | 209,229
v Classic Chicago veg burger | 209,229 | 1
v NYC veg burger | 229,249 | 1
v Chimichurri veg burger | 229,249
v Cheese dip veg burger | 249,269
v Cheddar cheese melt veg burger | 249,269
v Spicy Korean BBQ veg burger | 249,269
v TRex veg burger | 249,269
v Big bang veg burger | 259,279
v Big bang veg pro burger | 269,289 | 1
v Big mess veg burger | 279,299
v Big mess veg pro burger | 289,309
v Heavy duty veg burger | 299,319` },
    { name: 'Fries', img: 'fries', sizes: ['Regular, serves 1 to 2', 'Large, serves 2 to 3'], items: `
x Classic french fries | 149,189
x Peri peri fries | 159,199
x Hot n spicy fries | 159,199
x Tikka masala fries | 159,199
x Cream n onion fries | 159,199
x Lemon pepper fries | 159,199
x Cajun spice fries | 159,199
x Jamaican fries | 159,199
x All spice fries | 159,199` },
    { name: 'Gourmet fries', img: 'fries', extras: ['Sausage topping for fries', 'Chicken pepperoni topping for fries', 'Smoked chicken salami topping for fries', 'Spicy shredded chicken topping for fries'], items: `
v Super cheese fries | 239
v Messy fries | 259
v Cheddar cheese fries | 259
v Spicy Korean BBQ fries | 259
v Bhoot jholokia fries | 269
v OG peri peri fries | 269
v NYC fries | 269
v American cheese fries | 279
v Smoky tandoori fries | 279` },
    { name: 'Chicken wings', img: 'wings', sizes: ['4 pcs', '6 pcs'], items: `
n Hot sriracha sauce chicken wings | 239,299 | 3
n Smoky ghost pepper chicken wings | 239,299 | 3
n Korean spicy BBQ wings | 239,299 | 2
n Butter garlic sauce wings | 239,299` },
    { name: 'Chicken bucket', img: 'bucket', sizes: ['4 pcs', '6 pcs'], items: `
n Peri peri chicken | 299,399 | 1
n Super hot n spicy chicken | 299,399 | 2
n Indian spice chicken | 299,399 | 1
n Jamaican chicken | 299,399
n Smoked chicken | 299,399
n Lemon pepper chicken | 299,399
n Cream n onion chicken | 299,399
n All spice chicken | 349,419 | 1` },
    { name: 'Chicken popcorn', img: 'popcorn', sizes: ['Regular', 'Large'], items: `
n OG chicken popcorn | 249,299
n Peri peri popcorn | 249,299
n Hot n spicy popcorn | 249,299
n Cajun spice chicken popcorn | 249,299
n Tikka masala popcorn | 249,299
n Lemon pepper popcorn | 249,299
n Jamaican popcorn | 249,299
n All spice popcorn | 249,299` },
    { name: 'Onion rings', img: 'rings', sizes: ['Regular, 6 pcs', 'Large, 12 pcs'], items: `
x OG onion rings | 159,189
x Peri peri onion rings | 169,189
x Super hot onion rings | 169,199` },
    { name: 'Veg pizza', img: 'pizza', items: `
v Margherita pizza | 179
v Corn n cheese pizza | 179
v Exotic veg pizza | 189
v Paneer tikka pizza | 219
v Grilled paneer pizza | 219 | 1
v Butter paneer pizza | 219
v Tandoori paneer pizza | 219
v Peri peri paneer pizza | 219 | 2
v Jamaican paneer pizza | 219
v Bhoot jholokia paneer pizza | 249 | 3` },
    { name: 'Chicken pizza', img: 'chickenpizza', items: `
n Chicken tikka pizza | 239
n Herb chicken sausage pizza | 239
n Butter chicken pizza | 239
n Peri peri chicken pizza | 239 | 2
n Grilled chicken pizza | 239 | 2
n Jamaican chicken pizza | 239
n Cajun spice chicken pizza | 239
n Lemon pepper chicken pizza | 239
n Bhoot jholokia chicken pizza | 239 | 3
n Triple chicken pizza | 349` },
    { name: 'Pasta', img: 'pasta', sizes: ['Veg', 'Non-veg'], items: `
x Bechamel white sauce pasta | 199,249
x Marinara red sauce pasta | 199,249
x Creamy peri peri sauce pasta | 199,249` },
    { name: 'Spaghetti', img: 'spaghetti', sizes: ['Chicken', 'Prawns'], items: `
v Butter garlic spaghetti with lemon pepper paneer | 299 | 0 | -
v Creamy peri peri spaghetti with grilled peri peri paneer | 299 | 1 | -
v Pomodoro spaghetti with spicy grilled paneer | 299 | 2 | -
v Aglio e olio | 299 | 0 | -
n Butter garlic spaghetti, lemon pepper grilled | 349,399
n Creamy peri peri spaghetti, peri peri grilled | 349,399 | 1
n Pomodoro spaghetti, spicy grilled | 349,399 | 2` },
    { name: 'Sandwiches', img: 'sandwich', items: `
v Veggie mayo sandwich | 169
v Veggie Mexican sandwich | 169
v Corn n cheese sandwich | 179
v Paneer tikka sandwich | 199
v Peri peri paneer sandwich | 199
v Grilled paneer sandwich | 199
n Chicken mayo sandwich | 199
n Mexican chicken sandwich | 199
n Peri peri chicken sandwich | 199
n Chicken tikka sandwich | 199
n Grilled chicken sandwich | 199` },
    { name: 'Wraps', img: 'wrap', items: `
v Crispy paneer wrap | 239
n Crispy chicken wrap | 259` },
    { name: 'Nachos and nuggets', img: 'nachos', sizes: ['4 pcs', '6 pcs', '8 pcs', '10 pcs', '12 pcs'], items: `
x Nachos with cheese | 179 | 0 | -
n Double chicken nachos | 199 | 0 | -
x Cheese corn nuggets | 99,149,179,199,209
n Chicken nuggets | 119,159,189,209,219` },
    { name: 'Extra dips', img: 'dip', items: `
x Mayo dip | 30
x Peri peri mayo | 40
x Hot n spicy mayo | 40
x Cheesy jalapeno sauce | 40
x Cheddar cheese sauce | 50
x Peri peri hot sauce | 50
x Hot n spicy hot sauce | 50` },
    { name: 'Mini pancakes', img: 'pancake', sizes: ['4 pcs', '6 pcs'], items: `
x Choco pancake | 119,169
x Milky pancake | 119,169
x Dark choco pancake | 119,169
x Nutella overload pancake | 139,189
x Lotus Biscoff pancake | 159,199` },
    { name: 'Waffles', img: 'waffle', items: `
x Choco delight waffle | 149
x Dark choco waffle | 149
x Milkyway waffle | 149
x Choco Kitkat waffle | 159
x Oreo delight waffle | 159
x Nutella overload waffle | 179
x Lotus Biscoff waffle | 199` },
    { name: 'Chocolava', img: 'lava', extras: ['Ice cream with a dessert'], items: `
x Chocolava | 140
x OG chocolava bomb | 160
x Kitkat chocolava bomb | 100
x Oreo chocolava bomb | 160
x Nutella chocolava bomb | 200
x Biscoff chocolava bomb | 240` },
    { name: 'Brownies', img: 'brownie', extras: ['Ice cream with a dessert'], items: `
x Chocochip brownie | 99
x Kitkat choco brownie | 129
x Nutella overload brownie | 149
x Biscoff brownie | 169` },
    { name: 'Shakes', img: 'shake', items: `
x Classic cold coffee | 99
x Kitkat shake | 109
x Chocochip shake | 109
x Brownie shake | 119
x Oreo shake | 119
x Rasmalai shake | 119
x Pineapple shake | 119
x Mixed berry shake | 119
x Mango shake | 119
x Oreo cold coffee | 129
x Nutella shake | 169
x Ferrero Rocher shake | 179
x Lotus Biscoff shake | 199` },
    { name: 'Freezers', img: 'mojito', items: `
x Mojito mint | 119
x Blue lagoon mojito | 119
x Green apple mojito | 129
x Watermelon mojito | 129
x Litchi delight | 129
x Green apple punch | 129
x Watermelon blast | 129
x Blue lagoon | 129
x Peach blossom | 129
x Lemon ice tea | 119
x Peach ice tea | 119
x Litchi ice tea | 119` },
    { name: 'Extras', hide: 1, items: `
x Multigrain bun for a burger | 30
x Ice cream with a dessert | 30
n Sausage topping for fries | 59
n Chicken pepperoni topping for fries | 69
n Smoked chicken salami topping for fries | 69
n Spicy shredded chicken topping for fries | 69` }
  ]
};
