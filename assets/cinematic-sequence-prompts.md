# Art Nexus — Cinematic Sequence Prompts
> ⚠️ **DEPRECATED.** This abstract-concept version (Enso / Doorway / Studio Crucible / City Lights / Seal) has been superseded by the POV journey version in `cinematic-pov-prompts.md`. Use the POV document instead — it reflects the chosen creative direction (first-person painter journey: Workshop → Gallery → Paris → London → Seal). This file is kept only for reference. Also note: this version specifies 5 s clips, which is NOT a valid Omni duration (Omni supports 4 / 6 / 8 / 10 s only). Do not use these durations.

**Project:** Art Nexus (English build) — floating media card canvas-scrub sequence
**Target:** Nano Banana Pro (stills) + Omni / Veo-class (5–8s video clips)
**Sequence:** 5 scenes × 5s = ~25s total → sampled to ~150 WebP frames for scroll-scrubbing

---

## Global Specifications

| Spec | Value | Reason |
|---|---|---|
| Aspect ratio | **16:9** | Matches `.media-container` aspect-ratio in CSS |
| Resolution | **1920 × 1080** | 1080p keeps WebP frame size small for web scrubbing |
| FPS | **30 fps** | Omni-native; ffmpeg will resample to 6 fps for the scrubbed sequence |
| Duration per clip | **5 s** (150 frames each) | Within the 5–8 s Omni limit; 5 × 5 s = 25 s total |
| Frame sampling | 6 fps → 25 s × 6 = **150 WebP frames** | Matches `FRAME_COUNT` in `app-en.js` |
| Color grade | Warm gallery grade: amber + tungsten highlights, neutral-cool shadows, dense blacks | Cinematic photoreal brief |
| Film stock feel | Kodak Portra 400 / 5219 stock emulation, fine 35 mm grain, anamorphic flare on highlights | Matches "Michelin/gallery" brief |
| Letterboxing | **None** | Frames fill the 16:9 card edge-to-edge |
| Text in frame | **None** | Text strobes when scrubbed backward |
| On-screen logos | **None** | The wordmark lives in the HTML overlay, not the video |

### Video generation limitations to respect
1. **No hard cuts inside a clip.** Scrubbing reverses motion — a cut becomes a strobe. Each clip is ONE continuous camera move.
2. **Match the end frame of clip N to the start frame of clip N+1** (composition + lighting). The ffmpeg stitch then plays as one seamless shot.
3. **No on-screen text or logos** — they shimmer when scrubbed.
4. **Keep camera moves slow and linear** (dolly, push, slow orbit). Fast pans jitter when scrubbed frame-by-frame.
5. **Avoid rapid light flicker** (strobing, fireworks) — it bands on scrub. Continuous tungsten/gold light only.
6. **Subjects centered** — the card is small (~560px) on screen; edge detail is lost.
7. **Match-action on color** — keep the same gold accent (`#C5A059`-ish) appearing in every scene so the sequence feels as one.
8. **Seamless loop direction** — clip 5 ends on pure black so the page can fade to the glassmorphism form without a visible join.

### Stitching recipe (after generation)
```bash
# 1. Concat the 5 MP4s (re-encode to ensure clean concat)
printf "file 'scene1.mp4'\nfile 'scene2.mp4'\nfile 'scene3.mp4'\nfile 'scene4.mp4'\nfile 'scene5.mp4'\n" > list.txt
ffmpeg -y -f concat -safe 0 -i list.txt -c:v libx264 -pix_fmt yuv420p -an hero-sequence.mp4

# 2. Resample to 6 fps, scale to 1280x720, export WebP frames
mkdir -p assets/frames/hero
ffmpeg -y -i hero-sequence.mp4 -vf "fps=6,scale=1280:720" \
  -q:v 80 assets/frames/hero/%04d.webp

# Expected: ~150 frames named 0001.webp ... 0150.webp
```

Then in `app-en.js`:
```js
FRAMES_BASE_URL: "./assets/frames/hero/",
FRAME_COUNT: 150,
FRAME_PAD: 4,
FRAME_EXT: ".webp",
```

---

## SCENE 1 — THE ENSO BREATH
**Scroll range:** 0.00 → 0.22 (Hero)
**Card position:** centered
**Narrative:** the brand mark is born — a single gold brushstroke becomes the Enso.

