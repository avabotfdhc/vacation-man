import type { StaticImageData } from "next/image";
import renderAframePorch from "@/assets/photos/render-cabin-aframe-porch.jpg";
import renderDeckFirePit from "@/assets/photos/render-cabin-deck-firepit.jpg";
// @photo-imports (generated block: photos downloaded by scripts/fetch-photos.mjs)
import ph_sleeping_bear_overlook_golden_hour from "@/assets/photos/sleeping-bear-overlook-golden-hour.jpg";
import ph_sleeping_bear_dunes_blue_lake from "@/assets/photos/sleeping-bear-dunes-blue-lake.jpg";
import ph_charlevoix_lake_michigan_shore from "@/assets/photos/charlevoix-lake-michigan-shore.jpg";
import ph_glen_arbor_piers_turquoise from "@/assets/photos/glen-arbor-piers-turquoise.jpg";
import ph_sleeping_bear_dune_overlook_trees from "@/assets/photos/sleeping-bear-dune-overlook-trees.jpg";
import ph_grand_mere_dunes_path from "@/assets/photos/grand-mere-dunes-path.jpg";
import ph_petoskey_pierhead_sunset from "@/assets/photos/petoskey-pierhead-sunset.jpg";
import ph_grand_haven_lighthouse from "@/assets/photos/grand-haven-lighthouse.jpg";
import ph_charlevoix_pier_aerial from "@/assets/photos/charlevoix-pier-aerial.jpg";
import ph_ludington_driftwood_beach from "@/assets/photos/ludington-driftwood-beach.jpg";
import ph_torch_lake_sandbar_aerial from "@/assets/photos/torch-lake-sandbar-aerial.jpg";
import ph_torch_lake_sandbar_shore from "@/assets/photos/torch-lake-sandbar-shore.jpg";
import ph_higgins_lake_storm_sunset from "@/assets/photos/higgins-lake-storm-sunset.jpg";
import ph_higgins_lake_birch from "@/assets/photos/higgins-lake-birch.jpg";
import ph_fischer_lake_glen_arbor from "@/assets/photos/fischer-lake-glen-arbor.jpg";
import ph_lake_of_the_clouds_aerial from "@/assets/photos/lake-of-the-clouds-aerial.jpg";
import ph_lake_of_the_clouds_porkies from "@/assets/photos/lake-of-the-clouds-porkies.jpg";
import ph_tahquamenon_falls_mcmillan from "@/assets/photos/tahquamenon-falls-mcmillan.jpg";
import ph_tahquamenon_falls_autumn_4 from "@/assets/photos/tahquamenon-falls-autumn-4.jpg";
import ph_tahquamenon_falls_autumn_5 from "@/assets/photos/tahquamenon-falls-autumn-5.jpg";
import ph_canyon_falls_lanse from "@/assets/photos/canyon-falls-lanse.jpg";
import ph_pictured_rocks_spray_falls from "@/assets/photos/pictured-rocks-spray-falls.jpg";
import ph_pictured_rocks_cliffs_autumn from "@/assets/photos/pictured-rocks-cliffs-autumn.jpg";
import ph_pictured_rocks_cliff from "@/assets/photos/pictured-rocks-cliff.jpg";
import ph_pictured_rocks_blue_sky from "@/assets/photos/pictured-rocks-blue-sky.jpg";
import ph_pictured_rocks_teal_overlook from "@/assets/photos/pictured-rocks-teal-overlook.jpg";
import ph_grand_island_east_channel_lighthouse from "@/assets/photos/grand-island-east-channel-lighthouse.jpg";
import ph_sleeping_bear_dune_hikers from "@/assets/photos/sleeping-bear-dune-hikers.jpg";
import ph_sleeping_bear_dunes_walkers from "@/assets/photos/sleeping-bear-dunes-walkers.jpg";
import ph_sleeping_bear_dunes_trail_pair from "@/assets/photos/sleeping-bear-dunes-trail-pair.jpg";
import ph_marquette_forest_trail from "@/assets/photos/marquette-forest-trail.jpg";
import ph_marquette_boardwalk from "@/assets/photos/marquette-boardwalk.jpg";
import ph_canyon_falls_boardwalk from "@/assets/photos/canyon-falls-boardwalk.jpg";
import ph_canyon_falls_trail_bridge from "@/assets/photos/canyon-falls-trail-bridge.jpg";
// @end-photo-imports

