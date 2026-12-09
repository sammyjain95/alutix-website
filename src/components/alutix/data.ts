export type ProductCategory =
  | "insulation"
  | "packaging"
  | "tape"
  | "accessories";

export interface Product {
  id: string;
  name: string;
  thickness?: string;
  layers?: string;
  bubble?: string;
  rollSize?: string;
  rollM2?: number;
  category: ProductCategory;
  categoryLabel: string;
  description: string;
  image: string;
  tint: string;
}

const p = "/alutix/products";

export const products: Product[] = [
  {
    id: "victor",
    name: "Alutix Victor",
    thickness: "4 mm",
    layers: "Single layer",
    bubble: "4 × 10 mm bubble",
    rollSize: "1.2 × 40 m",
    rollM2: 48,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Fire-retardant small-bubble film laminated with pure aluminium foil on both sides. The versatile all-rounder for metal buildings, poultry, ducts and packaging.",
    image: `${p}/victor.png`,
    tint: "#e8f1f4",
  },
  {
    id: "classic",
    name: "Alutix Classic",
    thickness: "6 mm",
    layers: "Single layer",
    bubble: "6 × 18 mm bubble",
    rollSize: "1.2 × 40 m",
    rollM2: 48,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Single layer of fire-retardant medium-size air-bubble film laminated with pure aluminium foil on both sides — extra cushion, same reflective performance.",
    image: `${p}/classic.png`,
    tint: "#eef3ec",
  },
  {
    id: "noble",
    name: "Alutix Noble",
    thickness: "10 mm",
    layers: "Single layer",
    bubble: "10 × 30 mm bubble",
    rollSize: "1.2 × 40 m",
    rollM2: 48,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Single layer with big-size fire-retardant bubbles between aluminium foil skins, for roofs and sheds that need maximum air cushion in one layer.",
    image: `${p}/noble.png`,
    tint: "#f6ecd9",
  },
  {
    id: "star",
    name: "Alutix Star",
    thickness: "8 mm",
    layers: "Double layer",
    bubble: "4 × 10 mm bubble",
    rollSize: "1.2 × 40 m",
    rollM2: 48,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Two bubble films between reflective foil faces. A step up in thermal resistance for hot metal sheds and transport bodies.",
    image: `${p}/star.jpg`,
    tint: "#e8f1f4",
  },
  {
    id: "master",
    name: "Alutix Master",
    thickness: "12 mm",
    layers: "Double layer",
    bubble: "6 × 18 mm bubble",
    rollSize: "1.2 × 30 m",
    rollM2: 36,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Double-layer construction for demanding roofs and industrial buildings where every degree of temperature differential counts.",
    image: `${p}/master.jpg`,
    tint: "#eef3ec",
  },
  {
    id: "prime",
    name: "Alutix Prime",
    thickness: "20 mm",
    layers: "Double layer",
    bubble: "10 × 30 mm bubble",
    rollSize: "1.2 × 25 m",
    rollM2: 30,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Our thickest double-layer roll — maximum cushion and R-value for cold stores, large-span sheds and extreme climates.",
    image: `${p}/prime.jpg`,
    tint: "#f6ecd9",
  },
  {
    id: "trio",
    name: "Alutix Trio",
    thickness: "12 mm",
    layers: "Triple layer",
    bubble: "4 × 10 mm bubble",
    rollSize: "1.2 × 25 m",
    rollM2: 30,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Three bubble films laminated between pure aluminium foil faces for superior radiant blocking in compact sections.",
    image: `${p}/trio.jpg`,
    tint: "#e8f1f4",
  },
  {
    id: "pro",
    name: "Alutix Pro",
    thickness: "16 mm",
    layers: "Four layer",
    bubble: "4 × 10 mm bubble",
    rollSize: "1.2 × 25 m",
    rollM2: 30,
    category: "insulation",
    categoryLabel: "Air Bubble Insulation",
    description:
      "Four-layer flagship: stacked bubble films with foil skins for the highest reflective performance in the Alutix range.",
    image: `${p}/pro.jpg`,
    tint: "#f9e8c9",
  },
  {
    id: "bubble-rolls",
    name: "Bubble Films Rolls",
    thickness: "Rolls",
    category: "packaging",
    categoryLabel: "Packaging Material",
    description:
      "Protective bubble rolls for cushioning goods in transit — light, clean and simple to wrap around products of any shape.",
    image: `${p}/bubble-rolls.jpg`,
    tint: "#eef3ec",
  },
  {
    id: "bubble-cover",
    name: "Bubble Packaging Cover",
    thickness: "Covers",
    category: "packaging",
    categoryLabel: "Packaging Material",
    description:
      "Ready bubble covers that slip over products for instant protection against knocks, scratches and dust during storage and dispatch.",
    image: `${p}/bubble-cover.jpg`,
    tint: "#e8f1f4",
  },
  {
    id: "packaging-material",
    name: "Insulated Packaging Material",
    thickness: "Sheets",
    category: "packaging",
    categoryLabel: "Packaging Material",
    description:
      "Foil-faced bubble sheets for temperature-sensitive packaging — keeps contents cooler for longer in transit.",
    image: `${p}/packaging-material.jpg`,
    tint: "#f6ecd9",
  },
  {
    id: "foil-tape",
    name: "Aluminium Foil Tape",
    thickness: "Tape",
    category: "tape",
    categoryLabel: "Foil Tape & Accessories",
    description:
      "Self-adhesive aluminium foil tape for sealing joints and seams — the finishing detail that keeps reflective systems airtight.",
    image: `${p}/foil-tape.jpg`,
    tint: "#eef3ec",
  },
  {
    id: "gi-weldmesh",
    name: "GI Weldmesh",
    category: "accessories",
    categoryLabel: "Foil Tape & Accessories",
    description:
      "Galvanised weldmesh used to support and secure insulation over large spans before finishing.",
    image: `${p}/gi-weldmesh.jpg`,
    tint: "#e8f1f4",
  },
  {
    id: "binding-wire",
    name: "GI Binding Wire",
    category: "accessories",
    categoryLabel: "Foil Tape & Accessories",
    description:
      "Binding wire for fastening mesh and insulation during installation in sheds and ducts.",
    image: `${p}/gi-binding-wire.jpg`,
    tint: "#f6ecd9",
  },
  {
    id: "nylon-mesh",
    name: "Nylon Wire Mesh",
    category: "accessories",
    categoryLabel: "Foil Tape & Accessories",
    description:
      "Lightweight nylon mesh for securing insulation in retrofit applications over existing roofs.",
    image: `${p}/nylon-wire-mesh.jpg`,
    tint: "#eef3ec",
  },
  {
    id: "nylon-rope",
    name: "Twisted Nylon Rope",
    category: "accessories",
    categoryLabel: "Foil Tape & Accessories",
    description:
      "Twisted nylon rope for tying down and tensioning insulation blankets in transport and shed installs.",
    image: `${p}/twisted-nylon-rope.jpg`,
    tint: "#e8f1f4",
  },
];

