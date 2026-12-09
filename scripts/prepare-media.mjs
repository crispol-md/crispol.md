import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const SRC_RENDERS_DIR = path.join(ROOT, "Рендеры мебели");
const OUT_RENDERS_DIR = path.join(ROOT, "public", "media", "renders");
const OUT_HERO_DIR = path.join(ROOT, "public", "media", "hero");

const HERO_VIDEOS = [
  {
    src: "gemini_generated_video_e382b4a2.mp4",
    dest: "hero-siena.mp4",
  },
  {
    src: "gemini_generated_video_f8437ea6.mp4",
    dest: "hero-moderna.mp4",
  },
];

const MODEL_RENDERS_MAP = {
  giga: [
    "Ivory_velvet_sofa_in_interior_9a16f3c2_2K.jpg",
    "Macro_shot_of_sofa_base_71d3c540_2K.jpg",
    "White_sofa_armrest_close-up_9cafeded_2K.jpg",
    "Man_holding_espresso_cup_0f9981ca_2K.jpg",
    "Professional_working_on_laptop_6126f36f_2K.jpg",
    "Overhead_view_of_modular_sofa_a6e59327_2K.jpg",
  ],
  klick: [
    "Sofa_bed_in_apartment_6df10b6b_2K.jpg",
    "Velour_sofa_with_tufted_seams_2305513f_2K.jpg",
    "Sofa_leg_on_wooden_floor_ab599e8e_2K.jpg",
    "Man_holding_mug_on_sofa_c0c4cc6b_2K.jpg",
    "Sofa_overhead_flatlay_view_135c8f9d_2K.jpg",
  ],
  luna: [
    "Boucle_lounger_sofa_in_interior_b2c76559_2K.jpg",
    "Cream_bouclé_sofa_armrest_9eed1cfd_2K.jpg",
    "Sofa_base_on_jute_rug_da386eb4_2K.jpg",
    "Mother_and_toddler_reading_book_c41f5f71_2K.jpg",
    "Daybed_sofa_on_jute_rug_33135ad2_2K.jpg",
  ],
  orion: [
    "Tufted_velvet_sofa_in_room_95c2e849_2K.jpg",
    "Velvet_sofa_armrest_in_sunbeams_9a125c95_2K.jpg",
    "Sofa_edge_on_woven_rug_53f18409_2K.jpg",
    "Father_and_son_opening_gift_1f4e074c_2K.jpg",
    "Sofa_on_area_rug_0b75e30b_2K.jpg",
  ],
  prado: [
    "foto.jpg",
    "Leather_sofa_armrest_closeup_17bdbb49_2K.jpg",
    "Sofa_base_on_wooden_floor_1b37c83e_2K.jpg",
    "Father_and_daughter_playing_chess_1a04668e_2K.jpg",
    "Overhead_view_of_sofa_and_5680006d_2K.jpg",
  ],
  nova: [
    "Beige_velvet_sofa_in_villa_4e6bfebe_2K.jpg",
    "Beige_velvet_sofa_with_cushion_b302ca99_2K.jpg",
    "Velvet_sofa_on_stone_floor_38c5db68_2K.jpg",
    "Father_and_son_building_Lego_cd6d1647_2K.jpg",
    "Overhead_view_of_sofa_and_436f3b2e_2K.jpg",
  ],
  vesta: [
    "Cream_velvet_sofa_in_apartment_9def02ed_2K.jpg",
    "Cream_velvet_sofa_armrest_closeup_dc226859_2K.jpg",
    "Sunbeams_raking_across_wooden_floor_b230bfa7_2K.jpg",
    "Woman_touching_kitten_on_sofa_9aec2d59_2K.jpg",
    "Overhead_view_of_ivory_sofa_a449c52d_2K.jpg",
  ],
  neo: [
    "Fabric_sofa_in_interior_space_27ee47ec_2K.jpg",
    "Sunlit_sofa_armrest_closeup_6dc766da_2K.jpg",
    "Sofa_base_on_oak_flooring_f7b1cbed_2K.jpg",
    "Woman_and_dog_cuddling_sofa_95faaf98_2K.jpg",
    "Overhead_view_of_grey_sofa_c9a5a4a2_2K.jpg",
  ],
  trio: [
    "Charcoal_velvet_sofa_in_loft_a75b1f0c_2K.jpg",
    "Velvet_sofa_in_sunlight_9310d62f_2K.jpg",
    "Velvet_sofa_on_wooden_floor_b9f9bc3f_2K.jpg",
    "Person_reading_book_on_sofa_eaadae11_2K.jpg",
    "Overhead_view_of_sofa_and_835f360d_2K.jpg",
  ],
  polo: [
    "Velour_sofa_in_moody_salon_e2daf680_2K.jpg",
    "Crushed_velour_sofa_armrest_b64b05c1_2K.jpg",
    "Sofa_resting_on_wooden_floor_70368d75_2K.jpg",
    "Creative_professional_viewing_ar…_85a1e29e_2K.jpg",
    "Living_room_top_down_view_f3644a14_2K.jpg",
  ],
  cloud: [
    "Sofa_in_coastal_villa_living_5f8e40f1_2K.jpg",
    "Boucle_sofa_armrest_and_pillow_2917c0c5_2K.jpg",
    "Sofa_leg_on_wooden_floor_c9c0630c_2K.jpg",
    "Mother_and_child_sitting_08964d4b_2K.jpg",
    "Woman_reading_book_on_sofa_4d2ffb53_2K.jpg",
    "Coastal_living_room_flatlay_view_aa34de04_2K.jpg",
  ],
  mars: [
    "Sofa_in_artist_loft_2K_20261014193340.jpg",
    "Green_velvet_sofa_backrest_pillows_2K_20261014194308.jpg",
    "Sofa_leg_on_oak_floor_2K_20261014194400.jpg",
    "Woman_sketching_in_sketchbook_2K_20261014194629.jpg",
    "Artist_atelier_with_sofa_and_2K_20261014194548.jpg",
  ],
  cruz: [
    "Sofa_in_living_room_2K_20261014201236.jpg",
    "Chocolate_sofa_corner_on_rug_2K_20261014205625.jpg",
    "Cushions_on_dark_chocolate_sofa_2K_20261014205245.jpg",
    "Woman_holding_tablet_sitting_ind…_2K_20261014205922.jpg",
    "Woman_smiling_with_iPad_2K_20261014205822.jpg",
    "Living_room_layout_flatlay_view_2K_20261014205607.jpg",
  ],
  scandi: [
    "Sofa_in_industrial_loft_2K_20261014182648.jpg",
    "Grey_sofa_armrest_detail_2K_20261014182856.jpg",
    "Sofa_leg_on_wool_rug_2K_20261014183645.jpg",
    "Person_typing_on_laptop_2K_20261014185911.jpg",
    "Woman_eating_popcorn_on_sofa_2K_20261014184518.jpg",
    "Loft_living_room_flatlay_view_2K_20261014183829.jpg",
  ],
  moderna: [
    "Velvet_bed_in_modern_villa_e5fbbf71_2K.jpg",
    "Camera_moving_towards_velvet_hea…_1c8bf32b_2K.jpg",
    "Bed_frame_touching_rug_corner_62d87b09_2K.jpg",
    "Woman_holding_orange_juice_in_829fd17f_2K.jpg",
    "Overhead_view_of_bedroom_interior_b664aa61_2K.jpg",
  ],
  ligna: [
    "Cozy_bedroom_with_double_bed_df20f32d_2K.jpg",
    "Camera_moving_toward_velvet_head…_b7ccef06_2K.jpg",
    "Bed_frame_footboard_on_rug_7509eac0_2K.jpg",
    "Woman_holding_coffee_in_bed_1b8a8e8f_2K.jpg",
    "Woman_petting_cat_on_bed_a74da491_2K.jpg",
    "Overhead_view_of_styled_bed_052f08a3_2K.jpg",
  ],
  aero: [
    "Velvet_bed_in_cozy_bedroom_0e611cab_2K.jpg",
    "Camera_moving_toward_velvet_bed_cd1fddd6_2K.jpg",
    "Velvet_bed_leg_on_rug_8194fa1b_2K.jpg",
    "Woman_reading_book_in_bed_2a52caa3_2K.jpg",
    "Charcoal_double_bed_in_bedroom_a1fa641f_2K.jpg",
  ],
  domino: [
    "Turquoise_velvet_bed_in_bedroom_8d65afde_2K.jpg",
    "Camera_focusing_on_tufted_bed_2c62ac65_2K.jpg",
    "Blue_velvet_bed_on_flooring_9fd989d6_2K.jpg",
    "Boy_playing_with_toy_airplane_245ce6df_2K.jpg",
    "Woman_stretching_on_bed_8c42ddbe_2K.jpg",
    "Overhead_view_of_teal_bed_ab7604cd_2K.jpg",
  ],
  plana: [
    "Upholstered_double_bed_in_bedroom_c57da75a_2K.jpg",
    "Bed_with_velvet_headboard_pillows_9206606a_2K.jpg",
    "Velvet_bed_footboard_macro_shot_38ecb906_2K.jpg",
    "Woman_holding_coffee_cup_indoors_be8bac1e_2K.jpg",
    "Mother_brushing_daughter_hair_049bb229_2K.jpg",
    "Generate_cropped_picture_of_girl_2f2dc4f9_2K.jpg",
    "Overhead_view_of_double_bed_f5ce2b0c_2K.jpg",
  ],
  lineo: [
    "Caramel_velvet_single_bed_220113c6_2K.jpg",
    "Camera_moving_toward_bed_headboard_e299365f_2K.jpg",
    "Bed_frame_on_oak_flooring_ae193941_2K.jpg",
    "Teenage_girl_holding_sketchbook_345e49fe_2K.jpg",
    "Teenager_adjusting_headphones_in…_1b696f76_2K.jpg",
    "Bed_with_terracotta_duvet_layout_b7228ba1_2K.jpg",
  ],
  urban: [
    "Charcoal-grey_bed_in_studio_apar…_bd79a64e_2K.jpg",
    "Camera_moving_closer_to_bed_e1047a67_2K.jpg",
    "Bed_frame_and_white_duvet_a106570c_2K.jpg",
    "Man_reading_magazine_in_bed_7fcb5b5d_2K.jpg",
    "Man_sketching_on_tablet_7f74e9e2_2K.jpg",
    "Overhead_view_of_single_bed_9ba14003_2K.jpg",
  ],
  loft: [
    "Single_bed_under_skylight_window_a941e60d_2K.jpg",
    "Camera_moving_closer_to_bed_6dd41f56_2K.jpg",
    "Bed_frame_on_wooden_floor_84719c51_2K.jpg",
    "Woman_holding_mug_in_bed_814ed89f_2K.jpg",
    "Overhead_view_of_single_bed_0a2964ec_2K.jpg",
  ],
  monza: [
    "Modern_bed_in_European_apartment_2K_20261014124541.jpg",
    "Pillows_on_bed_headboard_2K_20261014125747.jpg",
    "Bed_frame_and_floor_corner_2K_20261014130331.jpg",
    "Father_and_son_assembling_Lego_2K_20261014131807.jpg",
    "Woman_stretching_in_bed_morning_2K_20261014131408.jpg",
    "Master_bedroom_top-down_view_2K_20261014133445.jpg",
  ],
  alba: [
    "Upholstered_double_bed_in_bedroom_2def8f3f_2K.jpg",
    "Bed_headboard_with_pillows_4df99aee_2K.jpg",
    "Velvet_bed_base_on_floor_1118ddbd_2K.jpg",
    "Gas-lift_bed_revealing_storage_c…_e89b8a45_2K.jpg",
    "Husband_serving_breakfast_to_wife_d64b74e2_2K.jpg",
    "Woman_holding_iPad_on_bed_460caa34_2K.jpg",
    "Overhead_view_of_upholstered_bed_d625ae5e_2K.jpg",
  ],
  siena: [
    "Upholstered_bed_in_Mediterranean…_2K_20261014150916.jpg",
    "Headboard_with_pillows_in_niche_2K_20261014151625.jpg",
    "Bed_base_and_tile_floor_2K_20261014151645.jpg",
    "Bed_storage_box_opening_2K_20261014152032.jpg",
    "Woman_reading_book_on_bed_2K_20261014153550.jpg",
    "Woman_watching_movie_on_iPad_2K_20261014152418.jpg",
    "Master_bedroom_top_down_view_2K_20261014152135.jpg",
  ],
  riva: [
    "Bed_in_Scandinavian_bedroom_2K_20261014140645.jpg",
    "Padded_headboard_with_pillows_an…_2K_20261014140959.jpg",
    "Bed_base_with_textured_duvet_2K_20261014141031.jpg",
    "Bed_storage_compartment_with_boxes_2K_20261014142021.jpg",
    "Professional_working_on_laptop_i…_2K_20261014143317.jpg",
    "Sisters_jumping_on_bed_2K_20261014143339.jpg",
    "Master_bedroom_top_down_view_2K_20261014141845.jpg",
  ],
  verona: [
    "Tufted_bed_in_Scandinavian_bedroom_2K_20261014112856.jpg",
    "Headboard_with_pillows_and_bedding_2K_20261014113220.jpg",
    "Bed_base_and_knit_blanket_2K_20261014121754.jpg",
    "Woman_holding_mug_reading_book_2K_20261014115112.jpg",
    "Master_bedroom_flatlay_view_2K_20261014114949.jpg",
  ],
  cube: [
    "Bed_in_minimalist_bedroom_2K_20261013202602.jpg",
    "Velvet_bed_base_texture_detail_2K_20261013204249.jpg",
    "Pink_bed_in_modern_bedroom_2K_20261013203545.jpg",
    "Bed_with_pillows_and_throw_2K_20261013204015.jpg",
    "Couple_relaxing_in_bedroom_2K_20261013204046.jpg",
  ],
  linea: [
    "Upholstered_bed_in_modern_bedroom_2K_20261013211452.jpg",
    "Velvet_headboard_with_cushions_2K_20261013212956.jpg",
    "Bed_base_with_folded_blanket_2K_20261013220515.jpg",
    "Man_serving_breakfast_in_bed_2K_20261013222315.jpg",
    "Bed_with_cream_bedding_overhead_2K_20261013221240.jpg",
  ],
  vertex: [
    "Upholstered_bed_in_bedroom_2K_20261013232142.jpg",
    "Grey_velvet_headboard_with_pillows_2K_20261013232410.jpg",
    "Bed_base_and_white_oak_2K_20261013234539.jpg",
    "Husband_serving_breakfast_in_bed_2K_20261013232753.jpg",
    "Master_bedroom_flatlay_view_2K_20261013233809.jpg",
  ],
  como: [
    "Upholstered_bed_in_modern_bedroom_2K_20261013235733.jpg",
    "Bed_base_and_concrete_floor_2K_20261014000353.jpg",
    "Charcoal_velvet_pillows_on_bed_2K_20261014000846.jpg",
    "Businessman_holding_espresso_in_…_2K_20261014000641.jpg",
    "Overhead_view_of_bedroom_layout_2K_20261014000519.jpg",
  ],
};

