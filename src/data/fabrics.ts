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
      ru: "Бархатистая матовая поверхность с мягким ворсом, устойчивая к истиранию и ежедневному использованию.",
      ro: "Suprafață catifelată și mată cu fir moale, rezistentă la uzură și utilizare zilnică.",
    },
    careNote: {
      ru: "Лёгкая влажная чистка",
      ro: "Curățare ușoară umedă",
    },
    image: "/media/renders/orion/02.jpg",
  },
  {
    id: "boucle",
    name: {
      ru: "Букле Architecture",
      ro: "Bucle Architecture",
    },
    shortName: {
      ru: "Букле",
      ro: "Bucle",
    },
    specBadge: "55 000+ Martindale",
    description: {
      ru: "Рельефное узелковое плетение, создающее тёплую скульптурную фактуру в современном интерьере.",
      ro: "Țesătură texturată cu noduri fine, ce oferă un aspect cald și sculptural în interiorul modern.",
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
      ru: "Рогожка Nordic",
      ro: "Stofă tip sac Nordic",
    },
    shortName: {
      ru: "Рогожка",
      ro: "Stofă Nordic",
    },
    specBadge: "70 000+ Martindale",
    description: {
      ru: "Натуральная скандинавская фактура с двойным переплетением нитей — дышит, не вытягивается и держит форму.",
      ro: "Textură scandinavă naturală cu împletire dublă — respirabilă, nu se întinde și își păstrează forma.",
    },
    careNote: {
      ru: "Повышенная плотность каркаса",
      ro: "Rezistență sporită la tensionare",
    },
    image: "/media/renders/scandi/02.jpg",
  },
  {
    id: "anticlaw",
    name: {
      ru: "Антикоготь & Waterproof",
      ro: "Anti-gheare & Waterproof",
    },
    shortName: {
      ru: "Антикоготь",
      ro: "Anti-gheare",
    },
    specBadge: "100 000+ Martindale",
    description: {
      ru: "Защитное микроволокно без свободных петель: не боится когтей питомцев и отталкивает пролитую жидкость.",
      ro: "Microfibră protectoare fără bucle libere: rezistă la ghearele animalelor și respinge lichidele vărsate.",
    },
    careNote: {
      ru: "Водоотталкивающий барьер",
      ro: "Barieră hidrofobă",
    },
    image: "/media/renders/vesta/04.jpg",
  },
];

export const FABRIC_COLORS: FabricColor[] = [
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
    name: { ru: "Светлый лен", ro: "In deschis" },
    family: { ru: "Натуральный беж", ro: "Bej natural" },
  },
  {
    id: "terracotta",
    hex: "#9A6344",
    name: { ru: "Терракотовая бронза", ro: "Bronz teracotă" },
    family: { ru: "Фирменный акцент", ro: "Accent Crispol" },
  },
  {
    id: "caramel",
    hex: "#A67856",
    name: { ru: "Карамельный орех", ro: "Nucă caramel" },
    family: { ru: "Тёплый коричневый", ro: "Maro cald" },
  },
  {
    id: "chocolate",
    hex: "#4A372D",
    name: { ru: "Горький шоколад", ro: "Ciocolată neagră" },
    family: { ru: "Глубокий тёмный", ro: "Închis profund" },
  },
  {
    id: "olive",
    hex: "#6C7654",
    name: { ru: "Оливковый мох", ro: "Măsliniu" },
    family: { ru: "Природный зелёный", ro: "Verde natural" },
  },
  {
    id: "sage",
    hex: "#8E9B87",
    name: { ru: "Шалфейный серый", ro: "Salvie gri" },
    family: { ru: "Спокойный минерал", ro: "Mineral calm" },
  },
  {
    id: "graphite",
    hex: "#47494D",
    name: { ru: "Графитовый камень", ro: "Piatră grafit" },
    family: { ru: "Урбан серый", ro: "Gri urban" },
  },
  {
    id: "deep-blue",
    hex: "#2F4759",
    name: { ru: "Глубокий петроль", ro: "Petrol profund" },
    family: { ru: "Насыщенный синий", ro: "Albastru intens" },
  },
];

export function getTextureById(id: FabricTextureId): FabricTexture {
  return FABRIC_TEXTURES.find((t) => t.id === id) ?? FABRIC_TEXTURES[0];
}

export function getColorById(id: FabricColorId): FabricColor {
  return FABRIC_COLORS.find((c) => c.id === id) ?? FABRIC_COLORS[1];
}
