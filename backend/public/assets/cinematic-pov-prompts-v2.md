# Art Nexus — POV Cinematic Sequence (Plain Prompts + File Names)
**Concept:** First-person journey of a painter — workshop → first gallery → Paris → London art fair → closing seal.
**Pipeline:** Nano Banana Pro (start-frame stills) → Omni (5–8 s video clips using the still as reference) → ffmpeg concat + 6 fps resample → `./assets/frames/hero/`.
**Total runtime:** 36 seconds → 216 WebP frames at 6 fps.

---

## FILE NAMING — EVERY VISUAL ASSET

Each scene has exactly **2 files**. Name them EXACTLY as below (lowercase, hyphens, no spaces, no underscores). Omni valid durations are 4 / 6 / 8 / 10 s only (no 5 s).

| Scene | Asset 1 — Nano Banana Pro still | Asset 2 — Omni video |
|---|---|---|
| 1 — Workshop | `scene1-workshop-start.jpeg` | `scene1-workshop.mp4` (8 s) |
| 2 — First Gallery | `scene2-gallery-start.jpeg` | `scene2-gallery.mp4` (8 s) |
| 3 — Paris | `scene3-paris-start.jpeg` | `scene3-paris.mp4` (8 s) |
| 4 — London Art Fair | `scene4-london-start.jpeg` | `scene4-london.mp4` (6 s) |
| 5 — Closing Seal | `scene5-seal-start.jpeg` | `scene5-seal.mp4` (6 s) |

**Total: 10 files (5 JPEGs + 5 MP4s).**

---

## GLOBAL CINEMATIC RULES (apply to every scene)

