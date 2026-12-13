import type { FabricColor, FabricColorId, FabricTexture, FabricTextureId } from "@/types/catalog";

export const FABRIC_TEXTURES: FabricTexture[] = [
  {
    id: "velour",
    name: {
      ru: "Велюр Soft Touch",
      ro: "Velur Soft Touch",
    },
    shortName: {
      ru: "Велюр",
      ro: "Velur",
    },
    specBadge: "65 000+ Martindale",
    description: {
      ru: "Мягкая матовая поверхность с коротким ворсом, устойчивая к истиранию и простая в ежедневной чистке.",
      ro: "Suprafață catifelată și mată cu fir scurt, rezistentă la uzură și ușor de curățat zilnic.",
    },
    careNote: {
      ru: "Простая влажная чистка",
      ro: "Curățare ușoară umedă",
    },
    image: "/media/renders/orion/02.jpg",
  },
  {
    id: "boucle",
    name: {
      ru: "Букле",
      ro: "Bucle",
    },
    shortName: {
      ru: "Букле",
      ro: "Bucle",
    },
    specBadge: "55 000+ Martindale",
    description: {
      ru: "Объёмное узелковое плетение, которое хорошо смотрится на мягких скруглённых диванах и кроватях.",
      ro: "Țesătură texturată cu noduri fine, potrivită pentru canapele și paturi cu forme moi.",
    },
    careNote: {
      ru: "Плотное объёмное плетение",
      ro: "Țesătură densă voluminoasă",
    },
    image: "/media/renders/luna/02.jpg",
  },
  {
    id: "rogozhka",
    name: {
      ru: "Рогожка",
      ro: "Rogojină",
    },
    shortName: {
      ru: "Рогожка",
      ro: "Rogojină",
    },
    specBadge: "70 000+ Martindale",
    description: {
      ru: "Плотная ткань с двойным переплетением нитей: хорошо дышит, не вытягивается и держит форму.",
      ro: "Țesătură densă cu împletire dublă: respiră bine, nu se întinde și își păstrează forma.",
    },
    careNote: {
      ru: "Высокая прочность нити",
      ro: "Rezistență sporită a firului",
    },
    image: "/media/renders/scandi/02.jpg",
  },
  {
    id: "anticlaw",
    name: {
      ru: "Антикоготь и Waterproof",
      ro: "Anti-gheare și Waterproof",
    },
    shortName: {
      ru: "Антикоготь",
      ro: "Anti-gheare",
    },
    specBadge: "100 000+ · +200 MDL/м²",
    description: {
      ru: "Плотное микроволокно без свободных петель от когтей питомцев и усиленные водоотталкивающие ткани Waterproof (+200 MDL/м²).",
      ro: "Microfibră densă fără bucle pentru ghearele animalelor și stofe impermeabile Waterproof (+200 MDL/m²).",
    },
    careNote: {
      ru: "Защита от когтей и влаги",
      ro: "Protecție gheare și lichide",
    },
    image: "/media/renders/vesta/04.jpg",
  },
];

export const FABRIC_COLORS: FabricColor[] = [
  {
    id: "white",
    hex: "#FFFFFF",
    name: { ru: "Чистый белый", ro: "Alb pur" },
    family: { ru: "Светлый базовый", ro: "Alb pur" },
  },
  {
    id: "ivory",
    hex: "#EDE7DB",
    name: { ru: "Молочный айвори", ro: "Ivory lăptos" },
    family: { ru: "Светлый нейтральный", ro: "Neutru deschis" },
  },
  {
    id: "sand",
    hex: "#D4C3AE",
    name: { ru: "Тёплый песок", ro: "Nisip cald" },
    family: { ru: "Бежевая база", ro: "Bază bej" },
  },
  {
    id: "oat",
    hex: "#BFA98E",
    name: { ru: "Светлый лён", ro: "In deschis" },
    family: { ru: "Натуральный беж", ro: "Bej natural" },
  },
  {
    id: "cappuccino",
    hex: "#B49B86",
    name: { ru: "Капучино", ro: "Cappuccino" },
    family: { ru: "Тёплый беж", ro: "Bej cald" },
  },
  {
    id: "caramel",
    hex: "#B28258",
    name: { ru: "Карамельный орех", ro: "Nucă caramel" },
    family: { ru: "Тёплый коричневый", ro: "Maro cald" },
  },
  {
    id: "terracotta",
    hex: "#9A6344",
    name: { ru: "Терракота", ro: "Teracotă" },
    family: { ru: "Тёплый терракот", ro: "Teracotă caldă" },
  },
  {
    id: "coffee",
    hex: "#735C4C",
    name: { ru: "Кофе / Тауп", ro: "Cafea / Taupe" },
    family: { ru: "Глубокий коричневый", ro: "Maro intens" },
  },
  {
    id: "chocolate",
    hex: "#4A372D",
    name: { ru: "Горький шоколад", ro: "Ciocolată neagră" },
    family: { ru: "Тёмный шоколад", ro: "Ciocolată închisă" },
  },
  {
    id: "powder-pink",
    hex: "#D9A7AE",
    name: { ru: "Пудровый розовый", ro: "Roz pudrat" },
    family: { ru: "Нежный пастельный", ro: "Pastel delicat" },
  },
  {
    id: "turquoise",
    hex: "#2E9B99",
    name: { ru: "Бирюзовый", ro: "Turcoaz" },
    family: { ru: "Аквамарин", ro: "Acvamarin" },
  },
  {
    id: "deep-blue",
    hex: "#2F4759",
    name: { ru: "Тёмно-синий петроль", ro: "Albastru petrol" },
    family: { ru: "Глубокий синий", ro: "Albastru intens" },
  },
  {
    id: "sage",
    hex: "#93A189",
    name: { ru: "Шалфейный зелёный", ro: "Verde salvie" },
    family: { ru: "Природный зелёный", ro: "Verde natural" },
  },
  {
    id: "olive",
    hex: "#6C7654",
    name: { ru: "Оливковый мох", ro: "Verde măsliniu" },
    family: { ru: "Природный зелёный", ro: "Verde natural" },
  },
  {
    id: "light-gray",
    hex: "#C7C9CC",
    name: { ru: "Светло-серый", ro: "Gri deschis" },
    family: { ru: "Светлый серый", ro: "Gri deschis" },
  },
  {
    id: "graphite",
    hex: "#3D3F43",
    name: { ru: "Графит / Чёрный", ro: "Grafit / Negru" },
    family: { ru: "Тёмно-серый", ro: "Gri închis" },
  },
];

const LIGHT_COLOR_IDS = new Set<FabricColorId>([
  "white",
  "ivory",
  "sand",
  "oat",
  "powder-pink",
  "light-gray",
]);

export function isLightFabricColor(id: FabricColorId): boolean {
  return LIGHT_COLOR_IDS.has(id);
}

export function getTextureById(id: FabricTextureId): FabricTexture {
  return FABRIC_TEXTURES.find((t) => t.id === id) ?? FABRIC_TEXTURES[0];
}

export function getColorById(id: FabricColorId): FabricColor {
  return FABRIC_COLORS.find((c) => c.id === id) ?? FABRIC_COLORS[2];
}