### Start frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal macro shot, 16:9, 1920×1080. A single droplet of liquid gold ink suspended one centimeter above an infinite polished black marble surface, lit by a single overhead tungsten gallery spot (3200 K). The droplet catches the light with a sharp amber highlight. Behind it: pure matte black void, no horizon, no wall. Faint warm atmosphere haze. Ultra-shallow depth of field (f/2.8) on the droplet; the floor beneath falls to soft black. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic horizontal flare streaking from the droplet. No text, no logo, no people. Negative: blue tones, cold light, white walls, text, watermark, face.

### End frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal macro shot, 16:9, 1920×1080. A completed Enso brushstroke circle of thick liquid gold ink on the same infinite polished black marble surface, the circle slightly off-center to the right and incomplete (a 15° gap at top-right), the brushstroke texture visible with raised ink ridges catching warm gallery light. A faint mist of gold particles drifts above the circle. Single overhead tungsten gallery spot (3200 K). Shallow depth of field. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gold. No text, no logo, no people. Negative: blue tones, cold light, white walls, text, watermark, face.

### Video prompt (Omni, 5 s, continuous)
> Continuous 5-second cinematic photoreal macro shot, 1920×1080, 30 fps, Kodak Portra 400 emulation, fine 35 mm grain. Camera fixed at a slight top-down angle over infinite polished black marble. Action: a single droplet of liquid gold ink falls in slow motion from above, contacts the marble surface, and a brushstroke sweeps a single continuous Enso circle (open at top-right, ~15° gap) across the surface in one fluid gesture. As the circle completes, a soft mist of gold particles lifts and dissipates. Lighting: single overhead tungsten gallery spot (3200 K), anamorphic horizontal flare streaking from the gold. Motion must be slow and continuous, no cuts. Camera holds position; the only motion is the brushstroke and the particle mist. No text, no logo, no people. Negative: blue tones, cold light, white walls, text, watermark, face, fast motion, cuts.

### JSON spec
```json
{
  "scene_id": 1,
  "name": "The Enso Breath",
  "scroll_range": [0.00, 0.22],
  "duration_sec": 5,
  "fps": 30,
  "aspect_ratio": "16:9",
  "resolution": [1920, 1080],
  "start_frame": {
    "composition": "centered droplet, single overhead spot, pure black void",
    "lighting": "single 3200K tungsten spot, overhead",
    "color": "gold #C5A059 accent on matte black #050505",
    "camera": "macro, slight top-down, static, f/2.8",
    "negative": ["blue tones", "cold light", "white walls", "text", "watermark", "face"]
  },
  "end_frame": {
    "composition": "enso circle open at top-right, off-center right, faint gold mist",
    "lighting": "same 3200K overhead spot",
    "color": "raised gold ink ridges catching light, matte black floor",
    "camera": "macro, slight top-down, static, f/2.8",
    "negative": ["blue tones", "cold light", "white walls", "text", "watermark", "face"]
  },
  "video_motion": "droplet falls → contact → single brushstroke sweeps enso circle → gold particle mist lifts and dissipates",
  "camera_move": "static, no pan, no zoom",
  "match_to_next": "fade end-frame to black via 0.4 s overlap before Scene 2 begins in darkness"
}
```

---

## SCENE 2 — THE DOORWAY
**Scroll range:** 0.22 → 0.48 (Services)
**Card position:** shifts to the right (text on left)
**Narrative:** the artist steps through — Phase 1 begins. Heavy studio door opens to warm gallery light.

### Start frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal interior, 16:9, 1920×1080. A heavy solid oak studio door, closed, in a dark concrete-walled artist studio at night. The door is illuminated only by a thin warm amber light leaking from its edges. Polished concrete floor, faint dust haze in the air. Camera positioned low and straight-on, symmetric framing. Single hard tungsten key light from above the door frame. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare along the door's vertical edge. No people, no text, no logo. Negative: blue tones, daylight, white walls, modern interior, text, watermark.

### End frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal interior, 16:9, 1920×1080. The same heavy solid oak studio door, now open ~75 degrees, revealing a warm softly-lit gallery space beyond with a polished concrete floor catching golden light. Dust motes drift through the warm light beam falling across the threshold. Dark concrete wall in the foreground left, the bright warm gallery visible through the opening right. Low camera, slight push-in framing. Single tungsten key from beyond the door. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gallery light. No people, no text, no logo. Negative: blue tones, daylight, white modern walls, text, watermark.