export interface Application {
  id: string;
  title: string;
  short: string;
  description: string;
  recommended: string;
  image: string;
}

const a = "/alutix/applications";

export const applications: Application[] = [
  {
    id: "sheds",
    title: "Metal Buildings & Warehouses",
    short: "New sheds & retrofits",
    description:
      "Stabilise interior temperatures and stop condensation on steel panels. Reflective foil bounces radiant heat away before it soaks through the roof — so cooling works less and bills drop.",
    recommended: "Victor 4 mm · Classic 6 mm · Star 8 mm",
    image: `${a}/shed.jpg`,
  },
  {
    id: "poultry",
    title: "Poultry Sheds & Farms",
    short: "Bird comfort, steady growth",
    description:
      "Insulation minimises heat transfer in both directions — conserving heating energy in winter and keeping summer stress low, so birds stay comfortable and productive year-round.",
    recommended: "Victor 4 mm · Classic 6 mm",
    image: `${a}/poultry.jpg`,
  },
  {
    id: "sports",
    title: "Sports Complexes",
    short: "Stable court temperatures",
    description:
      "A stable playing environment protects performance. By minimising solar gain through the roof, Alutix keeps courts playable through hot weather without overloading cooling.",
    recommended: "Classic 6 mm · Star 8 mm",
    image: `${a}/sports.jpg`,
  },
  {
    id: "banquets",
    title: "Banquets & Showrooms",
    short: "Comfort that guests feel",
    description:
      "Large-span halls heat up fast under a metal roof. A reflective layer cuts radiant load at source, keeping guests and staff comfortable while AC runs efficiently.",
    recommended: "Star 8 mm · Trio 12 mm",
    image: `${a}/banquet.jpg`,
  },
  {
    id: "transport",
    title: "Goods Transport",
    short: "Cooler cargo, longer routes",
    description:
      "Line truck bodies and containers to reflect solar heat and cushion temperature swings — protecting food, pharma and perishables from loading dock to delivery.",
    recommended: "Victor 4 mm · Star 8 mm",
    image: `${a}/goods.jpg`,
  },
  {
    id: "residential",
    title: "Residential Buildings",
    short: "Cooler rooms, quieter AC",
    description:
      "Fitted above ceilings and under roofs, reflective insulation blocks attic heat gain — rooms stay noticeably cooler and air-conditioners cycle less.",
    recommended: "Classic 6 mm · Noble 10 mm",
    image: `${a}/residential.jpg`,
  },
  {
    id: "ducts",
    title: "HVAC Ducts",
    short: "Less loss in transit",
    description:
      "Wrap ducts in foil-faced bubble insulation to reduce heat gain and condensation along the run — chilled air arrives at the vent the way it left the plant.",
    recommended: "Victor 4 mm · Foil Tape to seal",
    image: `${a}/duct.webp`,
  },
  {
    id: "shipping",
    title: "Insulated Packaging",
    short: "Cold chain, protected",
    description:
      "Foil bubble liners for cartons and shipping boxes reflect heat and cushion shocks, extending the safe transit window for temperature-sensitive goods.",
    recommended: "Packaging Material · Bubble Covers",
    image: `${a}/shipping.jpg`,
  },
];

