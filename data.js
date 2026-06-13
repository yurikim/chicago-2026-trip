// Data for the Chicago 2026 trip itinerary microsite

const PLACES = {
  // ----- Sights -----
  "field-museum": {
    name: "Field Museum",
    url: "https://www.fieldmuseum.org/",
    description: "A world-renowned natural history museum famous for SUE the T. rex, plus vast collections covering ancient Egypt, dinosaurs, gems, and cultures from around the globe. A great pick for science and ancient-civilization fans.",
    info: [
      "Admission: ~$27 adults / $24 children (5-18)",
      "Free for Illinois residents most Wednesdays",
      "Hours: Daily 9am-5pm (last entry 4pm)",
      "Budget 3-4 hours; prebook tickets"
    ]
  },
  "garfield-park": {
    name: "Garfield Park Conservatory",
    url: "https://garfieldconservatory.org/visit/",
    description: "One of the largest conservatories in the US, with lush indoor garden rooms (palm house, fern room, desert house) plus outdoor gardens. A relaxing, photogenic, less-crowded escape from typical tourist spots.",
    info: [
      "Free for Chicago residents (code CHICAGO at checkout)",
      "Hours: Daily 9am-5pm, Wednesdays until 8pm",
      "Ticketed entry - advance reservation recommended",
      "Budget 1-2 hours; free onsite parking"
    ]
  },
  "art-institute": {
    name: "Art Institute of Chicago",
    url: "https://www.artic.edu/visit",
    description: "One of the world's premier art museums, home to iconic works like \"American Gothic\" and Seurat's \"A Sunday on La Grande Jatte,\" plus Impressionist, modern, and contemporary collections.",
    info: [
      "Admission: $32 adults / $26 seniors, students, teens 14-17",
      "Hours: Mon-Wed & Fri 10:30am-5pm; Thu 10:30am-8pm",
      "Free Summer Thursdays 5-8pm for IL residents (Jun 11 - Sep 17, 2026)",
      "Budget 2-3 hours; book timed tickets in advance"
    ]
  },
  "navy-pier": {
    name: "Navy Pier",
    url: "https://navypier.org/",
    description: "A 50-acre lakefront entertainment destination with restaurants, shops, a Ferris wheel, boat tours, and skyline views. A lively spot for an evening stroll, dinner, or fireworks.",
    info: [
      "Free to enter; rides/attractions priced individually",
      "Summer hours: Sun-Thu 10am-8pm, Fri-Sat 10am-10pm",
      "Free fireworks Wed 9pm & Sat 10pm (Memorial Day-Labor Day)",
      "Budget 1-3 hours depending on activities"
    ]
  },

  // ----- Kasama -----
  "kasama": {
    name: "Kasama",
    url: "https://www.kasamachicago.com/",
    description: "A Filipino bakery and restaurant in East Ukrainian Village - the world's first Michelin-starred Filipino restaurant. By day it's a casual counter-service cafe/bakery; by night (with reservations) it's an elegant tasting-menu restaurant.",
    menu: {
      title: "Bakery / Morning Menu (prices approximate, rotates daily)",
      sections: [
        {
          heading: "Breakfast Sandwiches",
          items: [
            { item: "Egg & Cheese", price: "$9" },
            { item: "Hashbrown Egg & Cheese", price: "$10" },
            { item: "Longanisa Egg & Cheese", price: "$12" },
            { item: "Combo Sandwich", price: "$18" }
          ]
        },
        {
          heading: "Filipino Breakfast Plates",
          items: [
            { item: "Filipino Breakfast (Longanisa)", price: "$15" },
            { item: "Tocino Plate", price: "$14" },
            { item: "Chicken Adobo Plate", price: "$16" },
            { item: "Mushroom Adobo Plate", price: "$14" },
            { item: "Pork Belly Adobo (weekends)", price: "$19" }
          ]
        },
        {
          heading: "Pastries",
          items: [
            { item: "Black Truffle Croissant", price: "$8" },
            { item: "Ube Huckleberry Basque Cake", price: "$9" },
            { item: "Chocolate Croissant", price: "$5" },
            { item: "Cinnamon Bun", price: "$6" },
            { item: "Matcha Pandan Eclair", price: "$7" },
            { item: "Berry Cheesecake", price: "$9" },
            { item: "Foie Gras Danish (weekends)", price: "$12" }
          ]
        },
        {
          heading: "Coffee & Tea",
          items: [
            { item: "Drip Coffee", price: "$4" },
            { item: "Americano", price: "$4" },
            { item: "Cappuccino", price: "$5" },
            { item: "Latte", price: "$5" },
            { item: "Matcha Latte", price: "$6" },
            { item: "Chai Latte", price: "$5.50" }
          ]
        }
      ]
    },
    strategy: {
      title: "Eat-in vs. Takeout Strategy",
      points: [
        "Bakery/counter service: Wed-Sun, 9am-3pm (kitchen closes ~2pm). No reservations for daytime - first come, first served.",
        "Wait times vary a lot: some report 30+ min on a slow weekday, 2+ hour lines on busy weekends. Seating is limited even with food in hand.",
        "Best strategy - order online ahead: online ordering opens at 9am, same as the doors. This is the local 'secret' to skipping the walk-in line. On busy days even online orders can take 1.5-2 hours to be ready.",
        "If eating in: arrive 30-60 min before 9am open to be near the front of the line. Early arrivers have been seated within ~15 min of opening.",
        "If taking out: place an online order right at 9:00am, then grab coffee elsewhere or combine with another nearby activity while it's prepared.",
        "Recommendation for our trip: arrive by 8:30-8:45am and line up in person to eat in. As a backup, place an online order at 9am in parallel and grab pastries/coffee to go if the line is too long."
      ]
    }
  },

  // ----- List A: Deep Dish -----
  "art-of-pizza": {
    name: "The Art of Pizza",
    url: "https://www.artofpizzachicago.com/",
    description: "A Lakeview institution (3033 N Ashland Ave) voted #1 deep dish pizza in Chicago by the Tribune and Thrillist. Casual counter service with the rare option of deep dish by the slice - great for groups with mixed appetites.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Pizza",
          items: [
            { item: "Deep dish cheese slice", price: "~$3.95-4.49" },
            { item: "Stuffed crust slice", price: "~$4.99" },
            { item: "Thin crust slice", price: "~$3.99" },
            { item: "Whole deep dish (cheese, various sizes)", price: "~$15-25" },
            { item: "Art's Special deep dish", price: "~$20-25" }
          ]
        },
        {
          heading: "Other",
          items: [
            { item: "Baked ziti / lasagna", price: "market" },
            { item: "Foot-long Italian subs", price: "market" },
            { item: "Side salads & garlic bread", price: "market" }
          ]
        }
      ]
    }
  },
  "lou-malnatis": {
    name: "Lou Malnati's (Lincoln Park)",
    url: "https://www.loumalnatis.com/",
    description: "Chicago's most famous deep dish chain, founded by the Malnati family in 1971. This Lincoln Park location (958 W Wrightwood Ave) is a classic, family-friendly neighborhood pizzeria with butter-crust deep dish.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Pizza",
          items: [
            { item: "Deep Dish Cheese", price: "$14.39" },
            { item: "Deep Dish Pepperoni", price: "$16.69" },
            { item: "Deep Dish Sausage", price: "$16.69" },
            { item: "Thin Crust Cheese", price: "$14.89" }
          ]
        },
        {
          heading: "Sides & Salads",
          items: [
            { item: "Caesar Salad", price: "$13.69" },
            { item: "Malnati Salad", price: "$17.89" },
            { item: "Mozzarella Bites", price: "$12.39" },
            { item: "Chocolate Chip Carol's Cookies (4-pack)", price: "$7.39" }
          ]
        }
      ]
    }
  },

  // ----- List B: South Loop Lunch -----
  "flo-santos": {
    name: "Flo & Santos",
    url: "https://floandsantos.com/",
    description: "A 130-seat South Loop pub serving tavern-style thin-crust pizza alongside Polish comfort classics - a fun mashup reflecting the neighborhood's Italian and Polish roots. Casual and great for groups.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Pizza",
          items: [
            { item: "12\" tavern-style pizza", price: "$18 + $2.50/topping" },
            { item: "16\" family pizza", price: "$23.50 + $3/topping" },
            { item: "Specialty toppings (kielbasa & sauerkraut, Italian beef & giardiniera)", price: "" }
          ]
        },
        {
          heading: "Polish & More",
          items: [
            { item: "Pierogi (potato-cheese, meat, or sauerkraut-mushroom)", price: "$13" },
            { item: "Polish sampler platter", price: "$19.50" },
            { item: "Mozzarella dipping sticks", price: "$10.50" },
            { item: "Polish Reuben sandwich", price: "under $10" },
            { item: "Steak burger", price: "under $10" }
          ]
        }
      ]
    }
  },
  "ao-hawaiian": {
    name: "AO Hawaiian Hideout",
    url: "https://www.aohawaiianhideout.com/",
    description: "A tropical-themed South Loop restaurant and lounge blending Hawaiian, Japanese, Chinese, and Thai influences with a fun, escapist tiki vibe. Generous portions; lunch averages $20-30/person.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Starters & Bowls",
          items: [
            { item: "Island Nachos (spicy tuna)", price: "$17.88" },
            { item: "Vegan Panang Poutine", price: "$16.88" },
            { item: "Hawaiian poke bowls (various proteins, veg options)", price: "" }
          ]
        },
        {
          heading: "Plates",
          items: [
            { item: "Loco Moco", price: "" },
            { item: "Huli Huli Chicken plate", price: "" },
            { item: "Kalbi (Korean BBQ short ribs) plate", price: "" },
            { item: "Kalua Pig plate lunch", price: "" },
            { item: "Seafood noodle soup / Nasi or Mie Goreng", price: "" }
          ]
        }
      ]
    }
  },
  "spoke-bird": {
    name: "The Spoke & Bird",
    url: "https://www.spokeandbird.com/",
    description: "A farm-to-table South Loop cafe and beer garden with a seasonal, scratch-made breakfast/brunch and lunch menu plus a small retail shop. Relaxed, plant-filled, all-day-cafe atmosphere.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Mains",
          items: [
            { item: "Egg Sandwich", price: "$15.49" },
            { item: "Seasonal Grits Bowl", price: "$17.95" },
            { item: "Smash Burger", price: "$23.39" },
            { item: "Mushroom & Swiss Omelette", price: "$18.19" },
            { item: "Tomato Soup & Grilled Cheese", price: "$19.39" },
            { item: "Biscuits & Gravy", price: "$19.89" }
          ]
        },
        {
          heading: "Drinks",
          items: [
            { item: "Specialty lattes (pumpkin spice, rosemary brown sugar, honey cinnamon)", price: "$7.55" }
          ]
        }
      ]
    }
  },
  "mustard-seed": {
    name: "Mustard Seed Kitchen",
    url: "https://mustardseedkitchenchicago.com/",
    description: "A South Loop takeout/delivery spot (49 E Cermak Rd) from acclaimed chef Erick Williams (also behind Virtue), serving elevated Southern American comfort food with Cajun touches.",
    note: "Some listings (Yelp) show this as temporarily closed - worth a quick check before our visit, or have a backup ready.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Mains",
          items: [
            { item: "Honey Butter Fried Chicken", price: "$20.99" },
            { item: "Honey Mustard Salmon", price: "$22.99" },
            { item: "Cajun Fettuccine", price: "$19.99" },
            { item: "Chicken Gumbo", price: "$11.99" },
            { item: "Catfish Sliders", price: "$9.99" },
            { item: "Grilled Chicken Breast", price: "$18.99" }
          ]
        },
        {
          heading: "Sides",
          items: [
            { item: "Cajun rice dishes", price: "$11.99-$19.99" },
            { item: "Mac and cheese (with shrimp or fried chicken)", price: "$17-$18" }
          ]
        }
      ]
    }
  },
  "cafecito": {
    name: "Cafecito (Loop)",
    url: "http://chi.iheartcafecito.com/",
    description: "A no-frills, counter-service Cuban cafe near the Loop (26 E Congress Pkwy), famous for its award-winning Cuban sandwich with mojo-marinated roasted pork. Fast lunch rush 11:45am-1:30pm; quick and affordable.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Sandwiches & Drinks",
          items: [
            { item: "Cuban sandwich (with lechon asado)", price: "~$18" },
            { item: "Cafecito (Cuban coffee)", price: "$4.59" },
            { item: "Other specialty coffee drinks", price: "$3.35-$6.89" },
            { item: "Other pressed sandwiches", price: "$3.45-$21.85" }
          ]
        },
        {
          heading: "More",
          items: [
            { item: "Cuban soups", price: "" },
            { item: "Marinated meat platters with grilled plantains", price: "" },
            { item: "Cuban side salads", price: "" }
          ]
        }
      ]
    }
  },

  // ----- List C: Brunch near Isabella -----
  "cebu": {
    name: "Cebu",
    url: "https://www.cebuchicago.com",
    description: "A family-run modern Filipino restaurant (3120 N Lincoln Ave, Lakeview) best known for its lively weekend brunch, blending Filipino flavors (ube, calamansi, adobo, lechon) with playful brunch staples.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Brunch",
          items: [
            { item: "Lumpia (pork egg rolls, Ada Boom sauce)", price: "$12" },
            { item: "Ube Pancakes (mango compote)", price: "$14" },
            { item: "Mango Banana French Toast (tres leches, ube, yema sauce)", price: "$14" },
            { item: "Cebu Egg Sandwich", price: "$11" },
            { item: "Ube Waffles and Chicken", price: "$16" }
          ]
        },
        {
          heading: "Bigger Plates",
          items: [
            { item: "Short Ribs Tapsilog", price: "$29" },
            { item: "Chicken Adobo Chilaquiles", price: "$20" },
            { item: "Cebu Lechon (slow-roasted Duroc pork belly)", price: "$25" }
          ]
        }
      ]
    }
  },
  "cafe-yaya": {
    name: "Cafe Yaya",
    url: "https://www.cafeyaya.com",
    description: "An all-day neighborhood cafe in Lincoln Park (2431 N Lincoln Ave) from James Beard Award-winning chef Zach Engel, serving Middle Eastern/Mediterranean-inspired breakfast and brunch by day, wine-focused dinner by night.",
    note: "Exact prices weren't available online - confirm current menu/prices at cafeyaya.com before visiting.",
    menu: {
      title: "Menu style (confirm prices on site)",
      sections: [
        {
          heading: "Breakfast & Brunch",
          items: [
            { item: "Lamb Merguez Breakfast Sandwich (challah, egg, harissa, tahini)", price: "" },
            { item: "Shakshuka (weekend brunch, with malawach flatbread)", price: "" },
            { item: "Tahini Banana Bread", price: "" },
            { item: "Biscuit with butter & seasonal jam", price: "" },
            { item: "Turkish-ish Breakfast platter", price: "" }
          ]
        },
        {
          heading: "More",
          items: [
            { item: "Chicken Shawarma Wrap", price: "" },
            { item: "Baklava", price: "" },
            { item: "House-made pastries & specialty coffee", price: "" }
          ]
        }
      ]
    }
  },

  // ----- List D: Dinner -----
  "coda-di-volpe": {
    name: "Coda di Volpe",
    url: "https://www.cdvolpe.com/",
    description: "Located at 3335 N Southport Ave near Lincoln Park Zoo, this Gage Hospitality spot specializes in seasonally-driven Southern Italian cuisine - VPN-certified Neapolitan wood-fired pizza, handmade pasta, crudo, and house-cured meats.",
    note: "Prices are approximate/estimated - confirm at cdvolpe.com/dinner closer to the visit.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Mains",
          items: [
            { item: "Neapolitan wood-fired pizzas (e.g. Margherita)", price: "~$18-22" },
            { item: "Handmade pasta dishes (seasonal)", price: "~$22-28" },
            { item: "Crudo selections", price: "~$16-19" }
          ]
        },
        {
          heading: "Starters & More",
          items: [
            { item: "House-cured salumi/charcuterie boards", price: "~$18-24" },
            { item: "Antipasti/appetizers", price: "~$9.50-16.50" },
            { item: "Italian wine & aperitivo cocktails", price: "" },
            { item: "Seasonal desserts", price: "" }
          ]
        }
      ]
    }
  },
  "mfk": {
    name: "mfk. Restaurant",
    url: "https://mfkrestaurant.com/",
    description: "An intimate, below-street-level Spanish tapas spot (432 W Diversey Pkwy) seating only ~28 guests. Iberian-inspired (Catalan/Basque coastal) small plates with great seafood and a celebrated wine list - 11-time Michelin Bib Gourmand honoree.",
    note: "Prices are approximate - confirm at mfkrestaurant.com.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Small Plates (~$8-14)",
          items: [
            { item: "Warm boquerones (anchovies)", price: "" },
            { item: "Croquetas with Montamore cheese", price: "" },
            { item: "Crostini with butter, lemon, and anchovy", price: "" }
          ]
        },
        {
          heading: "Larger Plates (~$20-30)",
          items: [
            { item: "Seared scallops with persimmon gazpacho", price: "" },
            { item: "Roasted parsnips with mole amarillo", price: "" },
            { item: "Basque cake (dessert)", price: "" }
          ]
        }
      ]
    }
  },
  "crisp": {
    name: "Crisp",
    url: "https://www.crispchicago.com",
    description: "A Korean fried chicken spot in Lakeview East known for jumbo, double-fried wings tossed in addictive sauces and a cult-favorite fried chicken sandwich. Casual, counter-service, popular with Cubs fans near Wrigley Field.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Wings & Strips",
          items: [
            { item: "5 Whole Jumbo Wings", price: "~$19.49" },
            { item: "10 Whole Jumbo Wings", price: "~$32.49" },
            { item: "6 Chicken Strips", price: "~$22.09" },
            { item: "9 Chicken Strips", price: "~$28.59" },
            { item: "Wing flavors: Garlic Soy, Seoul Sassy, Crisp BBQ, Buffalo (mild/spicy/suicide)", price: "" }
          ]
        },
        {
          heading: "Other",
          items: [
            { item: "Superfly Fries", price: "~$6.49" },
            { item: "Crisp Chicken Sandwich (signature)", price: "" },
            { item: "Korean Burrito", price: "" },
            { item: "Buddha Bowl", price: "" }
          ]
        }
      ]
    }
  },
  "redhot-ranch": {
    name: "Redhot Ranch",
    url: "https://www.redhotranchchicago.com",
    description: "A no-frills, cash-only Chicago hot dog and burger stand serving classic char-dogs, Polish sausages, and crispy fries at multiple neighborhood locations (e.g. 3057 N Ashland Ave). Beloved old-school dive, famous for deep-fried shrimp.",
    menu: {
      title: "Menu highlights",
      sections: [
        {
          heading: "Classics",
          items: [
            { item: "Hotdog & Fries", price: "$5.20" },
            { item: "Double Dog & Fries", price: "$6.10" },
            { item: "RHR Cheeseburger & Fries", price: "$6.55" },
            { item: "RHR Double Cheeseburger & Fries", price: "$7.68" },
            { item: "Polish & Fries", price: "$5.87" }
          ]
        },
        {
          heading: "More",
          items: [
            { item: "Alaskan Cod Fish Sandwich & Fries", price: "$7.68" },
            { item: "Fried Shrimp (half lb)", price: "$11.52" },
            { item: "Fried Shrimp (1 lb)", price: "$21.22" },
            { item: "Cheddar Fries", price: "$4.29" }
          ]
        }
      ]
    }
  }
};

