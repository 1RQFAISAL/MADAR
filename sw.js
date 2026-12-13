const CACHE_NAME = "madar-platform-v88";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./assets/madar_logo_sun.png",
  "./assets/madar_logo_eclipse.png",
  "./assets/apple-touch-icon.png",
  "./js/madar_cloud_adapter.js",
  "./js/madar_phonon_studio.js",
  "./js/madar_atmosphere_studio.js",
  "./js/madar_layout_architect.js",
  "./js/madar_socratic_tutor.js",
  "./data/c1_literary_glossary.js",
  "./data/classics_5langs_meta.js",
  "./js/madar_classic_reader.js",
  "./curriculum.js",
  "./data/curriculum_weeks2_4.js",
  "./data/scripts_and_roleplay.js",
  "./data/linguistics_lab.js",
  "./data/reference_suite.js",
  "./data/cultural_library.js",
  "./data/immersion_pack.js",
  "./data/world_91_pack.js",
  "./data/university_pack.js",
  "./data/nca_full_controls.js",
  "./data/energy_tools_pack.js",
  "./data/madar_200_catalog.js",
  "./data/english_c1_bank.js",
  "./data/english_c1_real_engine.js",
  "./data/madar_super36_bank.js",
  "./data/madar_s46_extra.js",
  "./data/madar_600_directory.js",
  "./data/secplus_90_bank.js",
  "./js/srs.js",
  "./js/audio.js",
  "./js/suite.js",
  "./js/lounge.js",
  "./js/pro_suite.js",
  "./js/exclusives.js",
  "./js/world_91.js",
  "./js/nextgen_7.js",
  "./js/energy_tools.js",
  "./js/uni_strict_schedule.js",
  "./js/uni_professor.js",
  "./js/uni_term_drip.js",
  "./js/madar_uni_100.js",
  "./js/madar_lang_100.js",
  "./js/lang_academy.js",
  "./js/uni_powerups.js",
  "./js/nca_encyclopedia.js",
  "./js/university.js",
  "./js/solar_eclipse.js",
  "./js/mobile_widgets.js",
  "./js/madar_os_core.js",
  "./js/madar_eclipse_elite.js",
  "./js/madar_sun_elite.js",
  "./js/madar_super36_engine.js",
  "./js/english_c1_academy.js",
  "./js/app.js",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-First strategy so updates always show immediately!
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (event.request.url.includes("/api/")) return;
  event.respondWith(
    fetch(event.request, { cache: "no-cache" })
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
