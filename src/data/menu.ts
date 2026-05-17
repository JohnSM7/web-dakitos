export type Dish = {
  name: string;
  description: string;
  price: string;
  popular?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  icon: string;
  description: string;
  dishes: Dish[];
};

export const menu: MenuCategory[] = [
  {
    id: 'cachapas',
    name: 'Cachapas',
    icon: '🌽',
    description: 'Tortillas dulces de maíz tierno, esponjosas y recién hechas',
    dishes: [
      {
        name: 'Cachapa de queso de mano',
        description: 'Nuestra clásica cachapa rellena de queso de mano artesanal venezolano',
        price: '13,99 €',
        popular: true,
        vegetarian: true,
      },
      {
        name: 'Cachapa con carne mechada',
        description: 'Carne de ternera desmechada al estilo criollo, queso de mano y mantequilla',
        price: '17,99 €',
        popular: true,
      },
      {
        name: 'Cachapa de pabellón',
        description: 'Cachapa rellena con carne mechada, caraotas negras y queso',
        price: '18,99 €',
        popular: true,
      },
      {
        name: 'Cachapa Reina Pepiada',
        description: 'Con la legendaria mezcla de pollo, aguacate y mayonesa criolla',
        price: '17,99 €',
      },
      {
        name: 'Cachapa con cerdo frito',
        description: 'Chicharrón crujiente sobre cachapa esponjosa con queso de mano',
        price: '17,99 €',
      },
    ],
  },
  {
    id: 'arepas',
    name: 'Arepas',
    icon: '🥟',
    description: 'El alma de Venezuela en cada bocado, hechas a mano',
    dishes: [
      {
        name: 'Arepa Reina Pepiada',
        description: 'Pollo desmechado, aguacate maduro, cebolla y mayonesa. Un clásico nacional',
        price: '12,00 €',
        popular: true,
      },
      {
        name: 'Arepa de pabellón',
        description: 'Carne mechada, caraotas negras, queso rallado y tajadas de plátano',
        price: '12,00 €',
        popular: true,
      },
      {
        name: 'Arepa Pelúa',
        description: 'Carne mechada y queso amarillo rallado en abundancia',
        price: '12,00 €',
      },
      {
        name: 'Arepa Dominó',
        description: 'Caraotas negras refritas y queso blanco rallado',
        price: '11,00 €',
        vegetarian: true,
      },
    ],
  },
  {
    id: 'empanadas',
    name: 'Empanadas',
    icon: '🥐',
    description: 'Doraditas, crujientes y rellenas con sabor a hogar',
    dishes: [
      {
        name: 'Empanada de carne mechada',
        description: 'Tradicional empanada venezolana rellena de ternera desmechada',
        price: '5,80 €',
        popular: true,
      },
      {
        name: 'Empanada de pabellón',
        description: 'Carne mechada, caraotas y queso. El pabellón entero en una empanada',
        price: '5,80 €',
        popular: true,
      },
      {
        name: 'Empanada de carne y queso',
        description: 'La combinación clásica que nunca falla',
        price: '5,80 €',
      },
      {
        name: 'Empanada de queso',
        description: 'Queso de mano fundido en masa crujiente de maíz',
        price: '5,20 €',
        vegetarian: true,
      },
      {
        name: 'Empanada de pollo',
        description: 'Pollo guisado al estilo casero',
        price: '5,80 €',
      },
    ],
  },
  {
    id: 'platos',
    name: 'Platos fuertes',
    icon: '🍛',
    description: 'Recetas tradicionales que conquistan paladares',
    dishes: [
      {
        name: 'Pabellón Criollo',
        description: 'Plato nacional: arroz blanco, caraotas negras, carne mechada y tajadas de plátano frito',
        price: '15,99 €',
        popular: true,
      },
      {
        name: 'Patacón',
        description: 'Tostón gigante de plátano relleno de carne mechada, queso y aguacate',
        price: '17,99 €',
        popular: true,
      },
      {
        name: 'Picada Dakitos Reforzada',
        description: 'Para compartir: tequeños, empanadas, tostones, queso, chicharrón y guasacaca',
        price: '28,00 €',
        popular: true,
      },
      {
        name: 'Sancocho de los domingos',
        description: 'Caldo tradicional con carnes, tubérculos y maíz. Solo los domingos',
        price: '14,50 €',
      },
    ],
  },
  {
    id: 'picar',
    name: 'Para picar',
    icon: '🧀',
    description: 'Perfectos para acompañar tu visita',
    dishes: [
      {
        name: 'Tequeños (3 uds.)',
        description: 'Palitos de masa rellenos de queso blanco, fritos al momento',
        price: '5,99 €',
        popular: true,
        vegetarian: true,
      },
      {
        name: 'Tequeños (6 uds.)',
        description: 'La media docena clásica para compartir o no…',
        price: '10,99 €',
        vegetarian: true,
      },
      {
        name: 'Pastelitos de pollo (2 uds.)',
        description: 'Crujientes pastelitos de pollo desmechado con salsa rosada',
        price: '5,80 €',
      },
      {
        name: 'Tostones con guasacaca',
        description: 'Plátano verde frito, crujiente por fuera y tierno por dentro',
        price: '6,50 €',
        vegetarian: true,
      },
    ],
  },
  {
    id: 'bebidas',
    name: 'Jugos & Bebidas',
    icon: '🥤',
    description: 'Sabores tropicales en cada sorbo',
    dishes: [
      {
        name: 'Zumo de maracuyá (500ml)',
        description: 'Fruta de la pasión recién exprimida',
        price: '5,90 €',
        popular: true,
        vegetarian: true,
      },
      {
        name: 'Zumo de mora (500ml)',
        description: 'Natural, intenso y refrescante',
        price: '5,90 €',
        vegetarian: true,
      },
      {
        name: 'Papelón con limón (500ml)',
        description: 'La bebida más venezolana: caña de azúcar y limón',
        price: '5,90 €',
        vegetarian: true,
      },
      {
        name: 'Chicha venezolana',
        description: 'Bebida cremosa de arroz con canela',
        price: '4,50 €',
        vegetarian: true,
      },
    ],
  },
];
