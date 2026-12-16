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
      ru: "Короткий ворс меняет оттенок на свету. Посмотрите, как он выглядит у окна и в глубине комнаты.",
      ro: "Firul scurt își schimbă nuanța în lumină. Compară mostra lângă fereastră și în interiorul camerei.",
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
      ru: "Двойное переплетение создаёт заметную сетку. Лучше всего рисунок виден на ровных широких панелях.",
      ro: "Firele împletite în perechi desenează o grilă fină. Modelul se vede cel mai bine pe suprafețe mari, netede.",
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
      ru: "Антикоготь — микроволокно без свободных петель. Waterproof выбирается отдельно, доплата зависит от расхода ткани (+200 MDL/м²).",
      ro: "Anti-gheare este o microfibră fără bucle libere. Waterproof este o opțiune separată. Suplimentul depinde de consumul de stofă (+200 MDL/m²).",
    },
    careNote: {
      ru: "Уточните свойства выбранного образца",
      ro: "Verifică proprietățile mostrei alese",
    },
    image: "/media/renders/vesta/04.jpg",
  },
];

export const FABRIC_COLORS: (FabricColor & { group: "neutral" | "warm" | "accent" })[] = [
  {
    id: "white",
    group: "neutral",
    hex: "#FFFFFF",
    name: { ru: "Чистый белый", ro: "Alb pur" },
    family: { ru: "Светлый базовый", ro: "Alb pur" },
  },
  {
    id: "ivory",
    group: "neutral",
    hex: "#EDE7DB",
    name: { ru: "Молочный айвори", ro: "Ivory lăptos" },
    family: { ru: "Светлый нейтральный", ro: "Neutru deschis" },
  },
  {
    id: "sand",
    group: "neutral",
    hex: "#D4C3AE",
    name: { ru: "Тёплый песок", ro: "Nisip cald" },
    family: { ru: "Бежевая база", ro: "Bază bej" },
  },
  {
    id: "oat",
    group: "neutral",
    hex: "#BFA98E",
    name: { ru: "Светлый лён", ro: "In deschis" },
    family: { ru: "Натуральный беж", ro: "Bej natural" },
  },
  {
    id: "cappuccino",
    group: "warm",
    hex: "#B49B86",
    name: { ru: "Капучино", ro: "Cappuccino" },
    family: { ru: "Тёплый беж", ro: "Bej cald" },
  },
  {
    id: "caramel",
    group: "warm",
    hex: "#B28258",
    name: { ru: "Карамельный орех", ro: "Nucă caramel" },
    family: { ru: "Тёплый коричневый", ro: "Maro cald" },
  },
  {
    id: "terracotta",
    group: "warm",
    hex: "#9A6344",
    name: { ru: "Терракота", ro: "Teracotă" },
    family: { ru: "Тёплый терракот", ro: "Teracotă caldă" },
  },
  {
    id: "coffee",
    group: "warm",
    hex: "#735C4C",
    name: { ru: "Кофе / Тауп", ro: "Cafea / Taupe" },
    family: { ru: "Глубокий коричневый", ro: "Maro intens" },
  },
  {
    id: "chocolate",
    group: "warm",
    hex: "#4A372D",
    name: { ru: "Горький шоколад", ro: "Ciocolată neagră" },
    family: { ru: "Тёмный шоколад", ro: "Ciocolată închisă" },
  },
  {
    id: "powder-pink",
    group: "accent",
    hex: "#D9A7AE",
    name: { ru: "Пудровый розовый", ro: "Roz pudrat" },
    family: { ru: "Нежный пастельный", ro: "Pastel delicat" },
  },
  {
    id: "turquoise",
    group: "accent",
    hex: "#2E9B99",
    name: { ru: "Бирюзовый", ro: "Turcoaz" },
    family: { ru: "Аквамарин", ro: "Acvamarin" },
  },
  {
    id: "deep-blue",
    group: "accent",
    hex: "#2F4759",
    name: { ru: "Тёмно-синий петроль", ro: "Albastru petrol" },
    family: { ru: "Глубокий синий", ro: "Albastru intens" },
  },
  {
    id: "sage",
    group: "accent",
    hex: "#93A189",
    name: { ru: "Шалфейный зелёный", ro: "Verde salvie" },
    family: { ru: "Природный зелёный", ro: "Verde natural" },
  },
  {
    id: "olive",
    group: "accent",
    hex: "#6C7654",
    name: { ru: "Оливковый мох", ro: "Verde măsliniu" },
    family: { ru: "Природный зелёный", ro: "Verde natural" },
  },
  {
    id: "light-gray",
    group: "neutral",
    hex: "#C7C9CC",
    name: { ru: "Светло-серый", ro: "Gri deschis" },
    family: { ru: "Светлый серый", ro: "Gri deschis" },
  },
  {
    id: "graphite",
    group: "neutral",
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
