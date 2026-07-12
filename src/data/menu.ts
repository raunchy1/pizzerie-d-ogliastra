export type MenuCategory =
  | "pizza"
  | "speciali"
  | "antipasti"
  | "dessert"
  | "bevande";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  featured?: boolean;
  tags?: string[];
}

export const menuCategories: { id: MenuCategory; label: string; description: string }[] = [
  { id: "pizza", label: "Pizze Classiche", description: "Le ricette che non passano mai di moda" },
  { id: "speciali", label: "Pizze Speciali", description: "Creazioni della casa e sapori dell'Ogliastra" },
  { id: "antipasti", label: "Antipasti", description: "Per iniziare con gusto" },
  { id: "dessert", label: "Dolci", description: "Il finale perfetto" },
  { id: "bevande", label: "Bevande", description: "Vini, birre e analcolici" },
];

export const menuItems: MenuItem[] = [
  {
    id: "margherita",
    name: "Margherita",
    description: "Pomodoro San Marzano, fior di latte, basilico fresco, olio EVO",
    price: 7,
    category: "pizza",
    featured: true,
    tags: ["classica", "vegetariana"],
  },
  {
    id: "marinara",
    name: "Marinara",
    description: "Pomodoro, aglio, origano, olio extravergine d'oliva",
    price: 6,
    category: "pizza",
    tags: ["classica", "vegana"],
  },
  {
    id: "diavola",
    name: "Diavola",
    description: "Pomodoro, fior di latte, salame piccante, peperoncino",
    price: 9,
    category: "pizza",
    featured: true,
    tags: ["piccante"],
  },
  {
    id: "quattro-formaggi",
    name: "Quattro Formaggi",
    description: "Fior di latte, gorgonzola, parmigiano, pecorino sardo",
    price: 10,
    category: "pizza",
    tags: ["formaggi"],
  },
  {
    id: "capricciosa",
    name: "Capricciosa",
    description: "Pomodoro, fior di latte, prosciutto cotto, funghi, carciofi, olive",
    price: 10,
    category: "pizza",
    tags: ["classica"],
  },
  {
    id: "quattro-stagioni",
    name: "Quattro Stagioni",
    description: "Pomodoro, fior di latte, prosciutto, funghi, carciofi, olive — quattro gusti in una",
    price: 11,
    category: "pizza",
    featured: true,
    tags: ["classica"],
  },
  {
    id: "quattro-mori",
    name: "Quattro Mori",
    description: "La pizza da condividere: quattro gusti diversi sullo stesso disco, perfetta per assaggiare tutto",
    price: 12,
    category: "speciali",
    featured: true,
    tags: ["signature", "da condividere"],
  },
  {
    id: "ogliastra",
    name: "Ogliastra",
    description: "Pomodoro, fior di latte, salsiccia sarda, pecorino stagionato, rucola",
    price: 12,
    category: "speciali",
    featured: true,
    tags: ["sarda", "signature"],
  },
  {
    id: "tertenia",
    name: "Tertenia",
    description: "Pomodoro, bufala, prosciutto crudo di Sardegna, pomodorini confit, basilico",
    price: 13,
    category: "speciali",
    tags: ["premium"],
  },
  {
    id: "mare-monti",
    name: "Mare e Monti",
    description: "Pomodoro, fior di latte, gamberi, funghi porcini, prezzemolo",
    price: 14,
    category: "speciali",
    tags: ["gourmet"],
  },
  {
    id: "vegetariana",
    name: "Vegetariana",
    description: "Pomodoro, verdure grigliate di stagione, fior di latte, origano",
    price: 9,
    category: "pizza",
    tags: ["vegetariana"],
  },
  {
    id: "prosciutto-funghi",
    name: "Prosciutto e Funghi",
    description: "Pomodoro, fior di latte, prosciutto cotto, funghi champignon",
    price: 9,
    category: "pizza",
    tags: ["classica"],
  },
  {
    id: "antipasto-misto",
    name: "Antipasto Misto",
    description: "Selezione di salumi e formaggi sardi con pane carasau",
    price: 12,
    category: "antipasti",
    tags: ["condivisione"],
  },
  {
    id: "bruschette",
    name: "Bruschette al Pomodoro",
    description: "Pane tostato, pomodorini freschi, basilico, aglio, olio EVO",
    price: 6,
    category: "antipasti",
    tags: ["vegetariana"],
  },
  {
    id: "carpaccio",
    name: "Carpaccio di Manzo",
    description: "Fettine sottili, rucola, scaglie di grana, limone, olio EVO",
    price: 10,
    category: "antipasti",
  },
  {
    id: "tiramisu",
    name: "Tiramisù",
    description: "Classico della tradizione italiana, preparato ogni giorno",
    price: 6,
    category: "dessert",
    featured: true,
    tags: ["classico"],
  },
  {
    id: "torta-cioccolato",
    name: "Torta al Cioccolato",
    description: "Fondente intenso con cuore morbido, servita tiepida",
    price: 6,
    category: "dessert",
    featured: true,
    tags: ["cioccolato"],
  },
  {
    id: "seadas",
    name: "Seadas",
    description: "Dolce sardo fritto con formaggio fresco e miele di corbezzolo",
    price: 7,
    category: "dessert",
    tags: ["sardo"],
  },
  {
    id: "panna-cotta",
    name: "Panna Cotta",
    description: "Con coulis di frutti di bosco della stagione",
    price: 5,
    category: "dessert",
    tags: ["classico"],
  },
  {
    id: "acqua",
    name: "Acqua Naturale / Frizzante",
    description: "0,5 L",
    price: 2,
    category: "bevande",
  },
  {
    id: "birra-artigianale",
    name: "Birra Artigianale Sarda",
    description: "Bionda o rossa, 33 cl",
    price: 5,
    category: "bevande",
    tags: ["sarda"],
  },
  {
    id: "vino-cannonau",
    name: "Cannonau di Sardegna",
    description: "Calice o bottiglia — il rosso dell'Ogliastra",
    price: 4,
    category: "bevande",
    tags: ["sardo", "vino"],
  },
  {
    id: "vino-vermentino",
    name: "Vermentino di Sardegna",
    description: "Calice — fresco e minerale, perfetto con la pizza",
    price: 4,
    category: "bevande",
    tags: ["sardo", "vino"],
  },
  {
    id: "coca-cola",
    name: "Bibite",
    description: "Coca-Cola, Fanta, Sprite — 33 cl",
    price: 3,
    category: "bevande",
  },
  {
    id: "limoncello",
    name: "Limoncello",
    description: "Digestivo artigianale, servito ghiacciato",
    price: 4,
    category: "bevande",
    tags: ["digestivo"],
  },
];

export const featuredPizzas = menuItems.filter(
  (item) => item.featured && (item.category === "pizza" || item.category === "speciali")
);