// Groupings used by the "Browse All Options" view
const OPTION_GROUPS = [
  { title: "Sights", placeIds: ["field-museum", "garfield-park", "art-institute", "navy-pier"] },
  { title: "Kasama (Thu Morning)", placeIds: ["kasama"] },
  { title: "List A: Deep Dish Pizza", placeIds: ["art-of-pizza", "lou-malnatis"] },
  { title: "List B: South Loop Lunch", placeIds: ["flo-santos", "ao-hawaiian", "spoke-bird", "mustard-seed", "cafecito"] },
  { title: "List C: Brunch Near Isabella", placeIds: ["cebu", "cafe-yaya"] },
  { title: "List D: Dinner", placeIds: ["coda-di-volpe", "mfk", "crisp", "redhot-ranch"] }
];

// The itinerary: one entry per day, each with ordered time slots.
// A slot is either:
//   { time, type: "fixed", placeId, note }
//   { time, type: "fixed-note", text }   -- plain text item, no place card
//   { time, type: "choice", label, optionIds, note }
const ITINERARY = [
  {
    id: "wed",
    date: "6/24/2026",
    day: "Wednesday",
    slots: [
      {
        time: "Evening",
        type: "choice",
        label: "Isabella & Yuri Dinner",
        optionIds: ["coda-di-volpe", "mfk", "crisp", "redhot-ranch"]
      }
    ]
  },
  {
    id: "thu",
    date: "6/25/2026",
    day: "Thursday",
    slots: [
      {
        time: "Morning",
        type: "fixed",
        placeId: "kasama",
        note: "Opens 9am - see eat-in vs. takeout strategy below."
      },
      {
        time: "Early Afternoon",
        type: "fixed",
        placeId: "field-museum",
        note: "Walk around the museum campus area afterward."
      },
      {
        time: "Early Afternoon",
        type: "choice",
        label: "Light Lunch",
        optionIds: ["flo-santos", "ao-hawaiian", "spoke-bird", "mustard-seed", "cafecito"]
      },
      {
        time: "Late Afternoon",
        type: "fixed",
        placeId: "art-institute"
      },
      {
        time: "Late Afternoon",
        type: "fixed",
        placeId: "navy-pier",
        note: "Optional, if time/energy allows."
      },
      {
        time: "Evening",
        type: "choice",
        label: "Deep Dish Pizza",
        optionIds: ["art-of-pizza", "lou-malnatis"]
      }
    ]
  },
  {
    id: "fri",
    date: "6/26/2026",
    day: "Friday",
    slots: [
      {
        time: "Morning",
        type: "choice",
        label: "Brunch (near Isabella)",
        optionIds: ["cebu", "cafe-yaya"]
      },
      {
        time: "Early Afternoon",
        type: "fixed",
        placeId: "garfield-park"
      },
      {
        time: "Early Afternoon",
        type: "choice",
        label: "Light Lunch (hot dogs?)",
        optionIds: ["redhot-ranch"]
      },
      {
        time: "Late Afternoon",
        type: "fixed-note",
        text: "3:15pm - Call Lyft to head to the airport."
      }
    ]
  }
];
