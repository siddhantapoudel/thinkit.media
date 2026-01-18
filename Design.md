# Think It Media Website Design

## Overview
- **Motion Style**: Cinematic depth with magnetic interactions and orbital layouts
- **Animation Intensity**: Ultra-Dynamic
- **Technology Stack**: CSS3 Animations, GSAP ScrollTrigger, Three.js (hero particles), Custom Shaders

## Brand Foundation

### Colors
- **Primary Black**: #000000
- **Primary White**: #ffffff
- **Background Gray**: #f3f3f3
- **Border Gray**: #d8d8d8
- **Text Gray**: #7a7a7a
- **Link Blue**: #0082f3
- **Error Red**: #e23939
- **Accent Glow**: rgba(0, 130, 243, 0.3)
- **Gradient Overlay**: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,130,243,0.2) 100%)

### Typography

**Font Families:**
- **Display/Headings**: "Reckless Bold", serif
- **Body/UI**: "Neue Haas Grotesk", sans-serif
- **Fallback**: Arial, Helvetica Neue, Helvetica, sans-serif

/* Custom Fonts */
@font-face {
  font-family: 'Reckless Bold';
  src: url('/fonts/Reckless/RecklessCollectionVF-TRIAL.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
}

@font-face {
  font-family: 'Neue Haas Grotesk';
  src: url('/fonts/neue-haas-grotesk/neuehaasgrotdisp-65medium-trial.otf') format('opentype');
  font-weight: 500;
  font-style: normal;
}

@font-face {
  font-family: 'Neue Haas Grotesk';
  src: url('/fonts/neue-haas-grotesk/neuehaasgrotdisp-75bold-trial.otf') format('opentype');
  font-weight: 700;
  font-style: normal;
}
```

**Typography Scale:**
- **Display-1**: 10em (Playfair Display, -2px letter-spacing, 0.8 line-height)
- **Display-2**: 5em (Playfair Display, -2px letter-spacing, 0.8 line-height)
- **H1**: 6em (Playfair Display, -2px letter-spacing, 0.8 line-height)
- **H2**: 4em (Playfair Display, -2px letter-spacing, 0.8 line-height)
- **H3**: 2.5em (Playfair Display, -1px letter-spacing, 0.8 line-height)
- **H4**: 2em (Playfair Display, -1px letter-spacing, 1 line-height)
- **H5**: 1.5em (Inter, 700 weight, 1 line-height)
- **H6**: 1.25em (Inter, 700 weight, 1 line-height)
- **Text Large**: 2em (1.2 line-height)
- **Text Medium**: 1.25em (1.2 line-height)
- **Text Regular**: 1em (1.2 line-height)
- **Text Small**: 0.8em (1.2 line-height)

### Core Message
Bold creativity meets digital mastery. We transform brands through motion, strategy, and design that demands attention.

---

## Global Motion System

### Animation Timing

**Easing Library:**
```css
--ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-expo-in: cubic-bezier(0.7, 0, 0.84, 0);
--ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-dramatic: cubic-bezier(0.87, 0, 0.13, 1);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
```

**Duration Scale:**
- **Micro**: 150ms (hover states, micro-interactions)
- **Fast**: 300ms (button transitions, small reveals)
- **Standard**: 500ms (section entrances, content reveals)
- **Dramatic**: 800ms (hero animations, major transitions)
- **Cinematic**: 1200ms (scroll sequences, complex choreography)
- **Ambient**: 15s-30s (continuous floating, breathing effects)

**Stagger Patterns:**
- **Cascade**: 100ms between elements (top to bottom)
- **Ripple**: 80ms from center outward
- **Wave**: 120ms with sine-wave offset
- **Explosion**: 50ms rapid-fire sequence

### Continuous Effects

**Floating Ambient System:**
- Hero decorative elements drift on sine wave: `translateY(sin(time * 0.5) * 15px)`
- Subtle rotation oscillation: `rotate(sin(time * 0.3) * 3deg)`
- Scale breathing on CTAs: `scale(1 + sin(time * 0.8) * 0.02)`

**Cursor Magnetic Fields:**
- Buttons and interactive elements have magnetic pull radius of 100px
- Elements tilt toward cursor on hover: `rotateX(±5deg) rotateY(±5deg)`
- Smooth return with spring physics on mouse leave

### Scroll Engine

**Parallax Configuration:**
```
Layer 0 (Background): 0.3x scroll speed
Layer 1 (Content): 1x scroll speed (base)
Layer 2 (Decorative): 1.2x scroll speed
Layer 3 (Foreground accents): 1.5x scroll speed
```

**Pin Points:**
- Hero section pins for 50vh additional scroll
- Services section pins during horizontal scroll transformation
- Projects section pins for 3D carousel rotation

**Progress-Driven Animations:**
- Scroll progress indicator in navbar (thin line)
- Section reveals triggered at 15% viewport intersection
- Color theme transitions between sections

---

## Section 1: Navigation

### Layout

**Spatial Composition:**
- Fixed position with glass-morphism effect on scroll
- Logo floats with subtle magnetic behavior on hover
- Menu items arranged with staggered depth (z-index varies by position)
- Cart icon has pulse animation on item add

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│ [LOGO]          ───────●───────          [CART] [MENU]      │
│                (magnetic dot)                               │
└─────────────────────────────────────────────────────────────┘
```

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| Logo | Scale + Fade | scale(0.8→1), opacity(0→1) | 600ms | 0ms | expo-out |
| Nav Dot | Expand from center | scale(0→1), rotate(0→180deg) | 800ms | 200ms | elastic |
| Menu Icon | Slide from right | translateX(50px→0), opacity(0→1) | 500ms | 400ms | expo-out |
| Cart | Pop in | scale(0→1.1→1) | 400ms | 500ms | bounce |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| 100px scroll | Nav container | Glass morphism | 0% | 100% | backdrop-blur(0→20px), bg(transparent→rgba(255,255,255,0.9)) |
| 100px scroll | Logo | Scale down | 0% | 100% | scale(1→0.85) |
| 100px scroll | Border | Fade in | 0% | 100% | opacity(0→1) |

#### Interaction Effects

**Logo Hover:**
- Letters spread apart: `letter-spacing: 0 → 4px`
- Subtle glow pulse: `text-shadow: 0 0 0 → 0 0 20px rgba(0,130,243,0.5)`
- Duration: 300ms ease-out

**Menu Toggle Animation:**
- Top line: `translateY(0→8px) rotate(0→45deg)`
- Bottom line: `translateY(0→-8px) rotate(0→-45deg)`
- Middle line: `scaleX(1→0)` with opacity fade
- Duration: 400ms expo-out

**Full-Screen Menu Reveal:**
- Background circle expands from menu button: `clip-path: circle(0% at top right → 150% at top right)`
- Menu items cascade in with 3D rotation: `rotateX(-90deg→0)` with stagger 100ms
- Social links slide up from bottom: `translateY(100px→0)`
- Duration: 700ms expo-out

### Advanced Effects

**Magnetic Nav Dot:**
- Follows cursor within 200px radius with spring physics
- Scales up on proximity: `scale(1→1.3)`
- Glow intensifies: `box-shadow: 0 0 0 → 0 0 30px rgba(0,130,243,0.6)`

---

## Section 2: Hero

### Layout

**Revolutionary Spatial Composition:**
- Diagonal split layout with content flowing across invisible 15° angle
- Text arranged in broken grid with intentional misalignment
- Images float in 3D space with distinct z-depths
- CTA button has orbital ring animation

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│     WE ARE         ←── Rotating word carousel              │
│          A CREATIVE                                          │
│             AGENCY          ←── Staggered letters            │
│                                                             │
│    ╔═══════════════════╗                                    │
│    ║   [Hero Image]    ║ ←── 3D tilt on scroll              │
│    ║   with parallax   ║                                    │
│    ╚═══════════════════╝                                    │
│                                                             │
│                                    [CTA WITH ORBITAL RING]  │
│                                                             │
│ ═══════════════════════════════════════════════════════════ │
│    MARQUEE TEXT →→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→        │
└─────────────────────────────────────────────────────────────┘
```

### Content

**Rotating Words (Carousel):**
- "WE ARE A CREATIVE AGENCY"
- "WE ARE DIGITAL STORYTELLERS"
- "WE ARE BRAND ARCHITECTS"
- "WE ARE GROWTH PARTNERS"

**Hero Text:**
"THINK IT" - Main headline with character-by-character reveal
"MEDIA" - Secondary line with blur-in effect

**Marquee Text:**
"THINK IT • DESIGN • DEVELOP • GROW • THINK IT • DESIGN • DEVELOP • GROW"

### Images

**Hero Image 1 (Main)**
- **Resolution:** 1920x1080
- **Aspect Ratio:** 16:9
- **Transparent Background:** No
- **Visual Style:** Modern lifestyle photography, candid workspace
- **Subject:** Young woman with curly hair and glasses, wearing olive-green shirt, sitting cross-legged at desk with laptop, smiling naturally at camera
- **Setting:** Home office with corkboard, sticky notes, plants, window with natural light
- **Composition:** Rule of thirds, centered subject, shallow depth of field
- **Mood:** Positive, productive, welcoming, approachable
- **Lighting:** Soft natural window light, even illumination
- **Color Palette:** Earthy tones (olive green, beige, brown), pops of color from sticky notes
- **Generation Prompt:** "Modern lifestyle photography of a young woman with curly hair and glasses wearing an olive-green shirt, sitting cross-legged at a desk with a laptop, smiling naturally at camera. Home office setting with corkboard, colorful sticky notes, green plants, and natural window light. Shallow depth of field with earthy color palette and positive, productive mood. Soft natural lighting, rule of thirds composition."

**Hero Image 2 (Secondary)**
- **Resolution:** 800x1000
- **Aspect Ratio:** 4:5
- **Transparent Background:** No
- **Visual Style:** Modern office lifestyle photography
- **Subject:** Two young professionals at desk, woman in light beige suit with engagement ring, man in blue checkered shirt
- **Interaction:** Man handing document to woman, both focused on papers
- **Setting:** Modern office with plants, lamp, bookshelf, minimal decor
- **Composition:** Medium shot, eye-level, centered subjects, shallow depth of field
- **Mood:** Professional, collaborative, focused, approachable
- **Lighting:** Soft natural light from window, gentle shadows
- **Color Palette:** Neutral tones (beige, white, light blue), green from plants
- **Generation Prompt:** "Modern office lifestyle photography of two young professionals at a desk, woman in beige suit with engagement ring, man in blue checkered shirt handing her a document. Collaborative focused interaction. Modern office setting with plants, desk lamp, bookshelf. Soft natural window light, neutral color palette, professional and approachable mood. Medium shot, eye-level, shallow depth of field."

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| "WE ARE" | Split text reveal | translateY(100%→0) per character | 600ms | 0ms | expo-out |
| Rotating words | 3D flip carousel | rotateX(-90deg→0), opacity(0→1) | 500ms | 200ms | expo-out |
| "THINK IT" | Character cascade | translateY(120%→0) per letter, blur(10px→0) | 800ms | 400ms | expo-out |
| "MEDIA" | Blur-in reveal | blur(20px→0), opacity(0→1) | 600ms | 800ms | smooth |
| Hero Image 1 | Scale + 3D tilt | scale(1.2→1), rotateX(5deg→0), translateY(50px→0) | 1000ms | 600ms | dramatic |
| Hero Image 2 | Slide from right | translateX(100px→0), opacity(0→1) | 800ms | 800ms | expo-out |
| CTA Button | Pop with ring | scale(0→1.1→1), orbital ring expands | 500ms | 1000ms | elastic |
| Marquee | Slide in from right | translateX(100%→0) | 1000ms | 1200ms | expo-out |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| 0-50vh | Hero Image 1 | Parallax + tilt | 0% | 100% | translateY(0→-80px), rotateY(0→-5deg) |
| 0-50vh | Hero Image 2 | Parallax faster | 0% | 100% | translateY(0→-120px), rotateY(0→5deg) |
| 0-50vh | Text content | Fade out + rise | 0% | 100% | opacity(1→0), translateY(0→-50px) |
| 0-100vh | Marquee | Speed increase | 0% | 100% | animation-duration(30s→15s) |
| 0-30vh | Background | Subtle zoom | 0% | 100% | scale(1→1.05) |

#### Continuous Animations

**Rotating Words Carousel:**
- Words stack vertically, rotating with 3D flip
- Each word: `rotateX(0→-90deg)` out, next word `rotateX(90deg→0)` in
- Duration: 800ms per transition
- Interval: 2500ms between transitions
- Auto-play with pause on hover

**Marquee Motion:**
- Infinite horizontal scroll: `translateX(0→-50%)`
- Duration: 25s linear infinite
- Duplicated content for seamless loop
- Speed increases on scroll (progressive)

**CTA Orbital Ring:**
- Thin ring orbits around button: `rotate(0→360deg)`
- Duration: 8s linear infinite
- Ring has gradient stroke: `conic-gradient(transparent, #0082f3, transparent)`
- On hover: ring expands outward `scale(1→1.3)` and speeds up

**Floating Images:**
- Subtle Y-axis float: `translateY(sin(time) * 10px)`
- Duration: 6s ease-in-out infinite
- Slight rotation oscillation: `rotate(sin(time * 0.7) * 2deg)`

#### Interaction Effects

**CTA Button:**
- Magnetic pull toward cursor (CSS transform on :hover)
- Text scrambles on hover: "LET'S TALK" → random characters → "LET'S TALK"
- Duration: 400ms
- Background inverts: white → black, text: black → white
- Orbital ring accelerates and expands

**Image Hover:**
- 3D tilt toward cursor (max 8deg on X/Y axes)
- Scale: 1 → 1.03
- Shadow deepens: `box-shadow: 0 20px 60px rgba(0,0,0,0.3)`
- Duration: 300ms ease-out

### Advanced Effects

#### 3D Elements

**Hero Image 3D Transform:**
```css
.hero-image-wrapper {
  transform-style: preserve-3d;
  perspective: 1000px;
}

.hero-image:hover {
  transform: rotateX(var(--rotateX, 0deg)) rotateY(var(--rotateY, 0deg)) translateZ(20px);
  transition: transform 0.3s ease-out;
}
```
- Uses CSS custom properties set via JS on mousemove (throttled)
- Maximum rotation: ±8 degrees
- Subtle translateZ for depth pop

#### Particle System (Hero Background)

**Connected Nodes Network:**
- 40-60 floating particles (circles, 2-4px)
- Particles drift slowly with Brownian motion
- Lines connect particles within 100px distance
- Connection lines: 1px, rgba(0,130,243,0.15)
- On mouse proximity: particles gently repel/avoid cursor
- Particles fade in/out at edges (edge culling)

```javascript
// Particle configuration
{
  count: 50,
  size: { min: 2, max: 4 },
  speed: 0.3,
  connectionDistance: 100,
  connectionColor: 'rgba(0, 130, 243, 0.15)',
  mouseRepelDistance: 150,
  mouseRepelStrength: 0.5
}
```

#### SVG Path Animations

**Decorative Line Drawing:**
- Curved SVG path behind hero text
- Stroke draws on scroll: `stroke-dashoffset: 100% → 0%`
- Duration: 1500ms
- Path follows word shapes organically

---

## Section 3: About

### Layout

**Asymmetric Split with Overlap:**
- Left column: 45% width, text content with staggered reveal
- Right column: 55% width, image with parallax
- Columns overlap by 10% creating depth
- Decorative elements orbit around content

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  WE ARE THINK IT          ╔════════════════════════════╗    │
│                           ║                            ║    │
│  We are a creative        ║     [About Image]          ║    │
│  agency that helps        ║     with parallax          ║    │
│  brands dominate...       ║     and mask reveal        ║    │
│                           ║                            ║    │
│  → BRANDING               ╚════════════════════════════╝    │
│  → SOCIAL MEDIA             ↓ floating badge                │
│  → WEB DESIGN                                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Content

**Section Label:** "WE ARE THINK IT"

**Description:** "We are a creative agency that helps brands dominate their online presence through stunning, conversion-focused web design combined with proven SEO, link building, content marketing, and online revenue optimization strategies."

**Service Links:**
- → BRANDING
- → SOCIAL MEDIA
- → WEB DESIGN

### Images

**About Section Image**
- **Resolution:** 800x1000
- **Aspect Ratio:** 4:5
- **Transparent Background:** No
- **Visual Style:** Modern office lifestyle photography
- **Subject:** Two young professionals at desk, woman in light beige suit with engagement ring, man in blue checkered shirt
- **Interaction:** Man handing document to woman, both focused on papers
- **Setting:** Modern office with plants, lamp, bookshelf, minimal decor
- **Composition:** Medium shot, eye-level, centered subjects, shallow depth of field
- **Mood:** Professional, collaborative, focused, approachable
- **Lighting:** Soft natural light from window, gentle shadows
- **Color Palette:** Neutral tones (beige, white, light blue), green from plants
- **Generation Prompt:** "Modern office lifestyle photography of two young professionals at a desk, woman in beige suit with engagement ring, man in blue checkered shirt handing her a document. Collaborative focused interaction. Modern office setting with plants, desk lamp, bookshelf. Soft natural window light, neutral color palette, professional and approachable mood. Medium shot, eye-level, shallow depth of field."

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| Section Label | Clip-path reveal | inset(0 100% 0 0 → 0 0% 0 0) | 600ms | 0ms | expo-out |
| Description | Line-by-line fade | opacity(0→1), translateY(20px→0) per line | 500ms | 200ms | expo-out |
| Service Links | Stagger slide | translateX(-30px→0), opacity(0→1) | 400ms | 100ms stagger | expo-out |
| Image | Mask reveal + scale | clip-path circle(0%→100%), scale(1.1→1) | 1000ms | 300ms | dramatic |
| Floating Badge | Pop + float | scale(0→1), then floating animation | 500ms | 800ms | elastic |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Section enter | Image | Parallax rise | 0% | 100% | translateY(50px→-50px) |
| Section enter | Text column | Subtle rise | 0% | 100% | translateY(30px→-20px) |
| Section enter | Badge | Float orbit | 0% | 100% | Circular path around image corner |
| 50% through | Service links | Highlight | 50% | 70% | color(#000→#0082f3→#000) |

#### Continuous Animations

**Floating Badge:**
- Orbits around bottom-right corner of image
- Path: elliptical, 100px x-axis, 60px y-axis
- Duration: 12s linear infinite
- Subtle scale breathing: `scale(1→1.05→1)` every 3s

**Service Link Arrows:**
- Arrow slides right and returns: `translateX(0→10px→0)`
- Duration: 1500ms per link
- Staggered: 500ms between each
- Infinite loop

#### Interaction Effects

**Service Link Hover:**
- Arrow extends further: `translateX(0→20px)`
- Text color shifts: `#000 → #0082f3`
- Underline draws from left: `scaleX(0→1)`
- Duration: 300ms ease-out

**Image Hover:**
- 3D tilt effect (CSS :hover only)
- Shadow deepens and spreads
- Subtle scale: `scale(1→1.02)`

### Advanced Effects

#### Image Mask Reveal
- Circular clip-path expands from center on scroll trigger
- `clip-path: circle(0% at 50% 50%) → circle(100% at 50% 50%)`
- Duration: 1000ms expo-out

#### Decorative Elements
- Thin curved lines orbit around section (SVG paths)
- Lines draw on scroll: `stroke-dashoffset: 100% → 0%`
- Color: rgba(0,130,243,0.2)

---

## Section 4: Services

### Layout

**Horizontal Scroll Gallery with 3D Cards:**
- Section transforms to horizontal scroll on desktop
- Cards arranged in perspective 3D space
- Active card scales up and centers
- Background color shifts with each card focus

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│  SERVICES                                                   │
│                                                             │
│  ← [PREV CARD]    ╔═══════════════╗    [NEXT CARD] →       │
│                   ║               ║                         │
│    ╔══════════════║   ACTIVE      ╠══════════════╗         │
│    ║              ║   CARD        ║              ║         │
│    ║  [Image]     ║   with 3D     ║   [Image]    ║         │
│    ║              ║   tilt        ║              ║         │
│    ╚══════════════║               ╠══════════════╝         │
│                   ╚═══════════════╝                         │
│                                                             │
│  01 / 04          ←── Progress indicator                    │
└─────────────────────────────────────────────────────────────┘
```

### Content

**Section Title:** "SERVICES"

**Service Cards:**

1. **BRANDING**
   - "We design quirky logo, brochure, business card and other marketing collaterals to attract your customers."
   
2. **SOCIAL MEDIA**
   - "We manage your social media handles to improve your brand's authority and get more inbound traffic by creating engaging content & high impact visuals."
   
3. **WEB DESIGN**
   - "Be it static, dynamic or responsive website, we can design or redevelop all types of them from scratch."
   
4. **MARKETING**
   - "Improve your brand recognition, loyalty, conversion rates and rank better on search engines all that, with reduced costs."

### Images

**Service 1 - Branding Image**
- **Resolution:** 800x600
- **Aspect Ratio:** 4:3
- **Transparent Background:** No
- **Visual Style:** Modern lifestyle photography, candid workspace
- **Subject:** Young woman with curly hair and glasses, wearing olive-green shirt, sitting cross-legged at desk with laptop, smiling naturally at camera
- **Setting:** Home office with corkboard, sticky notes, plants, window with natural light
- **Composition:** Rule of thirds, centered subject, shallow depth of field
- **Mood:** Positive, productive, welcoming, approachable
- **Lighting:** Soft natural window light, even illumination
- **Color Palette:** Earthy tones (olive green, beige, brown), pops of color from sticky notes
- **Generation Prompt:** "Modern lifestyle photography of a young woman with curly hair and glasses wearing an olive-green shirt, sitting cross-legged at a desk with a laptop, smiling naturally at camera. Home office setting with corkboard, colorful sticky notes, green plants, and natural window light. Shallow depth of field with earthy color palette and positive, productive mood. Soft natural lighting, rule of thirds composition."

**Service 2 - Social Media Image**
- **Resolution:** 800x600
- **Aspect Ratio:** 4:3
- **Transparent Background:** No
- **Visual Style:** Modern office lifestyle photography
- **Subject:** Two young professionals at desk, woman in light beige suit with engagement ring, man in blue checkered shirt
- **Interaction:** Man handing document to woman, both focused on papers
- **Setting:** Modern office with plants, lamp, bookshelf, minimal decor
- **Composition:** Medium shot, eye-level, centered subjects, shallow depth of field
- **Mood:** Professional, collaborative, focused, approachable
- **Lighting:** Soft natural light from window, gentle shadows
- **Color Palette:** Neutral tones (beige, white, light blue), green from plants
- **Generation Prompt:** "Modern office lifestyle photography of two young professionals at a desk, woman in beige suit with engagement ring, man in blue checkered shirt handing her a document. Collaborative focused interaction. Modern office setting with plants, desk lamp, bookshelf. Soft natural window light, neutral color palette, professional and approachable mood. Medium shot, eye-level, shallow depth of field."

**Service 3 - Web Design Image**
- **Resolution:** 800x600
- **Aspect Ratio:** 4:3
- **Transparent Background:** No
- **Visual Style:** Modern lifestyle photography, candid workspace
- **Subject:** Young woman with curly hair and glasses, wearing olive-green shirt, sitting cross-legged at desk with laptop, smiling naturally at camera
- **Setting:** Home office with corkboard, sticky notes, plants, window with natural light
- **Composition:** Rule of thirds, centered subject, shallow depth of field
- **Mood:** Positive, productive, welcoming, approachable
- **Lighting:** Soft natural window light, even illumination
- **Color Palette:** Earthy tones (olive green, beige, brown), pops of color from sticky notes
- **Generation Prompt:** "Modern lifestyle photography of a young woman with curly hair and glasses wearing an olive-green shirt, sitting cross-legged at a desk with a laptop, smiling naturally at camera. Home office setting with corkboard, colorful sticky notes, green plants, and natural window light. Shallow depth of field with earthy color palette and positive, productive mood. Soft natural lighting, rule of thirds composition."

**Service 4 - Marketing Image**
- **Resolution:** 800x600
- **Aspect Ratio:** 4:3
- **Transparent Background:** No
- **Visual Style:** Modern office lifestyle photography
- **Subject:** Two young professionals at desk, woman in light beige suit with engagement ring, man in blue checkered shirt
- **Interaction:** Man handing document to woman, both focused on papers
- **Setting:** Modern office with plants, lamp, bookshelf, minimal decor
- **Composition:** Medium shot, eye-level, centered subjects, shallow depth of field
- **Mood:** Professional, collaborative, focused, approachable
- **Lighting:** Soft natural light from window, gentle shadows
- **Color Palette:** Neutral tones (beige, white, light blue), green from plants
- **Generation Prompt:** "Modern office lifestyle photography of two young professionals at a desk, woman in beige suit with engagement ring, man in blue checkered shirt handing her a document. Collaborative focused interaction. Modern office setting with plants, desk lamp, bookshelf. Soft natural window light, neutral color palette, professional and approachable mood. Medium shot, eye-level, shallow depth of field."

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| Section title | Split text reveal | translateY(100%→0) per character | 600ms | 0ms | expo-out |
| First card | 3D rotate in | rotateY(-45deg→0), translateZ(-100px→0) | 800ms | 200ms | expo-out |
| Progress indicator | Draw on | scaleX(0→1) | 600ms | 400ms | expo-out |
| Card images | Mask reveal | clip-path: inset(100% 0 0 0 → 0) | 700ms | 300ms | expo-out |

#### Scroll Effects (Horizontal Scroll Mode)
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Section pin | Container | Horizontal scroll | 0% | 100% | translateX(0→-300%) |
| Per card | Active card | Scale up | enter | center | scale(0.85→1), translateZ(-50px→0) |
| Per card | Inactive cards | Scale down + blur | center | exit | scale(1→0.85), filter(blur(0→2px)) |
| Per card | Card number | Highlight | enter | center | color(#7a7a7a→#000) |
| Per card | Background | Color shift | enter | exit | subtle hue rotation |

#### Continuous Animations

**Card Number Glow:**
- Active card number has subtle pulse
- `text-shadow: 0 0 0 → 0 0 20px rgba(0,130,243,0.3)`
- Duration: 2s ease-in-out infinite

**Progress Bar Fill:**
- Fills based on scroll progress through section
- Smooth interpolation between cards
- Color: #0082f3

#### Interaction Effects

**Card Hover (Non-Active):**
- Scale: `scale(0.85→0.9)`
- Brightness increase: `filter(brightness(1→1.1))`
- Duration: 300ms ease-out

**Active Card Image Hover:**
- 3D tilt toward cursor (CSS :hover)
- Scale: `scale(1→1.03)`
- Shadow deepens

**Arrow Navigation Hover:**
- Arrow icon slides: `translateX(0→10px)`
- Background circle scales: `scale(1→1.1)`
- Duration: 200ms ease-out

### Advanced Effects

#### 3D Card Stack
```css
.services-container {
  perspective: 2000px;
  transform-style: preserve-3d;
}

.service-card {
  transform: rotateY(var(--card-rotation, 0deg)) translateZ(var(--card-depth, 0px));
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.service-card.active {
  --card-rotation: 0deg;
  --card-depth: 0px;
}

.service-card.prev {
  --card-rotation: 15deg;
  --card-depth: -100px;
}

.service-card.next {
  --card-rotation: -15deg;
  --card-depth: -100px;
}
```

#### Image Reveal Mask
- Diagonal clip-path reveal: `polygon(0 100%, 0 100%, 0 100%) → polygon(0 0, 100% 0, 100% 100%, 0 100%)`
- Duration: 800ms expo-out
- Triggered on scroll into view

---

## Section 5: Projects

### Layout

**3D Carousel with Depth:**
- Projects displayed in circular 3D carousel
- Active project faces forward, full size
- Adjacent projects rotate away with perspective
- Scroll or drag to rotate carousel

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  FEATURED PROJECTS                                          │
│                                                             │
│        ╔═══════════════╗                                    │
│       ╱                 ╲                                   │
│      ╱   [PREV]          ╲                                  │
│     ╱    rotated          ╲                                 │
│    ╱                        ╲    ╔═══════════════╗         │
│   ╱                          ╲   ║               ║         │
│  ╱   ╔═══════════════╗        ╲  ║   ACTIVE      ║   [NEXT│
│     ║               ║           ║   PROJECT     ║   rotated│
│     ║   ACTIVE      ║           ║               ║   away   │
│     ║   PROJECT     ║           ╚═══════════════╝          │
│     ║               ║                  ╲                   │
│     ╚═══════════════╝                   ╲                  │
│                                          ╲                 │
│                                           ╲                │
│                                                             │
│  ← ● ● ● ● →  ←── Carousel indicators                      │
└─────────────────────────────────────────────────────────────┘
```

### Content

**Section Title:** "FEATURED PROJECTS"

**Project Cards:**
1. **PROJECT ALPHA** - Branding, Web Design
2. **PROJECT BETA** - Social Media, Marketing
3. **PROJECT GAMMA** - Development, SEO
4. **PROJECT DELTA** - Full Campaign

### Images

**Project 1 Image**
- **Resolution:** 1200x800
- **Aspect Ratio:** 3:2
- **Transparent Background:** No
- **Visual Style:** Modern lifestyle photography, candid workspace
- **Subject:** Young woman with curly hair and glasses, wearing olive-green shirt, sitting cross-legged at desk with laptop, smiling naturally at camera
- **Setting:** Home office with corkboard, sticky notes, plants, window with natural light
- **Composition:** Rule of thirds, centered subject, shallow depth of field
- **Mood:** Positive, productive, welcoming, approachable
- **Lighting:** Soft natural window light, even illumination
- **Color Palette:** Earthy tones (olive green, beige, brown), pops of color from sticky notes
- **Generation Prompt:** "Modern lifestyle photography of a young woman with curly hair and glasses wearing an olive-green shirt, sitting cross-legged at a desk with a laptop, smiling naturally at camera. Home office setting with corkboard, colorful sticky notes, green plants, and natural window light. Shallow depth of field with earthy color palette and positive, productive mood. Soft natural lighting, rule of thirds composition."

**Project 2 Image**
- **Resolution:** 1200x800
- **Aspect Ratio:** 3:2
- **Transparent Background:** No
- **Visual Style:** Modern office lifestyle photography
- **Subject:** Two young professionals at desk, woman in light beige suit with engagement ring, man in blue checkered shirt
- **Interaction:** Man handing document to woman, both focused on papers
- **Setting:** Modern office with plants, lamp, bookshelf, minimal decor
- **Composition:** Medium shot, eye-level, centered subjects, shallow depth of field
- **Mood:** Professional, collaborative, focused, approachable
- **Lighting:** Soft natural light from window, gentle shadows
- **Color Palette:** Neutral tones (beige, white, light blue), green from plants
- **Generation Prompt:** "Modern office lifestyle photography of two young professionals at a desk, woman in beige suit with engagement ring, man in blue checkered shirt handing her a document. Collaborative focused interaction. Modern office setting with plants, desk lamp, bookshelf. Soft natural window light, neutral color palette, professional and approachable mood. Medium shot, eye-level, shallow depth of field."

**Project 3 Image**
- **Resolution:** 1200x800
- **Aspect Ratio:** 3:2
- **Transparent Background:** No
- **Visual Style:** Modern lifestyle photography, candid workspace
- **Subject:** Young woman with curly hair and glasses, wearing olive-green shirt, sitting cross-legged at desk with laptop, smiling naturally at camera
- **Setting:** Home office with corkboard, sticky notes, plants, window with natural light
- **Composition:** Rule of thirds, centered subject, shallow depth of field
- **Mood:** Positive, productive, welcoming, approachable
- **Lighting:** Soft natural window light, even illumination
- **Color Palette:** Earthy tones (olive green, beige, brown), pops of color from sticky notes
- **Generation Prompt:** "Modern lifestyle photography of a young woman with curly hair and glasses wearing an olive-green shirt, sitting cross-legged at a desk with a laptop, smiling naturally at camera. Home office setting with corkboard, colorful sticky notes, green plants, and natural window light. Shallow depth of field with earthy color palette and positive, productive mood. Soft natural lighting, rule of thirds composition."

**Project 4 Image**
- **Resolution:** 1200x800
- **Aspect Ratio:** 3:2
- **Transparent Background:** No
- **Visual Style:** Modern office lifestyle photography
- **Subject:** Two young professionals at desk, woman in light beige suit with engagement ring, man in blue checkered shirt
- **Interaction:** Man handing document to woman, both focused on papers
- **Setting:** Modern office with plants, lamp, bookshelf, minimal decor
- **Composition:** Medium shot, eye-level, centered subjects, shallow depth of field
- **Mood:** Professional, collaborative, focused, approachable
- **Lighting:** Soft natural light from window, gentle shadows
- **Color Palette:** Neutral tones (beige, white, light blue), green from plants
- **Generation Prompt:** "Modern office lifestyle photography of two young professionals at a desk, woman in beige suit with engagement ring, man in blue checkered shirt handing her a document. Collaborative focused interaction. Modern office setting with plants, desk lamp, bookshelf. Soft natural window light, neutral color palette, professional and approachable mood. Medium shot, eye-level, shallow depth of field."

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| Section title | Character scatter | Each char from random position | 800ms | 0ms | expo-out |
| Carousel container | 3D rotation in | rotateY(90deg→0), opacity(0→1) | 1000ms | 300ms | dramatic |
| Active project | Scale up | scale(0.8→1), translateZ(-100px→0) | 800ms | 500ms | expo-out |
| Side projects | Rotate to position | rotateY(±45deg→±30deg) | 800ms | 600ms | expo-out |
| Indicators | Pop in | scale(0→1) | 400ms | 800ms | bounce |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Section enter | Carousel | Rotation on scroll | 0% | 100% | rotateY(0→-90deg) per project |
| Per project | Active card | Focus state | enter | center | scale(0.8→1), brightness(0.8→1) |
| Per project | Background | Color shift | enter | exit | subtle hue change |

#### Continuous Animations

**Carousel Auto-Rotation:**
- Rotates every 5 seconds if no user interaction
- Smooth interpolation between positions
- Pauses on hover

**Active Card Glow:**
- Subtle shadow pulse: `box-shadow: 0 0 0 → 0 0 40px rgba(0,130,243,0.2)`
- Duration: 3s ease-in-out infinite

#### Interaction Effects

**Card Hover (Active):**
- 3D tilt toward cursor (CSS :hover)
- Image zoom: `scale(1→1.05)`
- "View Project" button slides up from bottom

**Indicator Hover:**
- Scale: `scale(1→1.3)`
- Color fill transition

**Drag/Swipe:**
- Carousel follows finger/cursor with momentum
- Spring physics on release
- Snaps to nearest project

### Advanced Effects

#### 3D Carousel
```css
.carousel-container {
  perspective: 2000px;
  transform-style: preserve-3d;
}

.project-card {
  transform: rotateY(var(--card-angle, 0deg)) translateZ(400px);
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-card.active {
  --card-angle: 0deg;
  transform: rotateY(0deg) translateZ(500px) scale(1.1);
}

.project-card.prev {
  --card-angle: -30deg;
}

.project-card.next {
  --card-angle: 30deg;
}
```

#### Image Reveal with Glitch
- On card change: brief glitch effect (2-3 frame offset)
- RGB split: `text-shadow: -2px 0 red, 2px 0 blue`
- Duration: 100ms
- Adds dynamic energy to transitions

---

## Section 6: Contact

### Layout

**Split Screen with Form Animation:**
- Left: Large headline with animated text
- Right: Contact form with floating labels and focus animations
- Form fields animate on interaction
- Submit button has loading state animation

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  LET'S WORK              ┌─────────────────────────────┐    │
│  TOGETHER                │ Name    _________________   │    │
│                          │                            │    │
│  [Animated word          │ Email   _________________   │    │
│   carousel]              │                            │    │
│                          │ Service ▼ _______________   │    │
│                          │                            │    │
│                          │ Message                      │    │
│                          │ ┌────────────────────────┐   │    │
│                          │ │                        │   │    │
│                          │ │                        │   │    │
│                          │ └────────────────────────┘   │    │
│                          │                            │    │
│                          │     [SUBMIT →]              │    │
│                          └─────────────────────────────┘    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Content

**Headline (Rotating):**
- "LET'S WORK TOGETHER"
- "START A PROJECT"
- "GET IN TOUCH"
- "LET'S CREATE"

**Form Fields:**
- Name (text input)
- Email (email input, required)
- Service (dropdown: Branding, Social Media, Web Design, Marketing)
- Message (textarea)
- Submit button: "SEND MESSAGE →"

**Contact Info:**
- Phone: "+1 (555) 123-4567"
- Email: "hello@thinkit.media"
- Address: "123 Creative Street, Design City, DC 12345"

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| Headline | Word-by-word reveal | translateY(100%→0) per word | 600ms | 100ms stagger | expo-out |
| Form container | Slide from right | translateX(100px→0), opacity(0→1) | 800ms | 300ms | expo-out |
| Form fields | Stagger reveal | translateY(30px→0), opacity(0→1) | 500ms | 100ms stagger | expo-out |
| Submit button | Pop in | scale(0.8→1), opacity(0→1) | 400ms | 800ms | bounce |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Section enter | Headline | Subtle parallax | 0% | 100% | translateY(0→-30px) |
| Section enter | Form | Counter-parallax | 0% | 100% | translateY(0→20px) |

#### Continuous Animations

**Headline Carousel:**
- Same as hero: 3D flip rotation
- Duration: 800ms per transition
- Interval: 3000ms
- Pause on form focus

**Floating Labels:**
- When field has content: label floats above
- Animation: `translateY(0→-25px), scale(1→0.85)`
- Color transition: `#7a7a7a → #0082f3`

#### Interaction Effects

**Input Focus:**
- Border color: `#d8d8d8 → #0082f3`
- Label floats up (if not empty)
- Subtle glow: `box-shadow: 0 0 0 3px rgba(0,130,243,0.1)`
- Duration: 200ms ease-out

**Submit Button Hover:**
- Background: `#000 → #0082f3`
- Arrow slides right: `translateX(0→5px)`
- Scale: `scale(1→1.02)`
- Duration: 300ms ease-out

**Submit Button Click (Loading):**
- Text fades, spinner appears
- Button width contracts slightly
- Spinner rotation: continuous
- Duration: until submission complete

**Submit Success:**
- Button expands to green
- Checkmark icon appears
- Confetti burst (subtle, 10-15 particles)
- Text: "MESSAGE SENT!"

### Advanced Effects

#### Form Field Focus Animation
```css
.form-field {
  position: relative;
}

.form-field::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #0082f3;
  transition: width 0.3s ease-out;
}

.form-field:focus-within::after {
  width: 100%;
}

.form-label {
  transition: transform 0.2s ease-out, color 0.2s ease-out;
}

.form-field:focus-within .form-label,
.form-input:not(:placeholder-shown) + .form-label {
  transform: translateY(-25px) scale(0.85);
  color: #0082f3;
}
```

#### Success Confetti
- 15 particles on successful submission
- Colors: #0082f3, #000000, #ffffff
- Burst from button center
- Gravity + fade out animation
- Duration: 1000ms

---

## Section 7: Footer

### Layout

**Oversized Typography with Reveal:**
- Massive "THINK IT" text spanning full width
- Links arranged in floating clusters
- Social icons with orbital hover effect

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  THINK IT                                                   │
│  ═══════════════════════════════════════════════════════   │
│  MEDIA                                                      │
│                                                             │
│  Home  About  Services  Projects  Contact                   │
│                                                             │
│  [fb]  [ig]  [tw]  [li]  ←── Orbital hover                  │
│                                                             │
│  © 2024 Think It Media. All rights reserved.                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Content

**Footer Brand:** "THINK IT" (massive, 15vw)
**Footer Sub:** "MEDIA"

**Navigation Links:**
- Home
- About
- Services
- Projects
- Contact

**Social Links:**
- Facebook
- Instagram
- Twitter
- LinkedIn

**Copyright:** "© 2024 Think It Media. All rights reserved."

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| "THINK IT" | Character reveal | Each char: translateY(100%→0), rotateX(-90deg→0) | 800ms | 50ms stagger | expo-out |
| "MEDIA" | Slide from right | translateX(100px→0), opacity(0→1) | 600ms | 600ms | expo-out |
| Border line | Draw from center | scaleX(0→1) | 800ms | 400ms | expo-out |
| Nav links | Stagger fade | opacity(0→1), translateY(20px→0) | 400ms | 100ms stagger | expo-out |
| Social icons | Pop in | scale(0→1) | 300ms | 50ms stagger | bounce |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Footer enter | "THINK IT" | Scale down | 0% | 100% | scale(1.2→1) |
| Footer enter | "MEDIA" | Slide in | 0% | 50% | translateX(50px→0) |

#### Interaction Effects

**Nav Link Hover:**
- Underline draws from left: `scaleX(0→1)`
- Text shifts up slightly: `translateY(0→-2px)`
- Duration: 250ms ease-out

**Social Icon Hover:**
- Orbital ring appears and rotates
- Icon scales: `scale(1→1.2)`
- Background fills: `transparent → #0082f3`
- Duration: 300ms ease-out

**Brand Hover:**
- Letters spread: `letter-spacing(0→10px)`
- Subtle glow: `text-shadow(0 0 0 → 0 0 40px rgba(0,130,243,0.3))`
- Duration: 500ms ease-out

### Advanced Effects

#### Orbital Social Icons
```css
.social-icon {
  position: relative;
}

.social-icon::before {
  content: '';
  position: absolute;
  inset: -8px;
  border: 1px solid #0082f3;
  border-radius: 50%;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.3s ease-out;
}

.social-icon:hover::before {
  opacity: 1;
  transform: scale(1);
  animation: orbit 3s linear infinite;
}

@keyframes orbit {
  from { transform: scale(1) rotate(0deg); }
  to { transform: scale(1) rotate(360deg); }
}
```

---

## Technical Implementation Notes

### Required Libraries

**Core Animation:**
- GSAP 3.x with ScrollTrigger plugin
- SplitType for text splitting
- Lenis for smooth scrolling

**3D Effects:**
- CSS 3D transforms (preferred for performance)
- Three.js for hero particle system only

**Utilities:**
- Intersection Observer API (native)
- CSS Custom Properties for dynamic values

### Performance Optimizations

**Critical Rules:**
- ✅ Use `transform` and `opacity` for all animations
- ✅ Apply `will-change` before animation, remove after
- ✅ Use CSS `:hover` for mouse effects, NOT mousemove listeners
- ✅ Throttle any required mouse events to 16ms (60fps)
- ✅ Use `contain: layout style paint` on animated sections
- ✅ Implement `content-visibility: auto` for off-screen sections
- ✅ Use passive event listeners: `{ passive: true }`

**Avoid:**
- ❌ Animating `width`, `height`, `top`, `left`
- ❌ Blur filters during scroll
- ❌ setState in mousemove or RAF loops
- ❌ Unthrottled mouse tracking
- ❌ Heavy particle collision detection

### Accessibility

**Reduced Motion Support:**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .particle-system {
    display: none;
  }
}
```

**Focus States:**
- All interactive elements have visible focus indicators
- Focus rings: 2px solid #0082f3 with 2px offset
- Skip-to-content link for keyboard navigation

### Browser Support

**Feature Detection:**
```javascript
// Check for 3D transform support
const supports3D = CSS.supports('transform-style', 'preserve-3d');

// Check for scroll-timeline
const supportsScrollTimeline = CSS.supports('animation-timeline', 'scroll()');

// Fallback for older browsers
if (!supports3D) {
  document.body.classList.add('no-3d');
}
```

**Progressive Enhancement:**
- Base experience works without JS
- Animations enhance but don't block content
- Fallback to simpler transitions on older browsers

---

## Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 991px
- **Desktop**: > 991px

### Mobile Adaptations

**Hero:**
- Single column layout
- Reduced particle count (20)
- Simplified 3D effects
- Touch-friendly CTAs (min 44px tap target)

**Services:**
- Vertical scroll instead of horizontal
- Card stack with swipe gestures
- Simplified animations

**Projects:**
- Swipeable carousel
- No 3D rotation on mobile
- Full-width project cards

**Contact:**
- Stacked layout
- Larger form fields for touch
- Simplified animations

### Animation Scaling

**Desktop (Full Experience):**
- All 3D effects enabled
- Full particle system
- Complex scroll animations
- Hover interactions

**Tablet (Balanced):**
- Reduced 3D depth
- Simplified particles (30)
- Maintained scroll animations
- Touch + hover support

**Mobile (Performance Focused):**
- No 3D transforms
- No particles
- Essential scroll animations only
- Touch-optimized interactions
- Reduced animation durations

---

## Animation Value Reference

### Movement Magnitudes
| Effect Type | Range | Notes |
|-------------|-------|-------|
| Entrance slides | 30-100px | Subtle but noticeable |
| Scale effects | 0.95x - 1.05x | Refined, not jarring |
| Rotations | 3° - 15° | Sophisticated angles |
| 3D depth (translateZ) | 50px - 500px | Carousel dependent |
| Parallax range | 30px - 120px | Layer dependent |

### Timing Reference
| Animation Type | Duration | Easing |
|----------------|----------|--------|
| Micro-interactions | 150-200ms | ease-out |
| Hover transitions | 200-300ms | ease-out |
| Element entrances | 400-600ms | expo-out |
| Section reveals | 600-800ms | expo-out |
| Complex choreography | 800-1200ms | dramatic |
| Ambient loops | 15s - 30s | ease-in-out |

### Stagger Patterns
| Pattern | Delay | Use Case |
|---------|-------|----------|
| Cascade | 100ms | Top-to-bottom reveals |
| Ripple | 80ms | Center-out animations |
| Wave | 120ms | Horizontal sequences |
| Explosion | 50ms | Rapid-fire effects |

---

## Quality Checklist

Before launch, verify:

- [ ] All animations run at 60fps
- [ ] Reduced motion preferences respected
- [ ] All images preserved exactly as specified
- [ ] Typography uses original fonts
- [ ] Color palette maintained
- [ ] Mobile experience optimized
- [ ] Focus states visible on all interactives
- [ ] No layout shifts during animations
- [ ] Particle system doesn't overwhelm
- [ ] Text remains readable during all animations
- [ ] Brand essence amplified, not diluted