### Video prompt (Omni, 5 s, continuous)
> Continuous 5-second cinematic photoreal interior shot, 1920×1080, 30 fps, Kodak Portra 400 emulation, fine 35 mm grain. Camera fixed low and straight-on, slight slow push-in over the 5 seconds. Action: the heavy solid oak studio door slowly opens inward to ~75 degrees, revealing a warm softly-lit gallery space beyond. As the door swings, warm light spills across the polished concrete floor in the foreground and dust motes drift through the light beam. Lighting: a single warm tungsten source beyond the door; the foreground remains in deep shadow. Motion slow and continuous, no cuts. No people, no text, no logo. Negative: blue tones, daylight, white modern walls, text, watermark, fast motion, cuts.

### JSON spec
```json
{
  "scene_id": 2,
  "name": "The Doorway",
  "scroll_range": [0.22, 0.48],
  "duration_sec": 5,
  "fps": 30,
  "aspect_ratio": "16:9",
  "resolution": [1920, 1080],
  "start_frame": {
    "composition": "symmetric, centered closed door, thin amber edge light",
    "lighting": "single 3200K tungsten source hidden above door frame",
    "color": "deep shadow #0a0a0a foreground, warm amber leak",
    "camera": "low, straight-on, slight push-in",
    "negative": ["blue tones", "daylight", "white walls", "text", "watermark"]
  },
  "end_frame": {
    "composition": "door open 75°, gallery revealed right, dark wall left",
    "lighting": "tungsten gallery light spilling through opening",
    "color": "warm amber gallery, cool shadow foreground",
    "camera": "low, slight push-in, same angle as start",
    "negative": ["blue tones", "daylight", "white walls", "text", "watermark"]
  },
  "video_motion": "door swings slowly open, warm light spills, dust motes drift",
  "camera_move": "fixed low angle, slow 5% push-in",
  "match_to_next": "end on the warm gallery space; Scene 3 begins inside that space"
}
```

---

## SCENE 3 — THE STUDIO CRUCIBLE
**Scroll range:** 0.48 → 0.72 (Methodology)
**Card position:** shifts to the left (text on right)
**Narrative:** the active work — macro of paint and a hand signing, lit like a Michelin-kitchen pass.

### Start frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal extreme macro, 16:9, 1920×1080. Close-up of thick gold oil paint being mixed on a polished black glass palette with a steel palette knife. The knife lifts a ribbon of gold paint, the ribbon catches warm gallery light. Background out of focus in deep shadow. Single hard tungsten side light (3200 K) raking across the paint surface. Ultra-shallow depth of field (f/2.0) on the gold paint ribbon. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gold. No people, no text, no logo. Negative: blue tones, daylight, cold light, text, watermark, face, hand.

### End frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal macro, 16:9, 1920×1080. A close-up of a hand holding a fine pointed sable brush, signing the lower-right corner of a large stretched canvas with thin gold paint. The signature stroke is mid-completion. The canvas texture is visible in warm gallery light. Background: dark studio out of focus. Single warm tungsten side light (3200 K). Shallow depth of field on the brush tip and the signature. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gold paint. No text overlay other than the painted signature; no logo, no people's face. Negative: blue tones, daylight, cold light, watermark, face, modern interior.

### Video prompt (Omni, 5 s, continuous)
> Continuous 5-second cinematic photoreal macro shot, 1920×1080, 30 fps, Kodak Portra 400 emulation, fine 35 mm grain. One single continuous take, no cuts. Camera starts on extreme macro of thick gold oil paint being mixed on a black glass palette with a steel palette knife, then slowly pulls back and tilts up to reveal a hand holding a fine sable brush signing the lower-right corner of a large stretched canvas. The motion is one fluid pull-back revealing scale. Lighting: single warm tungsten side light (3200 K), anamorphic flare from the gold paint. Slow continuous motion, no cuts. Only the hand and forearm in frame; no face. No text overlay, no logo. Negative: blue tones, daylight, cold light, watermark, face, fast motion, cuts.

