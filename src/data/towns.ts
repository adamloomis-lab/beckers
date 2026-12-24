// One page per town people drive in from. Minutes and miles are from a road-route
// lookup between each town center and the restaurant.
export type Town = {
  slug: string; name: string; min: number; miles: string; title: string; description: string
  h1: string; lead: string; route: string; why: { h: string; p: string }[]; plate: string; alt: string; order: string
}
export const towns: Town[] = [
  {
    slug: 'geneva', name: 'Geneva', min: 16, miles: '8.4',
    title: 'Restaurant near Geneva, Ohio | Becker’s in Ashtabula',
    description: 'Becker’s Restaurant is 16 minutes east of Geneva, Ohio on Route 20. Breakfast all day, big dinners, and wine country friendly hours.',
    h1: 'Geneva, supper’s 16 minutes away',
    lead: 'Get on Route 20, point the car east, and stop when you smell the grill.',
    route: 'Take Route 20 east out of town. It turns into West Prospect Road, and we’re at 1601.',
    why: [
      { h: 'Eat before the wineries', p: 'A plate of eggs and home-style potatoes makes a better tasting day. We open at 7 am, long before the first pour.' },
      { h: 'Or eat after them', p: 'Pot roast, mashed potatoes, and nobody on their feet but us. Monday through Saturday the kitchen runs to 9 pm.' },
    ],
    plate: 'pasta', alt: 'Pasta and meatballs in red sauce with parmesan and a breadstick', order: 'Spaghetti and meatballs with a dinner salad and garlic bread, $9.99.',
  },
  {
    slug: 'geneva-on-the-lake', name: 'Geneva-on-the-Lake', min: 20, miles: '10.1',
    title: 'Where to eat near Geneva-on-the-Lake | Becker’s Restaurant',
    description: 'Staying in Geneva-on-the-Lake? Becker’s is 20 minutes away in Ashtabula, with breakfast from 7 am, room for a crowd, and a full bar.',
    h1: 'Breakfast before the beach',
    lead: 'You’re 20 minutes from pancakes the size of your sand castle plans.',
    route: 'Follow Route 531 along the lake, take Route 45 south to Route 20, then head east to 1601 West Prospect Road.',
    why: [
      { h: 'Feed the whole cottage', p: 'Ten people, three generations, one kid who only eats waffles. Call ahead so the table’s ready.' },
      { h: 'Worth leaving the Strip for', p: 'When everybody’s had enough fried dough, come sit down to a real supper with two sides and grilled garlic bread.' },
    ],
    plate: 'pancakes', alt: 'A stack of pancakes with whipped cream, two eggs and bacon', order: 'Buttermilk pancakes, three for $5.99.',
  },
  {
    slug: 'conneaut', name: 'Conneaut', min: 25, miles: '14.8',
    title: 'Restaurant near Conneaut, Ohio | Becker’s in Ashtabula',
    description: 'Becker’s Restaurant is 25 minutes west of Conneaut on Route 20. Homestyle dinners with two sides, breakfast all day, and catering that travels.',
    h1: 'Conneaut, take 20 to supper',
    lead: 'One road, no turns, and a pork chop at the end of it.',
    route: 'Take Route 20 west for about 15 miles. Go through Ashtabula, and we’re on West Prospect Road at 1601.',
    why: [
      { h: 'A good halfway table', p: 'Got family in Conneaut and family in Geneva? We’re close to the middle, and the lot is big enough for both sides.' },
      { h: 'We cater out your way', p: 'Graduations, reunions, funeral meals. Tell us the date and the headcount and we’ll work out the rest.' },
    ],
    plate: 'pork-chop', alt: 'A grilled pork chop with broccoli and a loaded baked potato', order: 'Grilled pork chops with two sides, $11.99.',
  },
  {
    slug: 'jefferson', name: 'Jefferson', min: 20, miles: '10.1',
    title: 'Restaurant near Jefferson, Ohio | Becker’s in Ashtabula',
    description: 'Becker’s Restaurant is 20 minutes north of Jefferson, Ohio. Lunch in a bread bowl, 55+ dinners from $9.99, and a private room for groups.',
    h1: 'Jefferson, court’s adjourned for lunch',
    lead: 'Twenty minutes up Route 46, and the salads come in a bowl you can eat.',
    route: 'Take Route 46 north to Route 20, then go west to 1601 West Prospect Road.',
    why: [
      { h: 'Fair week, fed right', p: 'After a day on your feet at the county fair, sit down to a real supper and a bottomless cup of coffee.' },
      { h: 'Office lunch, sorted', p: 'Bring the crew here, or have us bring the lunch. The private room works for trainings and send-offs.' },
    ],
    plate: 'p-bread-bowl', alt: 'A chef salad piled into a parmesan bread bowl', order: 'Classic Chef in a parmesan bread bowl, $11.99.',
  },
  {
    slug: 'kingsville', name: 'Kingsville', min: 15, miles: '8.3',
    title: 'Restaurant near Kingsville, Ohio | Becker’s in Ashtabula',
    description: 'Becker’s Restaurant is 15 minutes from Kingsville, Ohio. Family dinners, fresh-baked pies and muffins, and breakfast any hour we’re open.',
    h1: 'Kingsville, save room for pie',
    lead: 'You’re 15 minutes from dinner and maybe 40 from dessert.',
    route: 'Take Route 193 north to Route 20, then go west into Ashtabula to 1601 West Prospect Road.',
    why: [
      { h: 'Close enough for a Tuesday', p: 'It doesn’t have to be a birthday. Spaghetti and meatballs is $9.99, and somebody else does the dishes.' },
      { h: 'Take the case home', p: 'Buy three mammoth muffins and you get three free. That’s breakfast sorted until the weekend.' },
    ],
    plate: 'strawberry-pie', alt: 'A strawberry pie piled with whipped cream', order: 'Ask about today’s fruit pies.',
  },
]