/**
 * Every image on the site, with where it came from. Landscape photos are real photographs of the
 * named Michigan place (location confirmed on the source page); cabin images are architectural
 * renderings and are always labeled "Rendering". The Photo credits page and ImageObject JSON-LD
 * read from here.
 */
export type PhotoCategory = "lake-michigan" | "inland-lakes" | "waterfalls" | "trails" | "lake-superior" | "renderings";

export type Photo = {
  id: string;
  src: StaticImageData;
  alt: string;
  caption: string;
  place: string;
  category: PhotoCategory;
  credit: { name: string; url: string };
  source: { name: string; url: string };
  license: { name: string; url: string };
  rendering?: boolean;
  /** Fall-color shots are listed after summer ones (the site sells summer trips). */
  season?: "autumn";
};

const UNSPLASH_LICENSE = { name: "Unsplash License", url: "https://unsplash.com/license" };

export const renderings: Photo[] = [
  {
    id: "render-cabin-deck-firepit",
    src: renderDeckFirePit,
    alt: "Rendering of a Cabins on the Green cabin at dusk: covered timber A-frame deck with an outdoor sofa and fire pit, pines and water behind",
    caption: "Rendering: a cabin deck and fire pit at Cabins on the Green",
    place: "Cabins on the Green, Lake, Michigan",
    category: "renderings",
    credit: { name: "Cabins on the Green", url: "https://cabinsonthegreen.com" },
    source: { name: "cabinsonthegreen.com", url: "https://cabinsonthegreen.com" },
    license: { name: "Owned by Vacation Man LLC", url: "https://thevacationman.com/photo-credits" },
    rendering: true,
  },
  {
    id: "render-cabin-aframe-porch",
    src: renderAframePorch,
    alt: "Rendering of a single-level Cabins on the Green cabin with a timber A-frame covered deck, lanterns and planters",
    caption: "Rendering: an A-frame porch at Cabins on the Green",
    place: "Cabins on the Green, Lake, Michigan",
    category: "renderings",
    credit: { name: "Cabins on the Green", url: "https://cabinsonthegreen.com" },
    source: { name: "cabinsonthegreen.com", url: "https://cabinsonthegreen.com" },
    license: { name: "Owned by Vacation Man LLC", url: "https://thevacationman.com/photo-credits" },
    rendering: true,
  },
];