### JSON spec
```json
{
  "scene_id": 3,
  "name": "The Studio Crucible",
  "scroll_range": [0.48, 0.72],
  "duration_sec": 5,
  "fps": 30,
  "aspect_ratio": "16:9",
  "resolution": [1920, 1080],
  "start_frame": {
    "composition": "extreme macro, gold paint ribbon on black glass palette, steel knife",
    "lighting": "single 3200K side light, raking",
    "color": "gold paint on black, deep shadow background",
    "camera": "macro, f/2.0, slight overhead angle",
    "negative": ["blue tones", "daylight", "cold light", "text", "watermark", "face", "hand"]
  },
  "end_frame": {
    "composition": "hand with sable brush signing canvas corner, gold paint signature",
    "lighting": "single 3200K side light",
    "color": "warm canvas tone, gold paint, dark studio background",
    "camera": "macro, f/2.8, slight overhead angle",
    "negative": ["blue tones", "daylight", "cold light", "watermark", "face", "modern interior"]
  },
  "video_motion": "pull-back reveal: paint mixing macro → hand signing canvas",
  "camera_move": "continuous slow pull-back and tilt-up",
  "match_to_next": "end with camera pulled back; Scene 4 begins in a wider gallery establishing shot"
}
```

---

## SCENE 4 — CONSIGNMENT GRAVEYARD → THE NEXUS
**Scroll range:** 0.72 → 0.88 (Comparison)
**Card position:** centered
**Narrative:** empty traditional gallery pedestals dissolve into a wall of international city lights — the contrast that defines Art Nexus.

### Start frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal interior, 16:9, 1920×1080. A long symmetrical row of empty white museum pedestals in a cold sterile gallery, dimly lit by flat overhead fluorescent light. The pedestals recede in one-point perspective to a dark back wall. The floor is polished concrete reflecting the cold light. No artwork on the pedestals — they are vacant. Heavy atmosphere haze. Flat 5000 K light from above. Kodak Portra 400 emulation pushed one stop, fine 35 mm grain. No people, no text, no logo. Negative: warm light, tungsten, gold, daylight through windows, text, watermark.

### End frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal interior-to-exterior composite, 16:9, 1920×1080. The same row of empty white museum pedestals in one-point perspective, but the back wall has dissolved into a vast panoramic night-city skyline of international capitals — Dubai's Burj Khalifa silhouette on the left, London's Shard and neon on the center-left, Hong Kong's Victoria Harbour towers on the center-right, and Basel's old-town spires on the right — all rendered as warm amber and champagne gold city lights against a deep blue-black night sky. The pedestals remain in the foreground, now dimly rim-lit by the city glow. Warm 2700 K city light against 5000 K cool pedestal spill. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the city lights. No people, no text, no logo. Negative: daylight, text, watermark, modern LED streetlights in cold white.

### Video prompt (Omni, 5 s, continuous)
> Continuous 5-second cinematic photoreal shot, 1920×1080, 30 fps, Kodak Portra 400 emulation, fine 35 mm grain. One single continuous take, no cuts. Camera on a slow dolly pushing forward down a symmetrical row of empty white museum pedestals in a cold sterile gallery. As the camera pushes in, the dark back wall gradually dissolves — through atmospheric transition, not a hard cut — into a vast panoramic night skyline of international capitals (Dubai, London, Hong Kong, Basel) rendered in warm amber and champagne gold city lights against deep blue-black night. The pedestals remain in the foreground, gradually rim-lit by the warming city glow. Lighting shifts slowly from cold overhead 5000 K to warm 2700 K city light. Slow continuous dolly, no cuts. No people, no text, no logo. Negative: daylight, text, watermark, cold LED streetlights, fast motion, cuts.

### JSON spec
```json
{
  "scene_id": 4,
  "name": "Consignment Graveyard → The Nexus",
  "scroll_range": [0.72, 0.88],
  "duration_sec": 5,
  "fps": 30,
  "aspect_ratio": "16:9",
  "resolution": [1920, 1080],
  "start_frame": {
    "composition": "symmetric row of empty white pedestals, one-point perspective, cold gallery",
    "lighting": "flat 5000K overhead fluorescent",
    "color": "cool white pedestals, deep shadow back wall, polished concrete floor",
    "camera": "low centered, one-point perspective",
    "negative": ["warm light", "tungsten", "gold", "daylight", "text", "watermark"]
  },
  "end_frame": {
    "composition": "same pedestals, back wall replaced by panoramic night skyline of 4 capitals",
    "lighting": "warm 2700K city glow rim-lighting the pedestals",
    "color": "amber + champagne gold city lights, deep blue-black sky",
    "camera": "low centered, pushed in 30%, one-point perspective preserved",
    "negative": ["daylight", "text", "watermark", "cold white LED streetlights"]
  },
  "video_motion": "dolly forward + back wall dissolves into international night skyline",
  "camera_move": "continuous slow dolly push-in (~30% over 5 s)",
  "match_to_next": "end on the night skyline; Scene 5 closes by fading to black with a gold seal"
}
```

