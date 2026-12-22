# Art Nexus — POV Cinematic Sequence (Rewrite)
**Concept:** First-person journey of a painter — from workshop to international recognition.
**Pipeline:** Nano Banana Pro (start frame stills) → Omni (clips, start-frame reference only) → ffmpeg concat + 6 fps resample → `./assets/frames/hero/`
**Omni valid durations:** 4 / 6 / 8 / 10 seconds only (no 5 s option).
**Per-scene durations:** Scene 1 = 8 s, Scene 2 = 8 s, Scene 3 = 8 s, Scene 4 = 6 s, Scene 5 = 6 s.
**Total runtime:** 36 s → 216 frames at 6 fps. Set `FRAME_COUNT: 216` in app-en.js (full coverage).

---

## GLOBAL SPECIFICATIONS (apply to every scene)

| Spec | Value |
|---|---|
| Aspect ratio | 16:9 |
| Resolution | 1280×720 (matches your existing Omni outputs) |
| FPS | 24 fps source → resampled to 6 fps for scrubbing |
| Duration per clip | 5–8 s (within Omni's limit) |
| POV | First-person, eye-line of the painter |
| Camera | Steady-cam / floating — NEVER handheld walking. Slow push, slow turn, slow orbit only. |
| Color grade | Locked warm gallery grade: 2700–3200 K tungsten, amber + champagne gold highlights, dense blacks (#050505). Applied identically across ALL scenes so scrubbing never flickers. |
| Film stock | Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare on gold highlights |
| Recurring motif | A single warm gold light source (a lamp, a window glow, gallery spot) appears in every scene — the brand's "thread." |
| Letterboxing | None |
| On-screen text | None (text strobes on scrub) |
| Logos | None |
| People on camera | Hands + forearms only in POV. No faces. No other people in frame except as distant silhouettes. |
| Cuts | None inside a clip. Each clip = ONE continuous shot. |
| End-state handoff | The END STATE of each clip must visually match the START FRAME of the next clip (same lighting, same gold grade, similar composition weight) so the ffmpeg stitch plays as one shot. |

## OMNI END-FRAME STRATEGY
Omni accepts a start frame but not an end frame. So for each clip:
1. Generate the **start frame** with Nano Banana Pro, upload it to Omni as the reference.
2. The prompt contains an **END STATE** section — 2–3 dense paragraphs literally describing the final frame (camera position, subject position, lighting, color, composition). Omni must land on this.
3. The prompt contains a **MOTION SCRIPT** — a beat-by-beat timeline of the single continuous motion between start and end.
4. The prompt contains **HARD CONSTRAINTS** — what NOT to do.

---

## SCENE 1 — THE WORKSHOP (Hero)
**Scroll range:** 0.00 → 0.22
**Card position:** centered
**Narrative beat:** The painter at work. This is where every artist starts — alone, in a small warm studio, making something out of nothing. The Art Nexus journey begins here.
**Omni duration:** 8 seconds

### START FRAME — Nano Banana Pro prompt
> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer is looking down at their own hands holding a fine sable brush, mid-stroke on a large stretched canvas. The brush is loading thick gold oil paint onto the canvas in a single curved gesture. The canvas fills the lower 60% of the frame, its warm off-white linen texture visible. The upper 40% is the painter's dim studio: a brick wall, a single warm tungsten desk lamp casting a soft amber pool of light, jars of golden paint, a cup of brushes, faint dust haze in the air. The painter's hands are visible from the wrist down — no face, no body above the wrists. Warm 2700 K tungsten light raking from the right. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare streaking horizontally from the gold paint. No text, no logo, no other people. Negative: blue tones, cold light, daylight, white modern interior, face, text, watermark, fast motion.

### END STATE (final frame Omni must land on)
At the end of the 8 seconds, the camera has slowly tilted UP and pushed FORWARD about 15%. The brush has left the canvas and is now resting at the lower-right edge of frame, out of focus. The canvas, still wet with the gold brushstroke, now occupies the lower 30% of the frame, tilted slightly away. The upper 70% reveals the workshop in soft focus: a tall window on the left letting in a faint warm evening glow (NOT daylight — warm amber, like sunset through curtains), the brick wall, shelves with paint jars catching gold light, and — most importantly — a small framed photograph or postcard on the wall showing a distant city skyline (Paris or London silhouette), barely visible, glowing faintly gold. This photograph is the visual "seed" of the journey. Composition: rule of thirds, the photograph sits at the upper-left third intersection. Lighting: same warm 2700 K tungsten lamp from the right; the window glow adds a secondary warm fill from the left. Color: deep amber shadows, gold highlights, off-white canvas. No people, no text, no logo.

### MOTION SCRIPT (beat-by-beat)
- **0.0 s:** Start frame exactly. Brush mid-stroke on canvas, hands in foreground.
- **0.0 – 3.0 s:** The brush completes its gold stroke — one slow, continuous arc — and lifts off the canvas. Camera begins a slow tilt UP, almost imperceptible.
- **3.0 – 5.0 s:** Brush lowers out of frame to the lower-right. Camera continues tilting up AND begins a slow push FORWARD (~10% over these 2 seconds). The wet gold stroke on the canvas catches the light as the camera moves.
- **5.0 – 7.0 s:** The workshop reveals itself: brick wall, lamp, jars, the warm window glow. Camera push continues. The small framed city photograph on the wall becomes visible and slowly drifts toward the rule-of-thirds intersection at upper-left.
- **7.0 – 8.0 s:** Camera settles. The photograph is now clearly framed upper-left. The gold brushstroke on the canvas glints in the lower-right. Hold for the final beat.

### HARD CONSTRAINTS
- Single continuous take. NO cuts, NO dissolves.
- Camera motion is ONLY a slow tilt-up + slow push-forward. No panning, no handheld sway, no zoom.
- The painter's face NEVER enters frame. Only hands and forearms.
- No on-screen text, no logos, no captions.
- Lighting must remain warm 2700 K throughout — no flicker, no light changes.
- The gold paint stroke is the ONLY saturated color; everything else is muted amber/sepia.
- The framed city photograph must be small and subtle — a seed, not a billboard.

### JSON spec
```json
{
  "scene_id": 1,
  "name": "The Workshop",
  "scroll_range": [0.00, 0.22],
  "card_position": "centered",
  "duration_sec": 8,
  "fps": 24,
  "aspect_ratio": "16:9",
  "resolution": [1280, 720],
  "pov": true,
  "start_frame": {
    "composition": "POV down at hands + brush on canvas, studio background upper",
    "lighting": "2700K tungsten lamp right side, warm amber",
    "color": "gold paint stroke, off-white canvas, amber shadows",
    "camera": "eye-level POV, slight downward tilt, static",
    "subject": "hands + sable brush + gold paint mid-stroke"
  },
  "end_state": {
    "composition": "camera tilted up, canvas lower 30%, workshop revealed upper 70%, small framed city photo upper-left third",
    "lighting": "same 2700K + warm window fill left",
    "color": "deep amber, gold highlights, off-white canvas",
    "camera": "tilted up ~20deg, pushed forward ~15%",
    "subject": "workshop interior + framed city photograph seed"
  },
  "motion": "tilt-up + push-forward, brush lifts and exits, photograph reveals",
  "match_to_next": "the framed city photo becomes the literal doorway we step through in Scene 2"
}
```

---

## SCENE 2 — THE FIRST GALLERY (Services)
**Scroll range:** 0.22 → 0.48
**Card position:** shifts right (text on left)
**Narrative beat:** The threshold. The work leaves the studio and enters its first gallery. This is what Art Nexus makes happen — the moment the painter crosses from private practice into public exhibition. The five services (branding, photography, biography, exhibition management, representation) are all the invisible scaffolding that makes this crossing possible.
**Omni duration:** 8 seconds

### START FRAME — Nano Banana Pro prompt
> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer stands at the threshold of a warm, dimly-lit gallery space, looking forward through an open doorway. The doorway is framed in dark wood, slightly off-center to the right. Beyond the doorway: a long gallery hall with polished concrete floor catching warm amber light, white walls (lit warm, not cold), and a single large painting hanging at the far end of the hall — the painting is abstract gold on dark, glowing faintly. The viewer's left hand is visible at the lower-left edge of frame, resting on the doorframe, about to step through. Warm 2700 K gallery light spilling from beyond the threshold; the foreground (viewer's side) is in deep shadow. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gallery light spilling across the floor. No face, no text, no logo, no other people. Negative: blue tones, cold fluorescent, daylight, white modern walls, face, text, watermark.

### END STATE (final frame Omni must land on)
At the end of the 8 seconds, the viewer has stepped forward through the doorway and is now standing INSIDE the gallery, halfway down the hall. The camera has pushed FORWARD approximately 30% and tilted DOWN slightly to look at the polished concrete floor, where the viewer's own footsteps (shoes visible at the bottom of frame) catch the warm gallery light. The large gold painting at the far end is now closer and clearly visible — it is the same gold brushstroke from Scene 1's canvas, now framed and hanging on a gallery wall. Composition: the painting hangs centered at the upper third of the frame, glowing gold against a dark wall. The viewer's shoes are visible at the bottom edge, grounded. Two faint gold spotlights illuminate the painting from above. The hallway recedes behind the viewer into warm shadow. Lighting: 2700 K gallery spots on the painting, warm amber fill, deep shadow behind the viewer. Color: gold painting glowing, warm amber walls, polished concrete floor with gold reflections. No people, no text, no logo.

### MOTION SCRIPT
- **0.0 s:** Start frame. Viewer at threshold, hand on doorframe, gallery visible ahead.
- **0.0 – 2.0 s:** The hand lifts off the doorframe and moves out of frame to the left. Camera begins a slow, steady push FORWARD through the doorway — steady-cam, no sway.
- **2.0 – 5.0 s:** Camera continues pushing forward down the hall. The polished floor catches the viewer's moving reflection and the warm gallery light. The gold painting at the far end grows slowly larger.
- **5.0 – 6.5 s:** Camera tilts DOWN slightly as the viewer "arrives" — the viewer's shoes enter frame at the bottom. The gold painting now hangs at upper-third, centered, glowing.
- **6.5 – 8.0 s:** Camera settles. Hold on the painting. The viewer is standing still. The gold brushstroke glows.

### HARD CONSTRAINTS
- Single continuous take. NO cuts, NO dissolves.
- Camera motion: slow steady-cam push forward + slight tilt-down at the end. NO handheld, NO panning left/right, NO zoom.
- Only the viewer's hand (start) and shoes (end) appear — no full body, no face.
- No other people in the gallery.
- The gold painting on the wall must read as the SAME gold brushstroke from Scene 1 — visual continuity of the "art."
- No on-screen text, no logos.
- Lighting constant at 2700 K warm gallery — no flicker, no light changes.
- The floor must catch gold reflections (this is the visual signature of the scene).

### JSON spec
```json
{
  "scene_id": 2,
  "name": "The First Gallery",
  "scroll_range": [0.22, 0.48],
  "card_position": "shifts right",
  "duration_sec": 8,
  "fps": 24,
  "aspect_ratio": "16:9",
  "resolution": [1280, 720],
  "pov": true,
  "start_frame": {
    "composition": "threshold POV through dark wood doorway, gallery hall beyond, hand on doorframe lower-left",
    "lighting": "2700K warm gallery light spilling forward",
    "color": "deep shadow foreground, warm amber gallery, gold painting glow far end",
    "camera": "eye-level POV, static, framed by doorway",
    "subject": "doorway + hand + distant gold painting"
  },
  "end_state": {
    "composition": "inside gallery, gold painting centered upper-third, viewer's shoes bottom edge",
    "lighting": "2700K gallery spots on painting, warm amber fill",
    "color": "gold painting glow, warm walls, polished floor with gold reflections",
    "camera": "eye-level POV, pushed forward 30%, slight tilt-down",
    "subject": "gold painting on wall + viewer grounded"
  },
  "motion": "steady-cam push forward through doorway, slight tilt-down to shoes at end",
  "match_to_next": "the gold painting becomes the anchor; Scene 3 transports the viewer to Paris with the same gold painting now hanging in a Parisian gallery"
}
```

---

## SCENE 3 — PARIS (Methodology)
**Scroll range:** 0.48 → 0.72
**Card position:** shifts left (text on right)
**Narrative beat:** International recognition begins. The same painting that hung in the small first gallery now hangs in a Parisian gallery. The viewer walks the rue at night, sees their work in a window. The four-phase methodology (Audit → Legal & Branding → Global Execution → Scaling) is what got them here.
**Omni duration:** 8 seconds

### START FRAME — Nano Banana Pro prompt
> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer stands on a wet cobblestone Parisian street at night, looking at the warmly-lit storefront window of a small art gallery. The gallery facade is classic Haussmann: cream stone, tall narrow window, gold lettering on the glass (the lettering is OUT OF FOCUS and unreadable — do not render legible text). Through the window, the same gold abstract painting from Scene 2 is visible hanging on the gallery's back wall, lit by a warm spotlight. The wet cobblestones in the foreground reflect the gallery's warm amber glow and the faint champagne glow of Parisian streetlamps. A faint mist in the air. Warm 2700 K light from the gallery window and warm 2200 K sodium-style streetlamp glow. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gallery window. No people, no face, no readable text, no logo. Negative: daylight, blue tones, cold LED, modern storefronts, legible text, face, watermark.

### END STATE (final frame Omni must land on)
At the end of the 8 seconds, the viewer has stepped CLOSER to the gallery window and is now standing directly in front of it, looking through the glass. The camera has pushed FORWARD approximately 40% and is now nearly flush with the glass. The gold painting inside is now large and centered, glowing, clearly the same brushstroke as Scene 1 and 2. The viewer's breath fogs the lower edge of the window slightly (a small human detail). The gallery interior is visible in soft focus behind the painting: a deep warm amber room, polished wood floor, a single chair. Composition: the painting is centered, fills the middle 60% of the frame; the window frame forms a thin gold border around it; the breath fog is at the bottom edge. Lighting: warm 2700 K gallery spot on the painting from inside; the street is now mostly out of frame, with only a faint warm streetlamp glow at the upper corners. Color: gold painting glowing warm, deep amber gallery interior, dark window frame, breath fog. No people, no readable text, no logo.

### MOTION SCRIPT
- **0.0 s:** Start frame. Viewer on wet cobblestones, gallery facade across the street.
- **0.0 – 2.0 s:** Camera begins a slow steady-cam push FORWARD, crossing the street toward the gallery. Wet cobblestones pass underfoot in the lower frame.
- **2.0 – 5.0 s:** Camera continues pushing forward. The gallery window grows larger. The gold painting inside becomes clearer. Reflections in the wet street fade as the viewer approaches the glass.
- **5.0 – 6.5 s:** Camera arrives at the window. The gold painting now fills the center of frame. A small breath fog appears at the lower edge of the glass.
- **6.5 – 8.0 s:** Camera settles. Hold on the painting through the glass. The gold brushstroke glows.

### HARD CONSTRAINTS
- Single continuous take. NO cuts, NO dissolves.
- Camera motion: slow steady-cam push forward only. NO panning, NO handheld sway, NO zoom.
- The gold painting in the window must read as the SAME gold brushstroke from Scenes 1 and 2.
- Paris must read through atmosphere (cobblestones, Haussmann facade, warm streetlamps, mist) — NOT through landmarks or text. No Eiffel Tower. No "Paris" sign.
- No people in frame. No face. No readable text anywhere (gallery name must be out of focus or abstract).
- No on-screen logos.
- Lighting constant warm 2700 K gallery + 2200 K streetlamp — no flicker, no light changes.
- The wet cobblestones must reflect gold (visual signature of this scene).

### JSON spec
```json
{
  "scene_id": 3,
  "name": "Paris",
  "scroll_range": [0.48, 0.72],
  "card_position": "shifts left",
  "duration_sec": 8,
  "fps": 24,
  "aspect_ratio": "16:9",
  "resolution": [1280, 720],
  "pov": true,
  "start_frame": {
    "composition": "POV across wet cobblestone street at warm gallery window, gold painting visible inside",
    "lighting": "2700K gallery + 2200K warm streetlamp, wet reflections",
    "color": "warm amber street, gold painting glow, champagne streetlamp",
    "camera": "eye-level POV, static",
    "subject": "Parisian gallery facade + window + distant gold painting"
  },
  "end_state": {
    "composition": "flush with gallery glass, gold painting centered 60%, breath fog bottom edge",
    "lighting": "2700K gallery spot on painting, faint streetlamp glow corners",
    "color": "gold painting glow, deep amber interior, dark window frame",
    "camera": "eye-level POV, pushed forward 40%, nearly flush with glass",
    "subject": "gold painting through glass + breath fog"
  },
  "motion": "steady-cam push forward across street to gallery window, settle on painting",
  "match_to_next": "the gold painting remains the anchor; Scene 4 widens to the London art fair where the same painting now hangs among many"
}
```

---

## SCENE 4 — LONDON ART FAIR (Comparison)
**Scroll range:** 0.72 → 0.88
**Card position:** centered
**Narrative beat:** The zenith. The painter is now at a major international art fair — Frieze London scale. The same painting hangs among dozens of others, but theirs is the one glowing. The comparison scene lives here: "Traditional galleries keep you in one local room. Art Nexus puts you in the international room."
**Omni duration:** 6 seconds

### START FRAME — Nano Banana Pro prompt
> Cinematic photoreal first-person POV still, 16:9, 1280×720. The viewer stands at the entrance of a vast, high-ceilinged international art fair hall at evening. The hall is cavernous — exposed black industrial ceiling, polished concrete floor, rows of white gallery booths receding in one-point perspective to a dark back wall. Most booths are dim, but one booth — centered, roughly 30 meters away — is warmly lit with a gold spotlight. In that booth, the same gold abstract painting from previous scenes hangs, glowing. The viewer's hands are at their sides, slightly visible at the lower edge of frame (no face). The hall is empty of other people — it is a private preview hour. Warm 2700 K light only from the gold-painting booth; the rest of the hall is in deep shadow with faint amber fill. Faint atmosphere haze. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the distant gold booth. No text, no logo, no other people. Negative: daylight, blue tones, cold fluorescent, crowded hall, legible booth signage, face, watermark.

### END STATE (final frame Omni must land on)
At the end of the 6 seconds, the viewer has walked slowly FORWARD through the hall and is now standing directly in front of the gold-painting booth. The camera has pushed FORWARD approximately 50% and tilted UP slightly. The gold painting now hangs centered at eye level, large, glowing, clearly the same brushstroke as all previous scenes. The booth's white walls catch warm gold light. Behind the painting, the booth recedes into shadow. The viewer's perspective is now intimate — close enough to see the canvas texture. The rest of the fair hall is out of frame behind the viewer. Composition: the painting fills the center 65% of the frame, rule-of-thirds, glowing. The booth frame forms a subtle architectural border. Lighting: 2700 K gold spot on the painting from above; warm amber fill on the booth walls; deep shadow beyond. Color: gold painting, warm white booth walls, deep shadow periphery. No people, no readable text, no logo.

### MOTION SCRIPT
- **0.0 s:** Start frame. Viewer at hall entrance, gold booth visible 30 meters ahead.
- **0.0 – 2.0 s:** Camera begins a slow steady-cam push FORWARD down the central aisle. The polished floor reflects the distant gold glow.
- **2.0 – 4.0 s:** Camera continues forward. The gold booth grows larger. Other booths pass peripherally in shadow (do not linger on them).
- **4.0 – 5.0 s:** Camera arrives at the booth. The gold painting now fills the center of frame. Camera tilts UP slightly to meet the painting at eye level.
- **5.0 – 6.0 s:** Camera settles. Hold on the painting. The gold brushstroke glows.

### HARD CONSTRAINTS
- Single continuous take. NO cuts, NO dissolves.
- Camera motion: slow steady-cam push forward + slight tilt-up at the end. NO panning, NO handheld sway, NO zoom.
- The gold painting in the booth must read as the SAME gold brushstroke from all previous scenes — this is the visual anchor of the entire sequence.
- The art fair must read through architecture (cavernous hall, booths, polished floor) — NOT through text, signage, or crowds. No "Frieze" sign. No booth names. No legible text.
- The hall must be EMPTY of other people. Private preview hour. No face, no body.
- No on-screen logos.
- Lighting: 2700 K warm gold on the painting booth ONLY; everything else deep shadow + faint amber. No flicker, no light changes.
- The polished floor must catch the distant gold glow (signature visual).

### JSON spec
```json
{
  "scene_id": 4,
  "name": "London Art Fair",
  "scroll_range": [0.72, 0.88],
  "card_position": "centered",
  "duration_sec": 6,
  "fps": 24,
  "aspect_ratio": "16:9",
  "resolution": [1280, 720],
  "pov": true,
  "start_frame": {
    "composition": "POV at entrance of vast art fair hall, gold booth 30m ahead in perspective",
    "lighting": "2700K gold spot on distant booth, deep shadow elsewhere, faint amber fill",
    "color": "gold booth glow, polished floor reflections, black industrial ceiling",
    "camera": "eye-level POV, one-point perspective, static",
    "subject": "art fair hall + distant gold painting booth"
  },
  "end_state": {
    "composition": "flush with gold booth, painting centered 65%, eye level, booth frame border",
    "lighting": "2700K gold spot on painting, warm amber booth walls, deep shadow beyond",
    "color": "gold painting, warm white booth, shadow periphery",
    "camera": "eye-level POV, pushed forward 50%, slight tilt-up",
    "subject": "gold painting up close, canvas texture visible"
  },
  "motion": "steady-cam push forward down hall to gold booth, tilt-up to painting, settle",
  "match_to_next": "the gold painting closes the journey; Scene 5 fades the viewer into the brand seal"
}
```

---

## SCENE 5 — THE CLOSING SEAL (Apply form)
**Scroll range:** 0.88 → 1.00
**Card position:** centered, fades to black as the glassmorphism form reveals
**Narrative beat:** The journey completes. The gold brushstroke that began in the workshop — that single private act of making — has traveled through galleries, across Paris, to a London art fair. Now it returns to its essential form: the Enso circle, the brand seal. The viewer fades to black and the application form fades in. The journey is theirs to begin.
**Omni duration:** 6 seconds

### START FRAME — Nano Banana Pro prompt
> Cinematic photoreal macro still, 16:9, 1280×720. NOT POV — this scene shifts to a contemplative overhead macro. The completed gold Enso brushstroke circle from earlier scenes rests on an infinite polished black marble surface, centered, the brushstroke raised and catching warm light. The 15° gap at top-right is still open. The same warm gold particle mist drifts above. Single overhead 2700 K tungsten gallery spot. Ultra-shallow depth of field (f/2.8). Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gold. No text, no logo, no people, no hands. Negative: blue tones, cold light, white walls, text, watermark, face, hand.

### END STATE (final frame Omni must land on)
At the end of the 6 seconds, the Enso's 15° gap has slowly closed and the circle has filled in to become a solid gold disc (#C5A059), perfectly centered. The disc is dimming — about 70% of it remains lit, the remaining 30% falling into pure black (#050505). A soft warm gold halo lingers around the disc. The marble surface has dissolved — there is no floor, no horizon, no frame edge visible. Just the solid gold disc floating in pure black void, dimming toward black. Composition: centered, the disc fills the middle 40% of the frame. Lighting: the disc is self-luminous, casting a soft warm halo; no external light source. Color: gold #C5A059 disc on pure black #050505, with the dimming edge transitioning through deep amber to black. No brushstroke texture remains — the disc is smooth and solid. No people, no text, no logo.

### MOTION SCRIPT
- **0.0 s:** Start frame. Enso circle on black marble, gap open, particle mist.
- **0.0 – 2.0 s:** The 15° gap slowly closes — the brushstroke completes the circle. The particle mist dissipates. Camera holds perfectly static.
- **2.0 – 3.5 s:** The brushstroke texture smooths out — the circle fills in to become a solid gold disc. The marble surface slowly dissolves into pure black void.
- **3.5 – 5.0 s:** The disc begins to dim from full bright gold. About 30% of the disc's edge fades toward black. A soft warm halo forms around the disc.
- **5.0 – 6.0 s:** Camera holds. The disc settles at ~70% lit. The halo lingers. The frame is now nearly pure black with a dimming gold disc.

### HARD CONSTRAINTS
- Single continuous take. NO cuts, NO dissolves.
- Camera is STATIC — no motion, no pan, no zoom, no push. This is a contemplative macro hold.
- This scene is NOT POV — it shifts to an overhead macro perspective (the only non-POV scene).
- The transition from Enso (brushstroke texture) to solid disc (smooth) must be slow and continuous.
- The dimming must be continuous and even — no flicker, no strobe.
- The final frame must be close to pure black so the HTML can fade in the glassmorphism form seamlessly.
- No on-screen text, no logos, no people, no hands.

### JSON spec
```json
{
  "scene_id": 5,
  "name": "The Closing Seal",
  "scroll_range": [0.88, 1.00],
  "card_position": "centered, fades to black",
  "duration_sec": 6,
  "fps": 24,
  "aspect_ratio": "16:9",
  "resolution": [1280, 720],
  "pov": false,
  "start_frame": {
    "composition": "centered Enso circle on black marble, gap open, particle mist",
    "lighting": "2700K overhead tungsten spot",
    "color": "gold brushstroke on black marble, amber shadow",
    "camera": "macro overhead, static, f/2.8",
    "subject": "Enso circle, gap open"
  },
  "end_state": {
    "composition": "solid gold disc centered, 70% lit, dimming, pure black void",
    "lighting": "self-luminous disc, soft warm halo",
    "color": "gold #C5A059 dimming to black #050505",
    "camera": "macro overhead, static",
    "subject": "solid gold disc dimming in black void"
  },
  "motion": "gap closes → fills solid → marble dissolves → disc dims to 70% → halo lingers",
  "match_to_next": "ends near-black; HTML form fades in over the static dark frame"
}
```

---

## SCENE-BY-SCENE CONTINUITY MAP (the gold brushstroke thread)

| Scene | Where the gold brushstroke lives | What happens to it |
|---|---|---|
| 1 — Workshop | On the canvas, being painted | Created — first stroke |
| 2 — First Gallery | Hanging on the far wall | Hung — first exhibition |
| 3 — Paris | In the gallery window | Travels internationally |
| 4 — London Art Fair | In the gold-lit booth | Arrives at the zenith |
| 5 — Closing Seal | Returns to the Enso form | Becomes the brand seal |

The gold brushstroke is the through-line. It appears in every scene. By Scene 5 it returns to its essential form — the Enso — and closes into the brand mark. This is the narrative spine.

---

## STITCHING RECIPE (after generation)

### File naming
Save your 5 generated clips as:
```
scene1-workshop.mp4
scene2-gallery.mp4
scene3-paris.mp4
scene4-london.mp4
scene5-seal.mp4
```

### Concat + resample (single command)
```bash
# 1. Build the concat list
cat > list.txt << 'EOF'
file 'scene1-workshop.mp4'
file 'scene2-gallery.mp4'
file 'scene3-paris.mp4'
file 'scene4-london.mp4'
file 'scene5-seal.mp4'
EOF

# 2. Concat (re-encode to ensure clean stitch) + resample to 6 fps + scale
mkdir -p assets/frames/hero
ffmpeg -y -f concat -safe 0 -i list.txt \
  -vf "fps=6,scale=1280:720" \
  -c:v libwebp -q:v 80 \
  assets/frames/hero/%04d.webp

# 3. Verify frame count
ls assets/frames/hero/ | wc -l
# Expected: 216 frames (36s × 6fps). Set FRAME_COUNT in app-en.js to this number.
```

### Update app-en.js
```js
const CONFIG = {
  FRAMES_BASE_URL: "./assets/frames/hero/",
  FRAME_COUNT: 216,    // 36s × 6fps — match your actual frame count
  FRAME_PAD: 4,
  FRAME_EXT: ".webp",
  // ...
};
```

### Reload
Open `index-en.html`. The canvas will now scrub your POV journey instead of the procedural placeholder.

---

## DELIVERABLE CHECKLIST

- [ ] 5 stills generated via Nano Banana Pro (one start frame per scene)
- [ ] 5 video clips generated via Omni (using each still as the start-frame reference + the END STATE prose + MOTION SCRIPT + HARD CONSTRAINTS as the prompt)
- [ ] Each clip's start frame visibly matches its Nano Banana Pro still
- [ ] Each clip's end state visibly sets up the next clip's start (matched lighting, matched gold grade, matched composition weight)
- [ ] The gold brushstroke appears in every scene (visual continuity thread)
- [ ] Stitch with the ffmpeg recipe → `assets/frames/hero/0001.webp ... 0210.webp`
- [ ] Update `app-en.js`: `FRAMES_BASE_URL`, `FRAME_COUNT`
- [ ] Reload `index-en.html`