// @photo-data (generated block)
export const landscapes: Photo[] = [
  {
    id: "sleeping-bear-overlook-golden-hour",
    src: ph_sleeping_bear_overlook_golden_hour,
    alt: "Dune grass at golden hour above Lake Michigan, Sleeping Bear Dunes Overlook near Empire, Michigan",
    caption: "Dune grass at golden hour above Lake Michigan, Sleeping Bear Dunes Overlook near Empire, Michigan",
    place: "Sleeping Bear Dunes Overlook, Empire, Michigan",
    category: "lake-michigan",
    credit: { name: "Jake Seboly", url: "https://unsplash.com/@jdsebolyphoto" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/tall-dune-grass-against-a-calm-ocean-at-sunset-5i3wh2qJ970" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "sleeping-bear-dunes-blue-lake",
    src: ph_sleeping_bear_dunes_blue_lake,
    alt: "Dunes and deep-blue Lake Michigan at Sleeping Bear Dunes, Glen Arbor Township, Michigan",
    caption: "Dunes and deep-blue Lake Michigan at Sleeping Bear Dunes, Glen Arbor Township, Michigan",
    place: "Sleeping Bear Dunes, Glen Arbor Township, Michigan",
    category: "lake-michigan",
    credit: { name: "Moriah Bender", url: "https://unsplash.com/@moriiah" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-view-of-the-ocean-from-a-sand-dune--5FH-rvI8VY" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "charlevoix-lake-michigan-shore",
    src: ph_charlevoix_lake_michigan_shore,
    alt: "Turquoise Lake Michigan shoreline near Charlevoix, Michigan",
    caption: "Turquoise Lake Michigan shoreline near Charlevoix, Michigan",
    place: "Charlevoix, Michigan",
    category: "lake-michigan",
    credit: { name: "Peggy Paulson", url: "https://unsplash.com/@peggyannep" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/green-trees-on-seashore-under-white-sky-during-daytime-TAK0fUpzks0" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "glen-arbor-piers-turquoise",
    src: ph_glen_arbor_piers_turquoise,
    alt: "Wooden piers in turquoise Lake Michigan water at Glen Arbor, Michigan",
    caption: "Wooden piers in turquoise Lake Michigan water at Glen Arbor, Michigan",
    place: "Glen Arbor, Michigan",
    category: "lake-michigan",
    credit: { name: "Peggy Paulson", url: "https://unsplash.com/@peggyannep" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/wooden-piers-in-turquoise-water-zxO9Qwkay44" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "sleeping-bear-dune-overlook-trees",
    src: ph_sleeping_bear_dune_overlook_trees,
    alt: "Sandy dune and trees overlooking blue water at Sleeping Bear Dunes, Michigan",
    caption: "Sandy dune and trees overlooking blue water at Sleeping Bear Dunes, Michigan",
    place: "Sleeping Bear Dunes, Glen Arbor Township, Michigan",
    category: "lake-michigan",
    credit: { name: "Peyton Carroll", url: "https://unsplash.com/@6thfloorstudio" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-sandy-dune-with-trees-overlooking-a-vast-blue-lake-wsPZQl9J5Os" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "grand-mere-dunes-path",
    src: ph_grand_mere_dunes_path,
    alt: "Sandy path through the dunes to Lake Michigan at Grand Mere State Park, Stevensville, Michigan",
    caption: "Sandy path through the dunes to Lake Michigan at Grand Mere State Park, Stevensville, Michigan",
    place: "Grand Mere State Park, Thornton Drive, Stevensville, Michigan",
    category: "lake-michigan",
    credit: { name: "Krystal Fuller", url: "https://unsplash.com/@kry_lyte333" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-sandy-path-leading-to-the-ocean-under-a-cloudy-blue-sky-GxHrlnmvU8A" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "petoskey-pierhead-sunset",
    src: ph_petoskey_pierhead_sunset,
    alt: "Sunset over Lake Michigan from the Petoskey pierhead, Petoskey, Michigan",
    caption: "Sunset over Lake Michigan from the Petoskey pierhead, Petoskey, Michigan",
    place: "Petoskey Pierhead, Petoskey, Michigan",
    category: "lake-michigan",
    credit: { name: "Nancy Mabry", url: "https://unsplash.com/@nzmabry" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/the-sun-is-setting-over-the-ocean-with-rocks-in-the-foreground-m-cJf1wHRlA" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "grand-haven-lighthouse",
    src: ph_grand_haven_lighthouse,
    alt: "Red Grand Haven lighthouse on the Lake Michigan pier, Grand Haven, Michigan",
    caption: "Red Grand Haven lighthouse on the Lake Michigan pier, Grand Haven, Michigan",
    place: "Grand Haven, Michigan",
    category: "lake-michigan",
    credit: { name: "Ian Hutchinson", url: "https://unsplash.com/@ianhutchinson92" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/red-and-white-lighthouse-near-body-of-water-during-daytime-EfcNXkp9HYE" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "charlevoix-pier-aerial",
    src: ph_charlevoix_pier_aerial,
    alt: "Aerial view of the Charlevoix pier and lighthouse in green-blue Lake Michigan, Charlevoix, Michigan",
    caption: "Aerial view of the Charlevoix pier and lighthouse in green-blue Lake Michigan, Charlevoix, Michigan",
    place: "Charlevoix, Michigan",
    category: "lake-michigan",
    credit: { name: "Craig Vodnik", url: "https://unsplash.com/@hificlinic" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/aerial-view-of-white-dock-on-body-of-water-during-daytime-mXRI0Hx0YXs" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "ludington-driftwood-beach",
    src: ph_ludington_driftwood_beach,
    alt: "Driftwood on a sandy Lake Michigan beach along M-116, Ludington, Michigan",
    caption: "Driftwood on a sandy Lake Michigan beach along M-116, Ludington, Michigan",
    place: "M-116, Ludington, MI 49431",
    category: "lake-michigan",
    credit: { name: "Nick Steffen", url: "https://unsplash.com/@nicksteffen" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/seashore-during-daytime-d96dUrfS6Y4" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "torch-lake-sandbar-aerial",
    src: ph_torch_lake_sandbar_aerial,
    alt: "Aerial view of the Torch Lake sandbar, northern Michigan",
    caption: "Aerial view of the Torch Lake sandbar, northern Michigan",
    place: "Torch Lake, Michigan",
    category: "inland-lakes",
    credit: { name: "Joel Gaff", url: "https://unsplash.com/@joelga" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/green-trees-and-body-of-water-during-daytime-UU0Fvb0i1hE" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "torch-lake-sandbar-shore",
    src: ph_torch_lake_sandbar_shore,
    alt: "Shallow turquoise water at the Torch Lake sandbar, Michigan",
    caption: "Shallow turquoise water at the Torch Lake sandbar, Michigan",
    place: "Torch Lake, Michigan",
    category: "inland-lakes",
    credit: { name: "Joel Gaff", url: "https://unsplash.com/@joelga" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/green-grass-on-the-shore-during-daytime-BMoA2THOzYQ" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "higgins-lake-storm-sunset",
    src: ph_higgins_lake_storm_sunset,
    alt: "Sunset behind a storm at Higgins Lake, Michigan",
    caption: "Sunset behind a storm at Higgins Lake, Michigan",
    place: "Higgins Lake, Michigan",
    category: "inland-lakes",
    credit: { name: "Chris Pagan", url: "https://unsplash.com/@chris_pagan" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/trees-near-sea-Ug-hivl9TVQ" },
    license: UNSPLASH_LICENSE,
    season: "autumn",
  },
  {
    id: "higgins-lake-birch",
    src: ph_higgins_lake_birch,
    alt: "Lone birch tree on the shore of Higgins Lake, South Higgins Lake State Park, Michigan",
    caption: "Lone birch tree on the shore of Higgins Lake, South Higgins Lake State Park, Michigan",
    place: "South Higgins Lake State Park, State Park Drive, Roscommon, Michigan",
    category: "inland-lakes",
    credit: { name: "Michael Liskey", url: "https://unsplash.com/@meliskey" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-tree-leaning-over-on-the-shore-of-a-lake-zgdjaZ60eHA" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "fischer-lake-glen-arbor",
    src: ph_fischer_lake_glen_arbor,
    alt: "Aerial view of Fischer Lake near Glen Lake, Glen Arbor, Michigan",
    caption: "Aerial view of Fischer Lake near Glen Lake, Glen Arbor, Michigan",
    place: "Fischer Lake near Glen Lake, Glen Arbor, Michigan",
    category: "inland-lakes",
    credit: { name: "Nick Perez", url: "https://unsplash.com/@nipez" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-body-of-water-with-trees-and-buildings-around-it-Xl7U0BdEov0" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "lake-of-the-clouds-aerial",
    src: ph_lake_of_the_clouds_aerial,
    alt: "Lake of the Clouds surrounded by forest, Porcupine Mountains, Michigan",
    caption: "Lake of the Clouds surrounded by forest, Porcupine Mountains, Michigan",
    place: "Lake of the Clouds, Carp Lake Township, Michigan",
    category: "inland-lakes",
    credit: { name: "Frank Thiemonge", url: "https://unsplash.com/@fthiemonge" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-large-body-of-water-surrounded-by-lush-green-trees-seOUJQiHCg0" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "lake-of-the-clouds-porkies",
    src: ph_lake_of_the_clouds_porkies,
    alt: "Lake of the Clouds in Porcupine Mountains Wilderness State Park, Michigan",
    caption: "Lake of the Clouds in Porcupine Mountains Wilderness State Park, Michigan",
    place: "Porcupine Mountains Wilderness State Park, Ontonagon County, Michigan",
    category: "inland-lakes",
    credit: { name: "Lori Stevens", url: "https://unsplash.com/@lancetraveler60" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-river-running-through-a-forest-8yL7boEQRTw" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "tahquamenon-falls-mcmillan",
    src: ph_tahquamenon_falls_mcmillan,
    alt: "Tahquamenon Falls framed by forest, McMillan Township, Michigan",
    caption: "Tahquamenon Falls framed by forest, McMillan Township, Michigan",
    place: "Tahquamenon Falls, McMillan Township, Michigan",
    category: "waterfalls",
    credit: { name: "Dillon Austin", url: "https://unsplash.com/@dillonaustin" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/waterfalls-in-between-green-trees-during-daytime-iV_mFssS-_E" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "tahquamenon-falls-autumn-4",
    src: ph_tahquamenon_falls_autumn_4,
    alt: "Aerial view of Tahquamenon Falls in autumn color, Michigan",
    caption: "Aerial view of Tahquamenon Falls in autumn color, Michigan",
    place: "Tahquamenon Falls, Michigan",
    category: "waterfalls",
    credit: { name: "Dillon Austin", url: "https://unsplash.com/@dillonaustin" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/water-falls-in-the-middle-of-trees-77v4AkZaqDw" },
    license: UNSPLASH_LICENSE,
    season: "autumn",
  },
  {
    id: "tahquamenon-falls-autumn-5",
    src: ph_tahquamenon_falls_autumn_5,
    alt: "Tahquamenon Falls surrounded by fall foliage, Michigan",
    caption: "Tahquamenon Falls surrounded by fall foliage, Michigan",
    place: "Tahquamenon Falls, Michigan",
    category: "waterfalls",
    credit: { name: "Dillon Austin", url: "https://unsplash.com/@dillonaustin" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/water-falls-in-the-middle-of-the-forest-kv-zrDonCFQ" },
    license: UNSPLASH_LICENSE,
    season: "autumn",
  },
  {
    id: "canyon-falls-lanse",
    src: ph_canyon_falls_lanse,
    alt: "Canyon Falls rushing through the woods, L'Anse Township, Michigan",
    caption: "Canyon Falls rushing through the woods, L'Anse Township, Michigan",
    place: "Canyon Falls, L'Anse Township, Michigan",
    category: "waterfalls",
    credit: { name: "Jonnelle Yankovich", url: "https://unsplash.com/@jey_photography" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-large-waterfall-with-lots-of-water-coming-out-of-it-qc7TiOsr1V8" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "pictured-rocks-spray-falls",
    src: ph_pictured_rocks_spray_falls,
    alt: "Spray Falls pouring over the cliffs into Lake Superior, Pictured Rocks National Lakeshore, Michigan",
    caption: "Spray Falls pouring over the cliffs into Lake Superior, Pictured Rocks National Lakeshore, Michigan",
    place: "Spray Falls, Pictured Rocks National Lakeshore, Michigan",
    category: "waterfalls",
    credit: { name: "Brad Switzer", url: "https://unsplash.com/@mintchap" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/pictured-rocks-national-lakeshore-over-a-cliff-XM0znSVNakE" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "pictured-rocks-cliffs-autumn",
    src: ph_pictured_rocks_cliffs_autumn,
    alt: "Forested sandstone cliffs above blue water, Pictured Rocks National Lakeshore, Munising, Michigan",
    caption: "Forested sandstone cliffs above blue water, Pictured Rocks National Lakeshore, Munising, Michigan",
    place: "Pictured Rocks National Lakeshore, Sand Point Rd, Munising, Michigan",
    category: "lake-superior",
    credit: { name: "Jake Kling", url: "https://unsplash.com/@itsjakekling" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/rocky-cliff-with-trees-overlooking-blue-water-_L-2qZ4FKZ4" },
    license: UNSPLASH_LICENSE,
    season: "autumn",
  },
  {
    id: "pictured-rocks-cliff",
    src: ph_pictured_rocks_cliff,
    alt: "Tree-topped cliff at Pictured Rocks on Lake Superior, Michigan",
    caption: "Tree-topped cliff at Pictured Rocks on Lake Superior, Michigan",
    place: "Pictured Rocks National Lakeshore, Michigan",
    category: "lake-superior",
    credit: { name: "Brad Switzer", url: "https://unsplash.com/@mintchap" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-cliff-with-trees-on-it-kWGfJUuXQnw" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "pictured-rocks-blue-sky",
    src: ph_pictured_rocks_blue_sky,
    alt: "Pictured Rocks National Lakeshore on Lake Superior on a blue-sky afternoon, Munising Township, Michigan",
    caption: "Pictured Rocks National Lakeshore on Lake Superior on a blue-sky afternoon, Munising Township, Michigan",
    place: "Munising Township, Michigan",
    category: "lake-superior",
    credit: { name: "Charlie Wollborg", url: "https://unsplash.com/@charlie_wollborg" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/green-trees-beside-river-under-blue-sky-during-daytime-ydw5haI9ewU" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "pictured-rocks-teal-overlook",
    src: ph_pictured_rocks_teal_overlook,
    alt: "Teal Lake Superior water seen from a cliff at Pictured Rocks, Munising Township, Michigan",
    caption: "Teal Lake Superior water seen from a cliff at Pictured Rocks, Munising Township, Michigan",
    place: "Pictured Rocks, Munising Township, Michigan",
    category: "lake-superior",
    credit: { name: "Tyler Martoia", url: "https://unsplash.com/@tmart3" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-view-of-a-body-of-water-from-a-cliff-LCU6CsBlSQg" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "grand-island-east-channel-lighthouse",
    src: ph_grand_island_east_channel_lighthouse,
    alt: "Grand Island East Channel Lighthouse on Lake Superior, Munising, Michigan",
    caption: "Grand Island East Channel Lighthouse on Lake Superior, Munising, Michigan",
    place: "East Channel Lighthouse, Munising, Michigan",
    category: "lake-superior",
    credit: { name: "Charlie Wollborg", url: "https://unsplash.com/@charlie_wollborg" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/green-trees-beside-body-of-water-under-blue-sky-during-daytime-1WiASfQU_KA" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "sleeping-bear-dune-hikers",
    src: ph_sleeping_bear_dune_hikers,
    alt: "Hikers on a sandy path through grassy dunes, Sleeping Bear Dunes National Lakeshore, Michigan",
    caption: "Hikers on a sandy path through grassy dunes, Sleeping Bear Dunes National Lakeshore, Michigan",
    place: "Sleeping Bear Dunes National Lakeshore, W Front St, Empire, Michigan",
    category: "trails",
    credit: { name: "Vincent Y @USA", url: "https://unsplash.com/@vincentyuan87" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/hikers-walk-on-a-sandy-path-through-grassy-dunes-010nStocQns" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "sleeping-bear-dunes-walkers",
    src: ph_sleeping_bear_dunes_walkers,
    alt: "Two people walking across the dunes at Sleeping Bear Dunes National Lakeshore, Michigan",
    caption: "Two people walking across the dunes at Sleeping Bear Dunes National Lakeshore, Michigan",
    place: "Sleeping Bear Dunes National Lakeshore, W Front St, Empire, Michigan",
    category: "trails",
    credit: { name: "Vincent Y @USA", url: "https://unsplash.com/@vincentyuan87" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/two-individuals-walk-on-sandy-dunes-overlooking-a-serene-lake-XHkrtXXzT1s" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "sleeping-bear-dunes-trail-pair",
    src: ph_sleeping_bear_dunes_trail_pair,
    alt: "Walkers on the dunes at Sleeping Bear Dunes National Lakeshore, Michigan",
    caption: "Walkers on the dunes at Sleeping Bear Dunes National Lakeshore, Michigan",
    place: "Sleeping Bear Dunes National Lakeshore, W Front St, Empire, Michigan",
    category: "trails",
    credit: { name: "Vincent Y @USA", url: "https://unsplash.com/@vincentyuan87" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/people-walk-on-sand-dunes-overlooking-a-blue-lake-KI5I3rVFdh0" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "marquette-forest-trail",
    src: ph_marquette_forest_trail,
    alt: "Hiker on a wooded trail near Marquette, Michigan",
    caption: "Hiker on a wooded trail near Marquette, Michigan",
    place: "Marquette, Michigan",
    category: "trails",
    credit: { name: "Riley Crawford", url: "https://unsplash.com/@ricrawfo" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-man-walking-down-a-trail-in-the-woods-FqOeBaYfuxc" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "marquette-boardwalk",
    src: ph_marquette_boardwalk,
    alt: "Wooden boardwalk trail through the forest near Marquette, Michigan",
    caption: "Wooden boardwalk trail through the forest near Marquette, Michigan",
    place: "Marquette, Michigan",
    category: "trails",
    credit: { name: "Riley Crawford", url: "https://unsplash.com/@ricrawfo" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-wooden-walkway-in-the-middle-of-a-forest-dpXUpPOFqhg" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "canyon-falls-boardwalk",
    src: ph_canyon_falls_boardwalk,
    alt: "Boardwalk trail through the woods at Canyon Falls, L'Anse Township, Michigan",
    caption: "Boardwalk trail through the woods at Canyon Falls, L'Anse Township, Michigan",
    place: "Canyon Falls, L'Anse Township, Michigan",
    category: "trails",
    credit: { name: "Jonnelle Yankovich", url: "https://unsplash.com/@jey_photography" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-wooden-path-in-the-middle-of-a-forest-lLavODFtzB4" },
    license: UNSPLASH_LICENSE,
  },
  {
    id: "canyon-falls-trail-bridge",
    src: ph_canyon_falls_trail_bridge,
    alt: "Woodland trail leading to a wooden bridge at Canyon Falls, L'Anse Township, Michigan",
    caption: "Woodland trail leading to a wooden bridge at Canyon Falls, L'Anse Township, Michigan",
    place: "Canyon Falls, L'Anse Township, Michigan",
    category: "trails",
    credit: { name: "Jonnelle Yankovich", url: "https://unsplash.com/@jey_photography" },
    source: { name: "Unsplash", url: "https://unsplash.com/photos/a-path-in-the-woods-leading-to-a-wooden-bridge-CT5jaHHC4SA" },
    license: UNSPLASH_LICENSE,
  },
];
// @end-photo-data

export const allPhotos: Photo[] = [...landscapes, ...renderings];
export const photoById = (id: string) => allPhotos.find((p) => p.id === id);
export { UNSPLASH_LICENSE };