---

## SCENE 5 — THE CLOSING SEAL
**Scroll range:** 0.88 → 1.00 (Apply form)
**Card position:** centered, fades to black as the form reveals
**Narrative:** the Enso returns and closes into a solid gold disc, then fades to black, transitioning to the glassmorphism form.

### Start frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal macro, 16:9, 1920×1080. The completed Enso gold brushstroke circle from Scene 1, but now perfectly centered, the 15° gap slowly closing. The same infinite polished black marble surface, same single overhead tungsten gallery spot (3200 K). Faint gold particle mist. Ultra-shallow depth of field. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gold. No text, no logo, no people. Negative: blue tones, cold light, white walls, text, watermark, face.

### End frame (Nano Banana Pro still)
**Prompt:**
> Cinematic photoreal macro, 16:9, 1920×1080. Pure matte black void, with a single solid gold disc (#C5A059) centered, perfectly circular, slowly dimming — three-quarters of the disc still lit, the rest falling into pure black. The disc has a soft warm halo. No surface, no floor, no horizon — just the disc floating in black. Single source light from the disc itself. Kodak Portra 400 emulation, fine 35 mm grain, anamorphic flare from the gold. No text, no logo, no people. Negative: blue tones, cold light, white walls, text, watermark, face, brushstroke texture.

### Video prompt (Omni, 5 s, continuous)
> Continuous 5-second cinematic photoreal macro shot, 1920×1080, 30 fps, Kodak Portra 400 emulation, fine 35 mm grain. One single continuous take, no cuts. Camera static, centered. Action: the completed Enso gold brushstroke circle, perfectly centered, slowly closes its 15° gap and fills in to become a solid gold disc. Once solid, the disc slowly dims from full bright gold to three-quarters lit, with the remaining quarter falling into pure black. A soft warm halo lingers. The background is pure matte black void. Slow continuous motion, no cuts. No text, no logo, no people. Negative: blue tones, cold light, white walls, text, watermark, face, fast motion, cuts, brushstroke texture after the seal closes.

### JSON spec
```json
{
  "scene_id": 5,
  "name": "The Closing Seal",
  "scroll_range": [0.88, 1.00],
  "duration_sec": 5,
  "fps": 30,
  "aspect_ratio": "16:9",
  "resolution": [1920, 1080],
  "start_frame": {
    "composition": "centered completed Enso circle, gap closing",
    "lighting": "single 3200K overhead gallery spot",
    "color": "gold on matte black, faint particle mist",
    "camera": "macro, static, centered, f/2.8",
    "negative": ["blue tones", "cold light", "white walls", "text", "watermark", "face"]
  },
  "end_frame": {
    "composition": "solid gold disc, three-quarters lit, in pure black void",
    "lighting": "self-luminous disc, soft warm halo",
    "color": "gold #C5A059 disc on pure black #050505",
    "camera": "macro, static, centered",
    "negative": ["blue tones", "cold light", "white walls", "text", "watermark", "face", "brushstroke texture"]
  },
  "video_motion": "enso gap closes → disc fills solid → disc dims to 75% → soft halo",
  "camera_move": "static, centered, no motion",
  "match_to_next": "ends near-black; HTML form fades in over the static dark frame"
}
```

---

## Deliverable checklist for the user
- [ ] 10 stills generated via Nano Banana Pro (start + end per scene)
- [ ] 5 video clips generated via Omni (5 s each, 1920×1080, 30 fps)
- [ ] Each clip's start frame must visibly match the Nano Banana Pro still
- [ ] Each clip's end frame must visibly match the next clip's start frame (matched action)
- [ ] Stitch with the ffmpeg recipe above → `assets/frames/hero/%04d.webp`
- [ ] Update `app-en.js`: `FRAMES_BASE_URL`, `FRAME_COUNT`, `FRAME_PAD`, `FRAME_EXT`
- [ ] Reload `index-en.html` — the scrub mechanic will now play your real cinematic sequence
