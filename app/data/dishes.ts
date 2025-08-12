export type Dish = {
  name: string
  description: string
  longDescription: string
  image: string
  category: string
  price: string
  ingredients: string[]
  pairings: string[]
}

export type Dishes = {
  [key: string]: Dish
}

export const dishes: Dishes = {
  'classic-black-milk-tea': {
    name: 'Classic Black Milk Tea',
    description: 'Rich black tea perfectly blended with creamy milk and sweetened to perfection',
    longDescription: `Our signature Classic Black Milk Tea is the perfect introduction to the world of bubble tea. Made with premium Ceylon black tea leaves, this drink offers a robust tea flavor that's perfectly balanced with creamy milk and just the right amount of sweetness.

Each cup is carefully brewed to extract the full-bodied flavor of the tea, then blended with fresh milk to create a smooth, satisfying beverage. You can customize your sweetness level and add tapioca pearls for that authentic bubble tea experience.

This timeless classic is perfect for both bubble tea newcomers and enthusiasts alike. Served hot or iced, it's a comforting drink that never goes out of style.`,
    image: '/classicblack.jpg',
    category: 'Milk Tea',
    price: '$5.99',
    ingredients: [
      'Premium Ceylon black tea',
      'Fresh milk',
      'Cane sugar',
      'Optional tapioca pearls'
    ],
    pairings: [
      'Tapioca pearls',
      'Pudding',
      'Aloe vera'
    ]
  },
  'matcha-fresh-milk': {
    name: 'Matcha with Fresh Milk',
    description: 'Premium Japanese matcha powder blended with fresh milk for a smooth, earthy flavor',
    longDescription: `Our Matcha with Fresh Milk showcases the finest Japanese matcha powder, carefully sourced and stone-ground to preserve its vibrant color and complex flavor profile. This drink offers the perfect balance of earthy, slightly bitter matcha with the creamy sweetness of fresh milk.

The matcha is whisked to perfection, creating a smooth, frothy texture that's both refreshing and satisfying. The natural antioxidants in matcha provide a gentle energy boost without the jitters, making this an ideal choice for any time of day.

Each sip delivers the authentic taste of traditional Japanese tea ceremony, modernized for today's bubble tea lovers. The beautiful green color and rich umami flavor make this drink as visually appealing as it is delicious.`,
    image: '/matchafresh.png',
    category: 'Specialty Tea',
    price: '$6.99',
    ingredients: [
      'Premium Japanese matcha powder',
      'Fresh milk',
      'Cane sugar',
      'Ice'
    ],
    pairings: [
      'Red bean',
      'Mochi',
      'Grass jelly'
    ]
  },
  'lime-mojito': {
    name: 'Lime Mojito',
    description: 'Refreshing lime drink with fresh mint leaves and a splash of sparkling water',
    longDescription: `Our Lime Mojito is a refreshing non-alcoholic twist on the classic cocktail, perfect for those seeking a zesty and invigorating drink. Made with fresh lime juice, muddled mint leaves, and a splash of sparkling water, this beverage is the ultimate thirst quencher.

The drink starts with freshly squeezed lime juice that provides a bright, citrusy base. Fresh mint leaves are gently muddled to release their aromatic oils, adding a cooling sensation and herbaceous notes. A touch of sweetness balances the tartness, while sparkling water adds effervescence.

Served over ice with a garnish of fresh mint and lime wedges, this drink is as beautiful as it is refreshing. It's the perfect choice for hot days or when you need a revitalizing pick-me-up.`,
    image: '/lime.jpg',
    category: 'Fresh Drinks',
    price: '$5.49',
    ingredients: [
      'Fresh lime juice',
      'Fresh mint leaves',
      'Sparkling water',
      'Cane sugar',
      'Ice'
    ],
    pairings: [
      'Lychee jelly',
      'Popping boba',
      'Aloe vera'
    ]
  },
  'thai-tea-ice-blend': {
    name: 'Thai Tea Ice Blend with Boba',
    description: 'Creamy Thai tea blended with ice and topped with chewy tapioca pearls',
    longDescription: `Our Thai Tea Ice Blend brings the authentic flavors of Thailand to your cup. This rich, creamy beverage is made with traditional Thai tea leaves, known for their distinctive orange color and unique blend of spices including star anise, cardamom, and vanilla.

The tea is brewed strong and blended with condensed milk and evaporated milk to create that signature creamy texture and sweet flavor that Thai tea is famous for. Blended with ice to create a smooth, frappé-like consistency, it's the perfect cooling drink.

Topped with our signature chewy tapioca pearls, each sip offers a delightful contrast of smooth, creamy tea and satisfying boba texture. The beautiful orange color and rich, spiced flavor make this drink a true standout.`,
    image: '/thai.png',
    category: 'Ice Blends',
    price: '$6.49',
    ingredients: [
      'Thai tea leaves',
      'Condensed milk',
      'Evaporated milk',
      'Ice',
      'Tapioca pearls'
    ],
    pairings: [
      'Coconut jelly',
      'Pudding',
      'Extra boba'
    ]
  },
  'wintermelon-lemonade': {
    name: 'Wintermelon Lemonade',
    description: 'Light and refreshing wintermelon tea combined with zesty lemon for the perfect balance',
    longDescription: `Our Wintermelon Lemonade combines the subtle, refreshing taste of wintermelon tea with the bright, zesty flavor of fresh lemon juice. Wintermelon, also known as white gourd, creates a light, naturally sweet tea that's beloved in Asian cuisine for its cooling properties.

The wintermelon is slow-cooked to extract its delicate flavor, creating a tea that's naturally refreshing and slightly sweet. Combined with freshly squeezed lemon juice, this drink offers the perfect balance of subtle sweetness and citrusy tartness.

This drink is particularly popular during warm weather as it's believed to have cooling properties in traditional Chinese medicine. Light, refreshing, and not overly sweet, it's perfect for those who prefer more subtle flavors in their beverages.`,
    image: '/winter.png',
    category: 'Fresh Drinks',
    price: '$5.79',
    ingredients: [
      'Wintermelon tea',
      'Fresh lemon juice',
      'Cane sugar',
      'Ice',
      'Water'
    ],
    pairings: [
      'Aloe vera',
      'Lychee jelly',
      'Basil seeds'
    ]
  },
  'strawberry-ice-blend': {
    name: 'Strawberry Ice Blended with Lychee Jelly and Ice Cream',
    description: 'Creamy strawberry smoothie blended with ice, topped with lychee jelly and vanilla ice cream',
    longDescription: `Our Strawberry Ice Blended with Lychee Jelly and Ice Cream is the ultimate indulgent treat that combines the best of smoothie and dessert in one delicious drink. Made with real strawberries, this beverage captures the sweet, fruity essence of summer in every sip.

Fresh strawberries are blended with milk and ice to create a smooth, creamy base that's both refreshing and satisfying. The natural sweetness of the strawberries is enhanced with just a touch of sugar, creating the perfect balance of flavors.

Topped with chewy lychee jelly that adds a tropical twist and a scoop of creamy vanilla ice cream, this drink is a feast for both the eyes and taste buds. The combination of textures - smooth smoothie, chewy jelly, and creamy ice cream - makes every sip an adventure.`,
    image: '/strawberry.png',
    category: 'Ice Blends',
    price: '$7.99',
    ingredients: [
      'Fresh strawberries',
      'Milk',
      'Ice',
      'Vanilla ice cream',
      'Lychee jelly',
      'Cane sugar'
    ],
    pairings: [
      'Whipped cream',
      'Fresh strawberry slices',
      'Extra ice cream'
    ]
  }
}