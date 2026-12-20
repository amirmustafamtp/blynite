# Rickshaw Rush product page

English product page: `/products/rickshaw-rush`. Added to the Games collection on `/products` with the existing canonical domain, sitemap, brand header and footer.

## Design direction

The hero follows the rickshaw through an illustrated Rawalpindi bazaar that spans the whole hero. The camera uses the rickshaw’s grid cell to frame the vehicle while the road and pavement extend behind the copy. A dark gradient protects the text on the left on desktop and above the vehicle on phones. The road, wheels and four background layers share the same travel distance. Road signs and lamps pass faster than the shops, rooftops and distant hills. The suspension leans through turns, and the camera responds to mouse movement. The separate panorama and four Google Play screenshots show the game itself.

Palette: Blynite navy `#061B34` in shared navigation; deep teal `#0A3436`, ink `#102C35`, rickshaw yellow `#FFCF4D`, cream `#FFF7E4`, and mint `#8DDCC4` on the game page. Existing Manrope typography stays in place. Copy and section headings align left; only the closing download invitation is centered.

Layout: brand and game headline / layered rickshaw → mission/offline/customization strip → three city stories → illustrated bazaar → gameplay gallery → garage → practical FAQs → support and data controls → download → other games.

Three.js and the vehicle load on demand when the scene enters the viewport. Rendering pauses when the page is hidden or the scene is off screen. A pause button works with a mouse, keyboard or touch. Visitors who prefer reduced motion or lack WebGL 2 see a still frame of the same scene (`ride.webp`).

## Content and asset sources

Verified on December 20, 2026:

- Google Play: https://play.google.com/store/apps/details?id=com.blynite.rickshawrush&hl=en_US&gl=US
- Public title: **Rickshaw Rush: Rawalpindi**. Arcade category. Updated December 19, 2026.
- Live description confirms 17 missions, chai and biryani deliveries, the Metrobus race, Pindi Ki Sair, garage customization, weekly Festival Paint reward, offline missions and English/Urdu/Roman Urdu.
- The official Play icon and screenshots 1–4 are optimized as local WebP assets. Their source URLs are recorded in `product-store-sources.json`.
- The website model in `ride.glb` is a custom 3D interpretation of the original illustrated rickshaw. Its Coach and Rim meshes are separate so the wheels can turn independently of the suspension. The PINDI plate is added in `drive.ts`. The static `ride.webp` is the first rendered frame of the same scene. The streetscape is original website artwork. Each SVG repeats horizontally, and each layer’s data-loop-metres value sets the distance traveled before it repeats. The layers are still when the 3D renderer is inactive.
- Transparent rickshaw: original game asset `assets/art/hero.png`.
- Wordmark: original `rickshaw-rush-logo.png` from the game’s Play Store graphics kit.
- Bazaar panorama: existing `marketing/play-50-approval/source/hero.png` artwork. Used as illustration, separately from the gameplay gallery.
- Ad, purchase, optional online-feature and account-control copy is consistent with the existing owner-supplied December 18 privacy and deletion pages. Those policy pages were not edited.

The nine WebP images total less than 1 MB. The product uses existing privacy and deletion URLs and the verified public support address, support@blynite.com.