async function runPool(items, concurrency, worker) {
  let index = 0;
  async function next() {
    while (index < items.length) {
      const i = index++;
      await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, next));
}

async function main() {
  if (!fs.existsSync(SRC_RENDERS_DIR)) {
    throw new Error(`Missing source renders directory: ${SRC_RENDERS_DIR}`);
  }

  fs.mkdirSync(OUT_HERO_DIR, { recursive: true });
  fs.mkdirSync(OUT_RENDERS_DIR, { recursive: true });

  // Copy hero videos
  for (const video of HERO_VIDEOS) {
    const srcPath = path.join(ROOT, video.src);
    const destPath = path.join(OUT_HERO_DIR, video.dest);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing hero video: ${srcPath}`);
    }
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied hero video -> ${path.relative(ROOT, destPath)}`);
  }

  // Build NFC-normalized lookup table of source renders
  const diskFiles = fs.readdirSync(SRC_RENDERS_DIR);
  const diskMap = new Map(diskFiles.map((file) => [file.normalize("NFC"), file]));

  const jobs = [];
  const missing = [];

  for (const [slug, files] of Object.entries(MODEL_RENDERS_MAP)) {
    const modelOutDir = path.join(OUT_RENDERS_DIR, slug);
    fs.mkdirSync(modelOutDir, { recursive: true });

    files.forEach((fileName, idx) => {
      const actualName = diskMap.get(fileName.normalize("NFC"));
      if (!actualName) {
        missing.push({ slug, fileName });
        return;
      }
      const outName = `${String(idx + 1).padStart(2, "0")}.jpg`;
      jobs.push({
        slug,
        srcPath: path.join(SRC_RENDERS_DIR, actualName),
        destPath: path.join(modelOutDir, outName),
      });
    });
  }

  if (missing.length > 0) {
    throw new Error(`Missing render files: ${JSON.stringify(missing, null, 2)}`);
  }

  console.log(`Preparing ${jobs.length} renders across ${Object.keys(MODEL_RENDERS_MAP).length} models...`);

  await runPool(jobs, 8, async (job) => {
    await execFileAsync("sips", [
      "-s",
      "format",
      "jpeg",
      "-s",
      "formatOptions",
      "82",
      "-Z",
      "1800",
      job.srcPath,
      "--out",
      job.destPath,
    ]);
  });

  console.log(`Done! Processed ${jobs.length} renders and ${HERO_VIDEOS.length} hero videos.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