export const segments = [
  "Warehouse / Logistics",
  "PEB Shed",
  "Poultry / Livestock",
  "Banquet / Showroom",
  "Residential",
  "Sports Complex",
  "Packaging",
  "Transport",
  "Duct / HVAC",
  "Dealer / Trader",
  "Other",
] as const;

export const faqs = [
  {
    q: "How does reflective insulation differ from regular insulation?",
    a: "Fibreglass and foam fight conduction and convection, but radiant heat — the kind streaming through a metal roof — passes them by. Alutix foil faces reflect up to 97% of that radiant energy, while the trapped air bubbles slow conducted heat. It is the right tool for sun-exposed roofs and metal buildings.",
  },
  {
    q: "Which Alutix product should I choose?",
    a: "Start with Victor 4 mm for most sheds, poultry houses and duct wraps. Move to Classic 6 mm or Noble 10 mm single layers for larger temperature differentials, and to Star, Trio or Pro multi-layer rolls for extreme heat, cold stores and transport bodies. Share your application in the quote form and we will recommend a fit.",
  },
  {
    q: "Is it difficult to install?",
    a: "No. Rolls are lightweight and flexible — unroll over purlins or ceilings, staple or screw to structure, and seal overlaps with aluminium foil tape. It is maintenance-free once installed and does not absorb moisture.",
  },
  {
    q: "Does it work in winter too?",
    a: "Yes. The foil faces and air cushion also slow heat loss from inside in cold weather, and the material acts as a water barrier that prevents moisture and condensation build-up. Operating temperature range: −50 °C to +110 °C (Victor specification).",
  },
];

export const clients = [
  "Blinkit",
  "CEAT",
  "Gartech",
  "Kitply",
  "Dare Digital partners",
  "India Warehousing Show",
  "Poultry India Expo",
  "Roof India",
  "North East Build Expo",
  "ACREX India",
];
