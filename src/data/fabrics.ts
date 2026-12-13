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
    family: { ru: "Тёплый терракот", ro: "Teracotă caldă" },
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
    family: { ru: "Спокойный серый", ro: "Gri calm" },
  },
  {
    id: "graphite",
    hex: "#47494D",
    name: { ru: "Графитовый камень", ro: "Piatră grafit" },
    family: { ru: "Тёмно-серый", ro: "Gri închis" },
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