- **Aspect ratio:** 16:9
- **Resolution:** 1280×720
- **FPS:** 24
- **POV:** First-person (except Scene 5 which is overhead macro)
- **Camera:** Steady-cam / dolly only. NEVER handheld walking. Slow push, slow turn, slow orbit. No fast pans (they strobe when scrubbed backward).
- **Color grade:** LOCKED warm amber — 2700–3200 K tungsten highlights, oxblood-tinted black shadows (#0a0503), dense cinematic black (#050505), champagne gold highlights (#D4AF37), metallic gold accent (#C5A059). Same grade across ALL scenes so scrubbing never flickers.
- **Film stock:** Kodak Vision3 500T 5219 emulation for interiors (workshop, gallery, art fair), Kodak Portra 400 for Paris exterior. Fine 35mm grain. Anamorphic horizontal blue-gold flare streaking from gold highlights.
- **Lens consistency:** Treat as one cinematographer's work — consistent warm amber palette, consistent anamorphic flare, consistent depth of field language. No jarring focal length jumps.
- **Atmosphere:** Every scene has faint haze — dust (workshop), mist (Paris), gallery haze (art fair), gold particles (seal). Air is never sterile.
- **Recurring motif:** A single gold brushstroke (color #C5A059) appears in EVERY scene. It is CREATED in Scene 1, HUNG in Scene 2, TRAVELED to Paris in Scene 3, ARRIVED at the London fair in Scene 4, and RETURNED to the Enso seal in Scene 5. The viewer must be able to track this same mark across all five clips.
- **Stitching:** END_STATE of each clip must visually match START_FRAME of the next clip — matched lighting, matched gold grade, similar composition weight — so the ffmpeg concat reads as one seamless 36-second long take.
- **FORBIDDEN:** Hard cuts inside any clip. On-screen text. Logos. Watermarks. Legible signage. Faces in frame. Handheld walking pans. Rapid light flicker. Fast pans. Zoom-ins. Other people in frame (except distant silhouettes). Cold fluorescent light. Blue color casts. Daylight through windows. Modern LED streetlights in cold white.

---

## OMNI END-FRAME STRATEGY

Omni accepts a start frame reference but NOT an end frame. So each scene prompt contains:
1. **START FRAME** — generate with Nano Banana Pro, upload to Omni as the reference.
2. **END STATE** — dense literal prose describing the exact final frame (composition, lighting, color, subject). Omni must land on this.
3. **MOTION SCRIPT** — beat-by-beat timing of the single continuous motion.
4. **HARD CONSTRAINTS** — what NOT to do.

Paste sections 2 + 3 + 4 as the Omni prompt alongside the uploaded start frame.

---

## SCENE 1 — THE WORKSHOP

**File 1 — generate first:** `scene1-workshop-start.jpeg` (Nano Banana Pro still)
**File 2 — generate second:** `scene1-workshop.mp4` (Omni video, 8 seconds, using the JPEG as reference)
**Scroll range:** 0.00 – 0.22 | **Card position:** centered | **POV:** yes
**Narrative beat:** The painter at work — the solitary act of making something out of nothing. Every artist's story starts here, alone, in a small warm studio. The Art Nexus journey begins at this private moment of creation.
**Cinematography:** Anamorphic 40mm, T2.0. Static eye-level POV with a slow tilt-up ~20° over 8 seconds combined with a 12% dolly push-in. No panning. Steady-cam, no handheld sway. Ultra-shallow depth of field at start (brush tip sharp, workshop bokeh), gradually deepens as the camera tilts up so the framed Paris photograph resolves sharp by the final second. Slow rack focus.
**Cinematic reference:** The warm amber intimacy of *Her* (2013) opening interiors crossed with the artisan macro work of *The Tree of Life* workshop sequences. Slow, reverent, near-sacred attention to the act of making.

### START FRAME — Nano Banana Pro prompt (generates `scene1-workshop-start.jpeg`)

> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer is looking down at their own hands holding a fine sable brush, mid-stroke on a large stretched canvas. The brush is loading thick gold oil paint (#C5A059) in a single curved gesture. The canvas fills the lower 60% of frame, its warm off-white linen texture visible. The upper 40% is the painter's dim studio: a brick wall, a single warm tungsten desk lamp casting a soft amber pool of light, jars of golden paint, a cup of brushes, faint dust haze in the air. The painter's hands are visible from the wrist down only — no face, no body above the wrists. Lighting: single warm 2700K tungsten desk lamp raking from the right, gel'd with unbleached paper for soft amber diffusion. Faint ambient warm bounce off the canvas onto the painter's hands. No backlight. 4:1 key-to-fill ratio, chiaroscuro. Kodak Vision3 500T 5219 emulation, fine 35mm grain, anamorphic horizontal blue-gold flare streaking from the gold paint. Color palette: warm amber #b8862f, oxblood shadow #0a0503, ivory canvas #f3ead3, metallic gold paint #C5A059, champagne highlight #D4AF37. Atmosphere: faint dust motes drifting in the lamp's beam. No text, no logo, no other people. Negative: blue tones, cold light, daylight, white modern interior, face, text, watermark, fast motion, handheld camera.

### END STATE — Omni must land on this at second 8

At the end of the 8 seconds, the camera has tilted up ~20° and pushed in 12%. The brush has lifted off the canvas and rests at the lower-right edge, out of focus. The wet gold brushstroke on the canvas now occupies the lower 30%, slightly tilted away. The upper 70% reveals the workshop in soft focus resolving to sharp: a tall window on the left letting in faint warm evening amber (NOT daylight — warm amber, like sunset through curtains), brick wall, shelves with paint jars catching gold light, and — most importantly — a small framed photograph or postcard on the wall showing a distant Paris/London city skyline silhouette, glowing faintly gold. The photograph sits precisely at the upper-left rule-of-thirds intersection. Lighting: same 2700K desk lamp from the right, plus a warm evening amber window glow from the left as a secondary 2200K fill. 3:1 ratio — slightly opened up as the workshop reveals itself. Color palette: deep amber shadow #2a1f0c, gold brushstroke highlight #D4AF37, ivory canvas #f3ead3, faint champagne window glow #b8862f, framed photograph gold #C5A059. Atmosphere: dust motes still drifting; the air now feels anticipatory — the painter has paused, looking up at the photograph of a distant city. No people, no text, no logo.

### MOTION SCRIPT

- **0.0 s:** Start frame exactly — brush mid-stroke on canvas, hands in foreground, sharp focus on brush tip.
- **2.5 s:** Brush completes its single slow gold arc and lifts off the canvas. Camera begins imperceptible tilt-up.
- **4.5 s:** Brush lowers out of frame to the lower-right. Camera tilt-up continues, slow 12% dolly push begins. The wet gold stroke catches light as the camera moves.
- **6.5 s:** Workshop environment reveals: brick wall, lamp, jars, warm window glow. The framed Paris photograph drifts toward the upper-left third. Rack focus begins pulling from foreground to the photograph.
- **8.0 s:** Camera settles. Photograph is now framed sharp at upper-left third. Gold brushstroke glints lower-right. Hold.

### HARD CONSTRAINTS

- Single continuous take — no cuts, no dissolves.
- Camera: slow tilt-up + 12% dolly push only. No pan, no zoom, no handheld sway.
- Only hands and forearms visible — no face, no body above the wrists.
- The gold paint stroke is the only fully saturated color in the frame — everything else is muted amber/sepia.
- Lighting stays at 2700K throughout — no flicker, no light changes.
- The framed city photograph must be small and subtle — a seed, not a billboard. No readable text on it.
- No on-screen text, no logos, no captions, no people other than the POV hands.

### VISUAL SIGNATURE

The gold brushstroke is BORN here — the first mark, the genesis of the journey.

### MATCH TO NEXT SCENE

The framed city photograph becomes the literal doorway the viewer steps through in Scene 2 — visual rhyme: a small framed rectangle on a wall becomes a large doorway in a wall.

---

## SCENE 2 — THE FIRST GALLERY

**File 1 — generate first:** `scene2-gallery-start.jpeg` (Nano Banana Pro still)
**File 2 — generate second:** `scene2-gallery.mp4` (Omni video, 8 seconds, using the JPEG as reference)
**Scroll range:** 0.22 – 0.48 | **Card position:** shifts right (text on left) | **POV:** yes
**Narrative beat:** The threshold. The work leaves the private studio and enters its first public exhibition. This is what Art Nexus makes happen — the crossing from private practice to public recognition. The five services (branding, photography, biography, exhibition management, representation) are the invisible scaffolding that makes this crossing possible.
**Cinematography:** Anamorphic 35mm, T2.8. Slow steady-cam push forward ~30% over 8 seconds + slight tilt-down at the end to reveal the viewer's shoes arriving. No panning. Stabilized — no footstep bob. Medium depth of field: foreground doorframe soft, gallery hall and gold painting sharp.
**Cinematic reference:** The reverent gallery pushes of *Russian Ark* (2002) — one long steady glide through a hall — combined with the warm threshold photography of *Stalker* (1979). The painting glows like an altarpiece.

### START FRAME — Nano Banana Pro prompt (generates `scene2-gallery-start.jpeg`)

> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer stands at the threshold of a warm dimly-lit gallery, looking forward through an open doorway. The doorway is dark wood, slightly off-center to the right. Beyond the doorway: a long gallery hall with polished concrete floor catching warm amber light, white walls lit warm (not cold), and a single large painting hanging at the far end — the same gold brushstroke from Scene 1, now framed and glowing faintly. The viewer's left hand is visible at the lower-left edge of frame, resting on the doorframe, about to step through. Lighting: warm 2700K gallery tungsten light spilling from beyond the threshold, raking across the polished floor. No fill — the foreground (viewer's side) is in deep shadow. The gallery light acts as a soft backlight rimming the doorframe edges. 5:1 key-to-fill ratio — high contrast threshold, the gallery glows like an altar. Kodak Vision3 500T 5219 emulation, fine 35mm grain, anamorphic horizontal blue-gold flare from the gallery light. Color palette: deep shadow foreground #0a0503, warm amber gallery #b8862f, champagne floor reflection #D4AF37, dark wood doorframe #2a1a0c, gold painting glow #C5A059. Atmosphere: faint gallery haze — the air is calm, reverent. No face, no text, no logo, no other people. Negative: blue tones, cold fluorescent, daylight, white modern walls, face, text, watermark, modern signage, handheld motion.

### END STATE — Omni must land on this at second 8

At the end of the 8 seconds, the viewer has stepped forward through the doorway and now stands INSIDE the gallery, halfway down the hall. Camera has pushed forward ~30% and tilted down slightly to show the viewer's own shoes catching warm gallery light at the bottom edge of frame. The large gold painting at the far end is now clearly visible — it is the SAME gold brushstroke from Scene 1, framed, hanging on the dark gallery wall, glowing. The painting sits centered at the upper rule-of-thirds. Two faint gold spotlights illuminate it from above. The hall recedes behind the viewer into warm shadow. Lighting: two 2700K gallery spotlights on the painting from above; warm amber gallery fill bouncing off walls and floor; the hall behind the viewer falls into deep oxblood shadow. 3:1 ratio — the painting glows brightest, the hall supports it. Color palette: gold painting glow #D4AF37, warm amber walls #b8862f, polished concrete floor with gold reflection #2a1f0c, dark shadow periphery #0a0503, shoe leather warm brown #3a2a18. Atmosphere: the air is hushed, almost sacred. The viewer has arrived. They are standing still, looking at their own work on a wall for the first time. No people, no text, no logo.

### MOTION SCRIPT

- **0.0 s:** Start frame — viewer at threshold, hand on doorframe, gold painting glowing far ahead.
- **1.5 s:** Hand lifts off the doorframe and moves out of frame to the left. Camera begins slow steady-cam push forward through the doorway.
- **4.0 s:** Camera continues forward down the hall. Polished floor catches the viewer's moving reflection and the warm gallery light stripe. The gold painting grows slowly larger.
- **6.0 s:** Camera arrives mid-hall. Gold painting now centered at upper-third. Camera begins slight tilt-down.
- **7.0 s:** Viewer's shoes enter frame at the bottom edge. The viewer has stopped walking. They are standing still, looking.
- **8.0 s:** Camera settles. Hold on the painting. The gold brushstroke glows. The viewer is grounded.

### HARD CONSTRAINTS

- Single continuous take — no cuts, no dissolves.
- Camera: slow steady-cam push forward + slight tilt-down at the end. No panning, no handheld sway, no zoom.
- Only the viewer's hand (start) and shoes (end) appear — no full body, no face.
- No other people in the gallery — private preview hour.
- The gold painting on the wall must read as the SAME gold brushstroke from Scene 1 — visual continuity of the "art".
- No on-screen text, no logos, no modern signage.
- Lighting constant at 2700K warm gallery — no flicker, no light changes.
- The polished floor MUST catch gold reflections — this is the scene's visual signature.

### VISUAL SIGNATURE

The gold brushstroke now HANGS ON A WALL for the first time — it has crossed from private to public. The polished floor catching gold reflection is the scene's signature image.

### MATCH TO NEXT SCENE

The gold painting remains the anchor. In Scene 3, the SAME painting is now hanging in a Parisian gallery window — the viewer has traveled internationally to find it.

---

## SCENE 3 — PARIS

**File 1 — generate first:** `scene3-paris-start.jpeg` (Nano Banana Pro still)
**File 2 — generate second:** `scene3-paris.mp4` (Omni video, 8 seconds, using the JPEG as reference)
**Scroll range:** 0.48 – 0.72 | **Card position:** shifts left (text on right) | **POV:** yes
**Narrative beat:** International recognition begins. The same painting that hung in the small first gallery now hangs in a Parisian gallery window. The viewer walks the rue at night, sees their work abroad for the first time. The four-phase methodology (Audit, Legal & Branding, Global Execution, Scaling) is what got them here.
**Cinematography:** Anamorphic 50mm, T1.8 — very shallow for romantic street isolation. Slow steady-cam push forward across the street, ~40% push over 8 seconds. No panning. Stabilized — no walking bob. Depth of field starts shallow (cobblestones sharp, gallery soft), gradually deepens as the viewer approaches the window so the painting resolves sharp by the end.
**Cinematic reference:** The rainy Paris-at-night romanticism of *Midnight in Paris* (2011) opening, crossed with the POV intimacy of *Russian Ark* gallery sequences. Wet cobblestones, warm streetlamps, a glowing window — the viewer is a stranger in a beautiful city finding their own work.

### START FRAME — Nano Banana Pro prompt (generates `scene3-paris-start.jpeg`)

> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer stands on a wet cobblestone Parisian street at night, looking at the warmly-lit storefront window of a small art gallery across the street. The gallery facade is classic Haussmann — cream stone, tall narrow window, faint gold lettering on the glass (OUT OF FOCUS and unreadable — do not render legible text). Through the window, the SAME gold abstract painting from Scene 2 hangs on the gallery's back wall, lit by a warm spotlight. The wet cobblestones in the foreground reflect the gallery's warm amber glow and the faint champagne glow of Parisian streetlamps. A faint mist in the air. Lighting: warm 2700K gallery window light spilling across the wet street as the dominant key; warm 2200K sodium-style Parisian streetlamp glow from the upper-left as a soft romantic fill. No backlight. 3:1 key-to-fill ratio — the gallery glows as a warm beacon on a dark street. Kodak Portra 400 emulation, fine 35mm grain, anamorphic horizontal blue-gold flare from the gallery window. Color palette: champagne streetlamp glow #D4AF37, warm amber gallery window #b8862f, wet cobblestone reflections of gold #2a1f0c, deep night shadow #050505, gold painting glow #C5A059. Atmosphere: faint mist drifting through warm streetlamp light; wet cobblestones mirror the gallery glow. Paris reads through atmosphere, not landmarks — no Eiffel Tower, no obvious signage. No face, no text, no logo, no other people. Negative: daylight, blue tones, cold LED streetlights, Eiffel Tower, modern storefronts, legible text, face, watermark, crowds, cars, handheld motion.

### END STATE — Omni must land on this at second 8

At the end of the 8 seconds, the viewer has stepped forward across the street and now stands directly in front of the gallery window, looking through the glass. Camera has pushed forward ~40% and is nearly flush with the glass. The gold painting inside is now large and centered, glowing, clearly the SAME brushstroke from Scenes 1 and 2. The viewer's breath fogs the lower edge of the window slightly — a small human detail. The gallery interior is visible in soft focus behind the painting: a deep warm amber room, polished wood floor, a single chair. Composition: the painting fills the middle 60% of the frame, the window frame forms a thin gold border around it, the breath fog is at the bottom edge. Lighting: warm 2700K gallery spot on the painting from inside the window; faint warm streetlamp glow at the upper corners of the frame only; the street is now mostly out of frame behind the viewer. 2:1 ratio — softer and more intimate as the viewer arrives at the glass. Color palette: gold painting glow #D4AF37, deep amber gallery interior #2a1f0c, dark window frame #0a0503, breath fog soft white #e8d8b8, faint champagne streetlamp glow at corners #b8862f. Atmosphere: the breath fog is the human anchor — the viewer is alive, present, looking at their own work in a foreign city. The moment is quiet and disbelieving. No people, no readable text, no logo.

### MOTION SCRIPT

- **0.0 s:** Start frame — viewer on wet cobblestones, gallery facade glowing across the street, gold painting visible in the window.
- **2.0 s:** Camera begins slow steady-cam push forward, crossing the street toward the gallery. Wet cobblestones pass underfoot in the lower frame, their gold reflections shimmering.
- **4.5 s:** Camera continues forward. The gallery window grows larger. The gold painting inside becomes clearer. Reflections in the wet street fade as the viewer approaches the glass.
- **6.5 s:** Camera arrives at the window. The gold painting now fills the center of frame. A small breath fog appears at the lower edge of the glass.
- **8.0 s:** Camera settles. Hold on the painting through the glass. The gold brushstroke glows. The breath fog lingers.

### HARD CONSTRAINTS

- Single continuous take — no cuts, no dissolves.
- Camera: slow steady-cam push forward only. No panning, no handheld sway, no zoom.
- The gold painting in the window must read as the SAME gold brushstroke from Scenes 1 and 2.
- Paris must read through ATMOSPHERE only — cobblestones, Haussmann facade, warm streetlamps, mist. NO Eiffel Tower. NO "Paris" sign. NO recognizable landmarks. NO legible text.
- No people in frame. No face. No readable text anywhere (gallery name must be out of focus or abstracted).
- No on-screen logos.
- Lighting: 2700K warm gallery + 2200K warm streetlamp. NO cold LED, NO daylight. No flicker.
- The wet cobblestones MUST reflect gold — this is the scene's visual signature.
- The breath fog at the end is a non-negotiable human detail — it is what makes the POV feel lived-in.

### VISUAL SIGNATURE

Wet cobblestones mirroring gold light — the romantic visual signature of Paris at night. The gold brushstroke is now INTERNATIONAL.

### MATCH TO NEXT SCENE

The gold painting remains the anchor. In Scene 4, the SAME painting hangs in a London art fair booth — among many other booths, but theirs is the one glowing.

---

## SCENE 4 — LONDON ART FAIR

**File 1 — generate first:** `scene4-london-start.jpeg` (Nano Banana Pro still)
**File 2 — generate second:** `scene4-london.mp4` (Omni video, 6 seconds, using the JPEG as reference)
**Scroll range:** 0.72 – 0.88 | **Card position:** centered | **POV:** yes
**Narrative beat:** The zenith. The painter is now at a major international art fair — Frieze-scale. The same painting hangs among dozens of others, but theirs is the one glowing. The comparison scene lives here: "Traditional galleries keep you in one local room. Art Nexus puts you in the international room."
**Cinematography:** Anamorphic 24mm wide, T4.0 — deeper depth of field to capture the cavernous hall. Slow steady-cam push forward down the central aisle, ~50% push over 6 seconds + slight tilt-up at the end to meet the painting at eye level. No panning. Deeper depth of field — the hall is cavernous and the perspective is the point. Foreground and background both legible. Steady-cam dolly, perfect forward glide.
**Cinematic reference:** The cathedral chiaroscuro of *Stalker* (1979) — one warm point of focus in a vast dark space — crossed with the one-point perspective of *The Shining* (1980) hotel corridors, but warmer, more reverent. The fair hall is a cathedral of art.

### START FRAME — Nano Banana Pro prompt (generates `scene4-london-start.jpeg`)

> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer stands at the entrance of a vast high-ceilinged international art fair hall at evening. The hall is cavernous — exposed black industrial ceiling, polished concrete floor, rows of white gallery booths receding in one-point perspective to a dark back wall. Most booths are dim, but ONE booth — centered, roughly 30 meters away — is warmly lit with a gold spotlight. In that booth, the SAME gold abstract painting from previous scenes hangs, glowing. The viewer's hands are at their sides, slightly visible at the lower edge of frame (no face). The hall is empty of other people — private preview hour. Lighting: warm 2700K gold spotlight ONLY on the gold-painting booth; everything else is in deep shadow. Faint amber fill bouncing off the polished floor — barely enough to read the other booths as silhouettes. No backlight. 6:1 ratio — extreme chiaroscuro. The gold booth is a warm altar in a dark cathedral. Kodak Vision3 500T 5219 emulation, fine 35mm grain, anamorphic horizontal blue-gold flare from the distant gold booth. Color palette: gold booth glow #D4AF37, polished concrete floor with gold reflection #2a1f0c, black industrial ceiling #050505, dim white booth silhouettes #1a1a1a, gold painting glow #C5A059. Atmosphere: cavernous, hushed, cathedral-like. Faint atmosphere haze. The fair is empty — it is the private preview hour before the vernissage. The viewer is alone with their destiny. No text, no logo, no other people. Negative: daylight, blue tones, cold fluorescent, crowded hall, legible booth signage, modern LED light, face, watermark, handheld motion, recognizable fair branding, Frieze logo.

### END STATE — Omni must land on this at second 6

At the end of the 6 seconds, the viewer has walked slowly forward through the hall and now stands directly in front of the gold-painting booth. Camera has pushed forward ~50% and tilted up slightly. The gold painting now hangs centered at eye level, large, glowing — clearly the same brushstroke as all previous scenes. The booth's white walls catch warm gold light. Behind the painting, the booth recedes into shadow. The viewer's perspective is intimate — close enough to see the canvas texture. The rest of the fair hall is out of frame behind the viewer. Composition: the painting fills the center 65% of the frame, rule-of-thirds, glowing. The booth frame forms a subtle architectural border. Lighting: 2700K gold spot on the painting from above; warm amber fill on the booth walls; deep shadow beyond the booth. 3:1 ratio — the painting glows, the booth supports it. Color palette: gold painting #D4AF37, warm white booth walls #e8d8b8, deep shadow periphery #0a0503, canvas texture ivory #f3ead3, gold spot beam #C5A059. Atmosphere: the cavernous hall has fallen away. The viewer is now intimate with the work — close enough to touch it. The fair does not exist anymore. Only the painting. No people, no readable text, no logo.

### MOTION SCRIPT

- **0.0 s:** Start frame — viewer at hall entrance, gold booth glowing 30m ahead in one-point perspective.
- **1.5 s:** Camera begins slow steady-cam push forward down the central aisle. The polished floor reflects the distant gold glow. Other booths pass peripherally in shadow.
- **3.5 s:** Camera continues forward. The gold booth grows larger. The viewer's hands at the lower edge move slightly with the walk.
- **4.5 s:** Camera arrives at the booth. The gold painting now fills the center of frame. Camera begins slight tilt-up to meet the painting at eye level.
- **6.0 s:** Camera settles. Hold on the painting. The gold brushstroke glows. The viewer is still.

### HARD CONSTRAINTS

- Single continuous take — no cuts, no dissolves.
- Camera: slow steady-cam push forward + slight tilt-up at the end. No panning, no handheld sway, no zoom.
- The gold painting in the booth must read as the SAME gold brushstroke from all previous scenes — this is the visual anchor of the entire sequence.
- The art fair must read through ARCHITECTURE only — cavernous hall, booths, polished floor. NOT through text, signage, crowds, or branding. No "Frieze" sign. No booth names. No legible text.
- The hall must be EMPTY of other people. Private preview hour. No face, no body.
- No on-screen logos.
- Lighting: 2700K warm gold on the painting booth ONLY; everything else deep shadow + faint amber. No flicker, no light changes.
- The polished floor MUST catch the distant gold glow — signature visual.

### VISUAL SIGNATURE

Cathedral chiaroscuro — one warm gold booth glowing in a vast dark hall. The polished floor mirroring gold. The gold brushstroke is now ARRIVED at the international zenith.

### MATCH TO NEXT SCENE

The gold painting closes the journey. In Scene 5, the brushstroke returns to its essential form — the Enso — and becomes the brand seal.

---

## SCENE 5 — THE CLOSING SEAL

**File 1 — generate first:** `scene5-seal-start.jpeg` (Nano Banana Pro still)
**File 2 — generate second:** `scene5-seal.mp4` (Omni video, 6 seconds, using the JPEG as reference)
**Scroll range:** 0.88 – 1.00 | **Card position:** centered, fades to black as the glassmorphism form reveals | **POV:** NO (overhead macro)
**Narrative beat:** The journey completes. The gold brushstroke that began in the workshop — that single private act of making — has traveled through galleries, across Paris, to a London art fair. Now it returns to its essential form: the Enso circle, the brand seal. The viewer fades to black and the application form fades in. The journey is theirs to begin.
**Cinematography:** Macro 100mm, T2.8 — shallow but enough to hold the disc sharp at the end. Locked focus on the Enso circle / disc throughout. Camera is STATIC — no motion, no pan, no zoom, no push. This is a contemplative overhead macro hold. The only scene in the sequence that is NOT POV. Centered composition throughout. The Enso/disc fills the middle 40% of the frame at the end. Locked-off tripod.
**Cinematic reference:** The contemplative macro photography of *Baraka* (1992) — a single held shot of a sacred mark — crossed with the slow fade-to-symbol language of *The Tree of Life* (2011) closing. The Enso is the Zen Buddhist symbol of enlightenment; this scene treats it with that reverence.

### START FRAME — Nano Banana Pro prompt (generates `scene5-seal-start.jpeg`)

> Cinematic photoreal overhead macro still, 16:9, 1280×720. NOT POV — this is a top-down overhead macro. The completed gold Enso brushstroke circle from earlier scenes rests on an infinite polished black marble surface, centered. The 15° gap at top-right is still open. The brushstroke is raised and catching warm light. Faint gold particle mist drifts above the circle. Lighting: single overhead 2700K tungsten gallery spot, raking slightly to catch the raised brushstroke ridges. No fill, no backlight. 4:1 ratio — the brushstroke glows against black. Ultra-shallow depth of field (f/2.8). Kodak Vision3 500T 5219 emulation, fine 35mm grain, anamorphic horizontal blue-gold flare from the gold. Color palette: metallic gold brushstroke #C5A059, champagne highlight on ridges #D4AF37, polished black marble #050505, oxblood marble shadow #0a0503, gold particle mist #b8862f. Atmosphere: faint gold particles drifting. The air is still, reverent, near-sacred. The Enso is the brand mark in its purest form. No text, no logo, no people, no hands. Negative: blue tones, cold light, white walls, text, watermark, face, hand, brushstroke texture after seal closes, fast motion, handheld motion.

### END STATE — Omni must land on this at second 6

At the end of the 6 seconds, the Enso's 15° gap has slowly closed and the circle has filled in to become a SOLID gold disc (#C5A059), perfectly centered. The disc is dimming — about 70% of it remains lit, the remaining 30% falling into pure black (#050505). A soft warm gold halo lingers around the disc. The marble surface has dissolved — there is no floor, no horizon, no frame edge visible. Just the solid gold disc floating in pure black void, dimming toward black. Composition: centered, the disc fills the middle 40% of the frame. Lighting: the disc is SELF-LUMINOUS — no external light source. A soft warm gold halo radiates from it. No fill, no backlight. The disc is the only light source — it illuminates itself. Color palette: metallic gold disc #C5A059, champagne halo #D4AF37, dimming edge transitioning through deep amber to black #2a1f0c → #0a0503, pure black void #050505. Atmosphere: the marble has dissolved. There is no environment — only the disc, dimming, in the void. The journey has returned to its essential mark. No people, no text, no logo. No brushstroke texture should remain once the disc is solid — the disc is smooth and metallic. No marble surface, no floor, no horizon, no frame edges visible in the final frame.

### MOTION SCRIPT

- **0.0 s:** Start frame — Enso circle on black marble, gap open, gold particle mist.
- **2.0 s:** The 15° gap slowly closes — the brushstroke completes the circle. Particle mist dissipates. Camera holds perfectly static.
- **3.5 s:** The brushstroke texture smooths out — the circle fills in to become a solid gold disc. The marble surface slowly dissolves into pure black void.
- **5.0 s:** The disc begins to dim from full bright gold. About 30% of the disc's edge fades toward black. A soft warm halo forms around the disc.
- **6.0 s:** Camera holds. The disc settles at ~70% lit. The halo lingers. The frame is now nearly pure black with a dimming gold disc.

### HARD CONSTRAINTS

- Single continuous take — no cuts, no dissolves.
- Camera is STATIC — no motion, no pan, no zoom, no push. This is a contemplative overhead macro hold.
- This scene is NOT POV — it shifts to an overhead macro perspective (the only non-POV scene).
- The transition from Enso (brushstroke texture) to solid disc (smooth) must be slow and continuous — no sudden change.
- The dimming must be continuous and even — no flicker, no strobe.
- The final frame must be close to pure black so the HTML can fade in the glassmorphism form seamlessly.
- No on-screen text, no logos, no people, no hands.
- No brushstroke texture should remain once the disc is solid — the disc is smooth and metallic.
- The marble surface must dissolve completely by the end — no floor, no horizon, no frame edges visible in the final frame.

### VISUAL SIGNATURE

The gold brushstroke returns to its essential form — the Enso — and closes into the brand seal. The journey is complete. The disc dimming to 70% in pure black void is the final image of the sequence.

### MATCH TO NEXT SCENE

Ends near pure black. The HTML fades in the glassmorphism application form over the static dark frame — the disc's halo becomes the form's gold border, visually rhyming the brand seal with the form's container.

---

## SCENE-BY-SCENE CONTINUITY MAP (the gold brushstroke thread)

| Scene | Where the gold brushstroke lives | What happens to it |
|---|---|---|
| 1 — Workshop | On the canvas, being painted | Created — first stroke |
| 2 — First Gallery | Hanging on the far wall | Hung — first exhibition |
| 3 — Paris | In the gallery window | Traveled internationally |
| 4 — London Art Fair | In the gold-lit booth | Arrived at the zenith |
| 5 — Closing Seal | Returns to the Enso form | Becomes the brand seal |

The gold brushstroke is the through-line. It appears in every scene. By Scene 5 it returns to its essential form — the Enso — and closes into the brand mark. This is the narrative spine of the entire sequence.

---

## DELIVERABLE CHECKLIST

For each of the 5 scenes, you generate exactly 2 files (10 files total):

- [ ] `scene1-workshop-start.jpeg` — Nano Banana Pro still (Scene 1 START FRAME prompt)
- [ ] `scene1-workshop.mp4` — Omni video, 8 seconds (Scene 1 END STATE + MOTION SCRIPT + HARD CONSTRAINTS, using the JPEG as start-frame reference)
- [ ] `scene2-gallery-start.jpeg` — Nano Banana Pro still (Scene 2 START FRAME prompt)
- [ ] `scene2-gallery.mp4` — Omni video, 8 seconds (Scene 2 END STATE + MOTION SCRIPT + HARD CONSTRAINTS)
- [ ] `scene3-paris-start.jpeg` — Nano Banana Pro still (Scene 3 START FRAME prompt)
- [ ] `scene3-paris.mp4` — Omni video, 8 seconds (Scene 3 END STATE + MOTION SCRIPT + HARD CONSTRAINTS)
- [ ] `scene4-london-start.jpeg` — Nano Banana Pro still (Scene 4 START FRAME prompt)
- [ ] `scene4-london.mp4` — Omni video, 6 seconds (Scene 4 END STATE + MOTION SCRIPT + HARD CONSTRAINTS)
- [ ] `scene5-seal-start.jpeg` — Nano Banana Pro still (Scene 5 START FRAME prompt)
- [ ] `scene5-seal.mp4` — Omni video, 6 seconds (Scene 5 END STATE + MOTION SCRIPT + HARD CONSTRAINTS)

Per-clip verification:
- [ ] Each clip's start frame visibly matches its Nano Banana Pro still
- [ ] Each clip's end state visibly sets up the next clip's start (matched lighting, matched gold grade, matched composition weight)
- [ ] The gold brushstroke appears in every scene (visual continuity thread)

Stitch + wire:
- [ ] Copy the 5 MP4s to `E:/Art-Nexus-website/assets/clips/`
- [ ] Run the ffmpeg stitch (see STITCHING RECIPE below) → `assets/frames/hero/0001.webp` ... `0216.webp`
- [ ] Update `app-en.js`: `FRAMES_BASE_URL: "./assets/frames/hero/"`, `FRAME_COUNT: 216`
- [ ] Reload `index-en.html`

---

## STITCHING RECIPE

```bash
# 1. Place all 5 MP4s in E:/Art-Nexus-website/assets/clips/
# 2. Build the concat list
printf "file 'scene1-workshop.mp4'\nfile 'scene2-gallery.mp4'\nfile 'scene3-paris.mp4'\nfile 'scene4-london.mp4'\nfile 'scene5-seal.mp4'\n" > assets/clips/list.txt

# 3. Concat + resample to 6 fps + scale + export WebP
mkdir -p assets/frames/hero
ffmpeg -y -f concat -safe 0 -i assets/clips/list.txt \
  -vf "fps=6,scale=1280:720" \
  -c:v libwebp -q:v 80 \
  assets/frames/hero/%04d.webp

# 4. Verify frame count
ls assets/frames/hero/ | wc -l
# Expected: 216 frames (36s × 6fps)
```

### Update app-en.js
```js
const CONFIG = {
  FRAMES_BASE_URL: "./assets/frames/hero/",
  FRAME_COUNT: 216,    // 36s × 6fps — match your actual count
  FRAME_PAD: 4,
  FRAME_EXT: ".webp",
  // ...
};
```
