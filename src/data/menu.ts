// The printed Becker's menu, transcribed. Prices are the printed ones: check
// them against the newest printed menu whenever it changes.
export type MenuItem = { name: string; price?: string; desc?: string }
export type MenuGroup = { title: string; note?: string; items: MenuItem[] }
export type MenuSection = { id: string; title: string; tagline: string; groups: MenuGroup[] }

export const menuPdf = '/menu/beckers-menu.pdf'

export const menuSections: MenuSection[] = [
  {
    id: 'breakfast',
    title: 'Breakfast',
    tagline: 'Served all day. Eggs for supper is fine by us.',
    groups: [
      {
        title: 'Breakfast Favorites',
        note: 'Served with choice of potato and 3 pancakes, toast, or a mammoth muffin.',
        items: [
          { name: 'Traditional', price: '$9.99', desc: 'Two eggs, 4 pieces of bacon or 4 links.' },
          { name: 'Country Fried Steak', price: '$10.99', desc: 'Lightly breaded steak smothered with country gravy, served with two eggs.' },
          { name: 'Sirloin Steak', price: '$13.99', desc: 'Tender USDA sirloin steak medallions smothered with mushrooms & onions, served with two eggs.' },
          { name: 'Corned Beef Hash', price: '$10.99', desc: 'Served with two eggs.' },
          { name: "Hearty Man's Breakfast", price: '$10.99', desc: 'Two eggs, kielbasa, 2 pieces of bacon, and 2 sausage links.' },
        ],
      },
      {
        title: '3-Egg Omelets',
        note: 'Served with choice of potato and 3 pancakes, toast, or a mammoth muffin. Egg whites available.',
        items: [
          { name: 'Build Your Own Omelet', price: '$10.29', desc: 'Pick three: bacon, sausage, ham, onions, mushrooms, tomato, spinach, green peppers, cheddar, pepper jack, or Swiss. Extra items $0.60 each.' },
          { name: "Farmer's Omelet", price: '$10.69', desc: 'Ham, sausage, bacon, onions, peppers, shredded American cheese.' },
          { name: "Becker's Omelet", price: '$10.69', desc: 'Ham, green peppers, onions, hash browns, and shredded American cheese topped with cheddar cheese sauce.' },
          { name: 'Sirloin Steak Omelet', price: '$11.99', desc: 'Sirloin steak strips, mushrooms, onions, and shredded American cheese.' },
          { name: 'Everything Omelet', price: '$10.99', desc: 'Ham, tomato, mushrooms, green peppers, onions, and shredded American cheese.' },
          { name: 'Chorizo Omelet', price: '$10.99', desc: 'Smoked chorizo, onions, green peppers, pepper jack, and avocado on the side. Served with sour cream and salsa.' },
          { name: 'Mediterranean Omelet', price: '$10.69', desc: 'Spinach, feta cheese, roasted tomato, topped with hollandaise sauce.' },
          { name: 'Country-Style Omelet', price: '$11.99', desc: 'Ham, bacon, and sausage with shredded American cheese, topped with sausage gravy.' },
        ],
      },
      {
        title: 'From the Griddle',
        note: 'Make it a platter with 2 eggs and choice of bacon, sausage links, or sausage patty $1.99. Add strawberry, blueberry, cinnamon apple, or chocolate chip topping for $1.99.',
        items: [
          { name: 'Buttermilk Pancakes (3)', price: '$5.99' },
          { name: 'Country French Toast (3)', price: '$7.99' },
          { name: 'Belgian Waffle', price: '$6.99' },
          { name: 'Croissant French Toast', price: '$7.99', desc: 'Bavarian cream & fruit toppings.' },
          { name: 'Cinnamon Roll French Toast', price: '$7.99' },
          { name: 'Mountain Berry French Stack', price: '$10.99', desc: 'Layers of berry compote between slices of vanilla brioche French toast, topped with fresh berries, whipped cream, and powdered sugar.' },
          { name: 'Bananas Foster Pancakes', price: '$10.99', desc: 'Fresh banana slices in brown sugar and dark rum over sweet cream pancakes, topped with maple whipped cream, candied pecans, and maple syrup.' },
        ],
      },
      {
        title: 'Breakfast Classics',
        items: [
          { name: 'Sausage & Biscuit Platter', price: '$9.89', desc: 'Freshly baked biscuits and sausage topped with country gravy and shredded cheddar, served with 2 eggs, choice of potato, and bacon or sausage links.' },
          { name: 'Chicken & Biscuit Platter', price: '$10.29', desc: 'Hand-dipped chicken tenders and biscuits topped with country gravy and shredded cheddar, served with 2 eggs, choice of potato, and bacon or sausage links.' },
          { name: 'Eggs Benedict', price: '$10.29', desc: 'Toasted English muffin topped with bacon and hollandaise sauce. Choice of fruit, potato, toast, or mammoth muffin.' },
          { name: 'The Glotz', price: '$10.99', desc: '3 eggs, choice of 4 pieces of bacon, 4 links, or 2 sausage patties, 4 pancakes, and choice of potato.' },
          { name: 'Potato Pancakes', price: '$7.29 / $8.49', desc: 'Served with two pieces of bacon & applesauce. Three or five.' },
          { name: 'Veggie Benedict', price: '$11.99', desc: 'Toasted English muffin topped with 2 basted eggs, sautéed mushrooms, spinach, onion, roasted tomatoes, Swiss cheese, and hollandaise. Choice of fruit, potato, toast, or mammoth muffin.' },
        ],
      },
      {
        title: 'Breakfast Bowls',
        note: 'Add 3 pancakes, order of toast, or a mammoth muffin for $0.99.',
        items: [
          { name: 'Sausage, Ham & Bacon Bowl', price: '$10.99', desc: 'Crispy tater tots topped with sausage, bacon, ham, country gravy, two eggs, and shredded American cheese.' },
          { name: 'Chicken Tender Bowl', price: '$10.99', desc: 'Crispy tater tots topped with breaded chicken bites, two eggs, country gravy, and shredded American cheese.' },
          { name: 'Veggie Bowl', price: '$10.99', desc: 'Home-style potatoes topped with two eggs, oven-roasted tomato, onions, mushrooms, and spinach.' },
        ],
      },
      {
        title: 'Breakfast Sides',
        note: 'Buy 3 mammoth muffins, get 3 free!',
        items: [
          { name: 'Crispy Bacon (4)', price: '$3.29' },
          { name: 'Sausage Links (4)', price: '$3.29' },
          { name: 'Sausage Patties (2)', price: '$3.29' },
          { name: 'Smoked Kielbasa', price: '$3.29' },
          { name: 'Grilled Ham Slices (3)', price: '$4.29' },
          { name: 'Hash Browns', price: '$3.29' },
          { name: 'Breakfast Potatoes', price: '$3.29' },
          { name: 'Home-Style Potatoes', price: '$3.29' },
          { name: 'Tater Tots', price: '$3.29' },
          { name: 'Toast', price: '$2.49' },
          { name: 'English Muffin', price: '$2.49' },
          { name: 'Fresh Baked Biscuits (2)', price: '$2.59' },
          { name: 'Mammoth Muffin', price: '$2.89' },
        ],
      },
    ],
  },
  {
    id: 'lunch',
    title: 'Lunch',
    tagline: 'Sandwiches, burgers, and salads in a bread bowl.',
    groups: [
      {
        title: 'The Ultimate Sandwiches',
        note: 'Served with choice of fries, soup, or salad. Substitute onion rings for $1.99.',
        items: [
          { name: 'Chicken Parmesan', price: '$10.99', desc: 'Breaded Italian chicken, provolone, marinara, topped with shredded parmesan.' },
          { name: 'The Triple Club', price: '$9.99', desc: 'Oven-roasted turkey, bacon, lettuce, tomato, and mayo on choice of toasted bread.' },
          { name: 'The Big BLT', price: '$8.99', desc: 'Crispy bacon strips, lettuce, and tomato with mayo on toasted bread.' },
          { name: 'Chicken Salad Croissant', price: '$8.99', desc: 'House-made chicken salad with grapes and walnuts.' },
          { name: 'Spicy Chicken', price: '$11.49', desc: 'Crispy chicken breast dipped in hot sauce, pepper jack, bacon, onion tanglers, lettuce, and tomato.' },
          { name: 'Reuben', price: '$11.49', desc: 'Sliced corned beef, sauerkraut, and Swiss on grilled rye.' },
          { name: 'Chicken Tender Melt', price: '$11.49', desc: 'Chicken tenders, bacon, and pepper jack on grilled sourdough.' },
          { name: 'Patty Melt', price: '$10.99', desc: 'A grilled burger, sautéed onions, and cheddar on grilled rye.' },
          { name: 'Pot Roast Melt', price: '$10.99', desc: 'Tender beef pot roast between grilled parmesan sourdough with American cheese and a side of au jus.' },
          { name: 'Hot Open-Faced Sandwich', price: '$10.99', desc: 'Choice of homemade meatloaf, sliced roast beef, or roasted turkey & mashed potatoes, smothered with gravy. No sides with this one.' },
          { name: 'Caprese Chicken Sandwich', price: '$11.99', desc: 'Grilled chicken, roasted Roma tomato, fresh mozzarella, basil, balsamic glaze, and basil aioli.' },
          { name: 'Chicken and Brie', price: '$11.99', desc: 'Grilled chicken topped with caramelized onions, brie, lettuce, tomato, bacon, and avocado.' },
          { name: 'Snakebite Sourdough Turkey Melt', price: '$11.99', desc: 'Oven-roasted turkey on grilled sourdough with lettuce, tomato, jalapeños, applewood bacon, and jalapeño ranch slaw.' },
          { name: "Bula's Pastrami on Rye", price: '$11.99', desc: 'Shaved pastrami on marbled rye with provolone, brown mustard, and sweet pepper slaw.' },
        ],
      },
      {
        title: "Becker's Burgers",
        note: 'Served with choice of fries, soup, or salad. Lettuce, tomato, onion, and pickle on the side. Substitute a grilled chicken breast for any burger, or onion rings for $1.99.',
        items: [
          { name: 'The Original', price: '$10.99', desc: 'Choice of American, pepper jack, Swiss, or cheddar.' },
          { name: 'BBQ Tangler Burger', price: '$11.99', desc: 'Crispy bacon, onion tanglers, BBQ sauce, and melted American.' },
          { name: 'Breakfast Burger', price: '$11.99', desc: 'Crispy bacon, hash browns, American cheese, and a fried over-hard egg. Comes without the lettuce, tomato, onion, and pickle.' },
          { name: 'The Works', price: '$11.99', desc: 'Crispy bacon, sautéed onions, mushrooms, and choice of cheese.' },
          { name: 'Mushroom & Swiss Burger', price: '$11.49', desc: 'Swiss cheese smothered with mushrooms.' },
          { name: 'Filthy Burger', price: '$11.99', desc: 'BBQ pork, bacon, pepper jack, caramelized onion, and tanglers.' },
          { name: 'Black and Blue', price: '$11.99', desc: 'Cajun burger smothered with blue cheese, caramelized onions, and bacon.' },
          { name: 'Dijon Burger', price: '$11.99', desc: 'Sliced ham, Swiss, caramelized onions, Dijon mustard, and banana peppers.' },
        ],
      },
      {
        title: 'Hoagies & Wraps',
        note: 'Served with choice of fries, soup, or salad. Substitute onion rings for $1.99.',
        items: [
          { name: 'Philly Cheesesteak', price: '$11.99', desc: 'Beef or chicken sautéed with peppers, mushrooms, and onions, smothered with provolone on a toasted hoagie.' },
          { name: 'The Sicilian', price: '$11.49', desc: 'Grilled ham, pepperoni, bacon, provolone, lettuce, and tomato on a toasted hoagie.' },
          { name: 'Buffalo Chicken Wrap', price: '$11.49', desc: 'Crispy chicken tenders in hot sauce with pepper jack, tomatoes, and lettuce.' },
          { name: 'Turkey Bacon Avocado Wrap', price: '$10.99', desc: 'House-roasted turkey, bacon, avocado, lettuce, tomato, and choice of cheese.' },
          { name: 'Chicken Caesar Wrap', price: '$11.99', desc: 'Grilled chicken, romaine, shaved parmesan, tomato, and Caesar dressing.' },
          { name: 'French Dip', price: '$11.99', desc: 'Sliced roast beef with sautéed onions and Swiss on a toasted hoagie, served with au jus.' },
        ],
      },
      {
        title: 'Bread Bowl Salads',
        note: 'Served in a parmesan cheese bread bowl. Dressings: ranch, blue cheese, honey mustard, French, Italian, 1000 island, oil & vinegar, balsamic vinaigrette, or hot bacon.',
        items: [
          { name: 'Dinner Side Salad', price: '$3.99' },
          { name: 'Classic Chef', price: '$11.99', desc: 'Fresh greens topped with house-roasted turkey, bacon, ham, tomato, egg, and cheddar & Swiss.' },
          { name: 'Chicken Crunch Salad', price: '$11.99', desc: 'Crunchy chicken strips, red onion, green peppers, bacon, tomatoes, and cheddar over fresh greens.' },
          { name: 'Steak or Grilled Chicken', price: '$11.99', desc: 'Fresh greens, tomatoes, cheddar, and red onions topped with French fries.' },
          { name: 'Blackened Chicken & Avocado', price: '$11.99', desc: 'Blackened chicken over fresh greens with avocado, black bean & corn relish, cheddar, and crispy tortilla strips.' },
          { name: 'Chicken Caesar', price: '$11.99', desc: 'Chopped romaine, parmesan, croutons, grilled chicken, with Caesar dressing on the side.' },
        ],
      },
      {
        title: 'Pick 2 or Pick 3',
        note: 'Pick 2 for $7.99 or Pick 3 for $9.99. Choose from a bowl of soup, half sandwich (chicken melt, big BLT, chicken salad, ham & Swiss), a specialty salad, or a slice of fruit pie.',
        items: [],
      },
    ],
  },
  {
    id: 'appetizers',
    title: 'Appetizers',
    tagline: 'Get a few for the table.',
    groups: [
      {
        title: 'To Start & Share',
        items: [
          { name: 'Chicken Tenders', price: '$8.99', desc: 'Served with dipping sauce.' },
          { name: 'Cheese Sticks (6)', price: '$6.99', desc: 'Served with marinara.' },
          { name: 'Onion Rings (10)', price: '$8.99', desc: 'Served with dipping sauce.' },
          { name: 'Fried Pickle Spears (6)', price: '$6.99', desc: 'Served with ranch.' },
          { name: 'Buffalo Chicken Dip', price: '$9.99', desc: 'Served with fried tortilla chips.' },
          { name: 'Spinach & Artichoke Dip', price: '$9.99', desc: 'Served with fried tortilla chips.' },
          { name: 'Chicken Quesadilla', price: '$8.99', desc: 'Blackened chicken, shredded American cheese, pepper jack.' },
          { name: 'Pizza Logs', price: '$6.99', desc: 'Pepperoni and cheese rolls with marinara.' },
          { name: 'Breaded Mushrooms (10)', price: '$6.99' },
          { name: 'Pork Potstickers (8)', price: '$7.99', desc: 'Served with sweet chili sauce.' },
          { name: 'Fried Brussels Sprouts', price: '$9.99', desc: 'Topped with feta, diced bacon, and balsamic glaze.' },
          { name: 'Pretzel Logs', price: '$9.99', desc: '4 Bavarian pretzel logs served with beer cheese.' },
        ],
      },
    ],
  },
  {
    id: 'dinner',
    title: 'Dinner',
    tagline: 'Two sides and grilled garlic bread with most plates.',
    groups: [
      {
        title: 'Dinner Favorites',
        note: 'Served with choice of 2 sides & grilled garlic bread, unless otherwise noted.',
        items: [
          { name: 'Smothered Chicken', price: '$11.99', desc: 'Chicken breast topped with sautéed mushrooms, onions, green peppers, bacon, and Swiss.' },
          { name: 'Butterball Turkey & Dressing', price: '$10.99', desc: 'Hand-carved house-roasted Butterball turkey atop sage stuffing, with turkey gravy and cranberry sauce.' },
          { name: 'Beef Pot Roast', price: '$11.99', desc: 'Savory slow-braised beef smothered with peas, carrots, onions, and beef gravy.' },
          { name: 'Sirloin Steak', price: '$13.99', desc: 'Tender USDA sirloin steak medallions topped with sautéed mushrooms and onions.' },
          { name: 'Chicken Tenders', price: '$11.99', desc: 'Hand-dipped golden fried crispy tenders with your dipping sauce.' },
          { name: 'Country Fried Steak Dinner', price: '$11.99', desc: 'Home-style breaded steak smothered with country gravy.' },
          { name: 'Grilled Pork Chops', price: '$11.99', desc: 'Two pork chops, grilled and seasoned with choice of blackened or lemon pepper garlic.' },
          { name: 'Chicken Pot Pie', price: '$11.49', desc: 'Mini chicken pot pie. Served with salad and a slice of fruit pie.' },
          { name: 'Stir Fry', price: 'from $10.99', desc: 'Sautéed green peppers, onions, mushrooms, broccoli over rice pilaf. Vegetable $10.99 / Chicken $11.59 / Steak $12.99 / Shrimp $11.99. Served with a dinner salad and grilled garlic bread.' },
          { name: 'Pot Roast Poutine', price: '$15.99', desc: 'Slow cooked pot roast over hand cut julienne fries with fresh cheese curds, sautéed mushrooms, and house-made beef gravy. Served with a dinner salad.' },
          { name: 'French Onion Pot Roast Pie', price: '$13.99', desc: 'Oven-roasted pot roast in French onion soup under a flaky crust with melted Swiss. Served with a dinner salad.' },
          { name: 'Mac & Cheese Boule', price: '$15.99', desc: 'Mac & cheese topped with crispy fried onion and your favorite meat in a parmesan bread bowl. Chili, pulled pork, hot honey chicken, buffalo chicken, or burger. No sides.' },
        ],
      },
      {
        title: 'From the Sea',
        note: 'Served with choice of 2 sides & grilled garlic bread, unless otherwise noted.',
        items: [
          { name: 'Grilled Salmon', price: '$13.99', desc: 'Atlantic salmon fillet grilled with Cajun, lemon pepper, garlic, or teriyaki.' },
          { name: 'Grilled Tilapia', price: '$11.99', desc: 'Tilapia fillet grilled with blackened or lemon pepper garlic seasoning.' },
          { name: 'Ultimate Feast', price: '$13.99', desc: 'Two breaded cod fillets, clam strips, breaded shrimp (3), and 3 onion rings.' },
          { name: 'Butterfly Shrimp Dinner (6)', price: '$10.99', desc: 'Crispy butterfly jumbo shrimp.' },
          { name: 'Crab Stuffed Tilapia', price: '$13.99', desc: 'Tilapia stuffed with a Maryland crab cake, broiled in garlic herb butter and finished with roasted Roma tomatoes.' },
        ],
      },
      {
        title: 'Pasta',
        note: 'Served with a dinner salad & grilled garlic bread.',
        items: [
          { name: 'Spaghetti & Meatballs', price: '$9.99', desc: 'Spaghetti topped with house-made marinara & 2 meatballs.' },
          { name: 'Fettuccine Alfredo', price: 'from $10.99', desc: 'Fettuccine with tomatoes, broccoli, and creamy alfredo, topped with parmesan. Vegetable $10.99 / Chicken $11.49 / Breaded Chicken $11.99 / Shrimp $11.99.' },
          { name: 'Shrimp Florentine', price: '$14.99', desc: 'Grilled shrimp, sautéed spinach, and roasted tomatoes over alfredo with parmesan.' },
        ],
      },
      {
        title: 'Dinner Sides',
        items: [
          { name: 'Buttered Corn' },
          { name: 'Fresh Broccoli' },
          { name: 'Green Beans' },
          { name: 'Rice Pilaf' },
          { name: 'House-Made Mac & Cheese' },
          { name: 'French Fries' },
          { name: 'Crispy Tater Tots' },
          { name: 'House-Made Mashed Potatoes' },
          { name: 'Baked Potato' },
          { name: 'Cup of Soup' },
          { name: 'Pierogies with Onions' },
          { name: 'Glazed Carrots' },
        ],
      },
    ],
  },
  {
    id: 'fifty-five-plus',
    title: '55+ Menu',
    tagline: 'Smaller plates and smaller prices if you’re 55 or better.',
    groups: [
      {
        title: 'All-Day Breakfast (55+)',
        items: [
          { name: 'BYO Two-Egg Omelet', price: '$6.99', desc: 'Choice of two ingredients, served with two pancakes, toast, or mammoth muffin.' },
          { name: 'Eggs Benedict', price: '$6.99', desc: 'One basted egg, grilled ham, hollandaise on a grilled English muffin, with fresh fruit and choice of potato.' },
          { name: '3 Buttermilk Pancakes', price: '$5.99', desc: 'Two slices of bacon or two sausage links.' },
          { name: 'Country French Toast (2)', price: '$6.99', desc: 'Two slices of bacon or two sausage links.' },
          { name: '3 Potato Pancakes', price: '$6.99', desc: 'Two pieces of bacon and applesauce.' },
          { name: 'The Traveler', price: '$6.99', desc: 'Two pancakes, one egg, and two sausage links or two bacon.' },
        ],
      },
      {
        title: '55+ Club Dinners',
        note: 'Served with choice of 2 sides & grilled garlic bread.',
        items: [
          { name: 'Beef Pot Roast', price: '$10.99', desc: 'Slow-cooked, fall-apart goodness smothered with peas, carrots, onions, and beef gravy.' },
          { name: 'Oven Roasted Turkey', price: '$9.99', desc: 'Hand-carved house-roasted Butterball turkey atop sage stuffing with turkey gravy & cranberry sauce.' },
          { name: 'Sirloin Steak', price: '$11.99', desc: 'Tender USDA sirloin medallions topped with sautéed mushrooms and onions.' },
          { name: 'Country Fried Steak', price: '$9.99', desc: 'Home-style breaded steak smothered with country gravy.' },
          { name: 'Grilled Tilapia', price: '$9.99', desc: 'Two pieces of grilled tilapia with lemon pepper, Cajun, or garlic seasoning.' },
          { name: 'Butterfly Shrimp (5)', price: '$9.99', desc: 'Crispy butterfly jumbo shrimp.' },
          { name: 'Chicken Tenders (4)', price: '$9.99', desc: 'Golden fried crispy tenders with your choice of dipping sauce.' },
          { name: 'Grilled Chicken Breast', price: '$9.99', desc: 'Two 4 oz. chicken breasts with your choice of seasoning.' },
        ],
      },
    ],
  },
  {
    id: 'bakery-bar',
    title: 'Bakery and bar',
    tagline: 'Baked here, poured here.',
    groups: [
      {
        title: 'Fresh-Baked',
        note: 'Baked in-house. Flavors change, so ask what’s in the case.',
        items: [
          {
            name: 'Mammoth Muffins',
            desc: 'Blueberry, double chocolate, apple cinnamon, banana nut, Boston cream, Black Forest, cranberry orange nut, chocolate peanut butter, morning glory & more.',
          },
          { name: 'Jumbo Cookies', desc: 'Chocolate chip and M&M, baked fresh.' },
          { name: 'Iced Cinnamon Rolls', desc: 'Drizzled with icing.' },
        ],
      },
      {
        title: 'Desserts',
        items: [
          { name: 'Fresh Fruit Pies', desc: 'Ask your server about today’s slices.' },
          { name: 'Daily Dessert Specials', desc: 'Whatever the kitchen made that day.' },
        ],
      },
      {
        title: 'From the Bar',
        note: 'Becker’s has a full bar. Must be 21+ with valid ID.',
        items: [
          { name: 'Margaritas', desc: 'Hand-shaken, on the rocks or frozen.' },
          { name: 'Specialty Cocktails', desc: 'Rotating house drinks. Ask your bartender.' },
          { name: 'Beer', desc: 'Domestic, import & craft.' },
          { name: 'Wine', desc: 'By the glass or the bottle.' },
        ],
      },
      {
        title: 'Non-Alcoholic',
        items: [
          { name: 'Bottomless Coffee' },
          { name: 'Fountain Soft Drinks' },
          { name: 'Iced & Hot Tea' },
          { name: 'Juice & Milk', desc: 'Orange, apple, cranberry, or tomato.' },
          { name: 'Hot Chocolate' },
        ],
      },
    ],
  },
]

export const rawFoodNotice =
  'Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.'
