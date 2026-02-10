# Veya v2 — Complete Design Specification

> Premium AI Astrology App · Light Mode · React Native
> Version 2.0 · February 2026

---

## Table of Contents
1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Component Design Specs](#component-design-specs)
6. [Animation Specs](#animation-specs)
7. [Micro-interactions](#micro-interactions)
8. [Icon & Illustration Style](#icon--illustration-style)
9. [Screen-by-Screen Visual Description](#screen-by-screen-visual-description)
10. [Design Inspirations](#design-inspirations)

---

## Design Philosophy

Veya v2 is a **luminous, ethereal, warm** astrology experience. It blends:
- **Co-Star's** stark minimalism and blunt voice
- **The Pattern's** psychological depth and dark mystique (inverted to light)
- **CHANI's** warmth, healing energy, and editorial quality
- **Calm/Headspace's** premium light-mode serenity

**Core Principles:**
1. **Light as the medium** — soft whites, warm ivories, gentle lavenders
2. **Celestial elegance** — subtle gradients that evoke dawn/dusk skies
3. **Breathing space** — generous whitespace, never cluttered
4. **Tactile depth** — soft shadows, glassmorphism, 3D elements via Spline
5. **Living UI** — subtle animations make the interface feel alive

---

## Color System

### Primary Palette

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#6B4EFF` | Main brand purple — buttons, active states, links |
| `primaryLight` | `#8B73FF` | Hover/lighter variant |
| `primaryDark` | `#5038CC` | Pressed state |
| `primaryMuted` | `#EDE8FF` | Subtle purple backgrounds |

### Secondary Palette

| Token | Hex | Usage |
|---|---|---|
| `secondary` | `#FF6B9D` | Accent pink — highlights, badges, love/compatibility |
| `secondaryLight` | `#FF8FB8` | Light variant |
| `secondaryMuted` | `#FFF0F5` | Pink tinted backgrounds |

### Background Colors

| Token | Hex | Usage |
|---|---|---|
| `bgPrimary` | `#FEFCFA` | Main screen background (warm off-white) |
| `bgSecondary` | `#F8F5F1` | Card backgrounds, secondary surfaces |
| `bgTertiary` | `#F0ECE6` | Inset areas, input fields |
| `bgElevated` | `#FFFFFF` | Elevated cards, modals |
| `bgOverlay` | `rgba(0,0,0,0.4)` | Modal backdrop |

### Text Colors

| Token | Hex | Usage |
|---|---|---|
| `textPrimary` | `#1A1520` | Headings, primary content |
| `textSecondary` | `#6B6276` | Body text, descriptions |
| `textTertiary` | `#9B93A8` | Captions, placeholders |
| `textInverse` | `#FFFFFF` | Text on dark/colored backgrounds |
| `textAccent` | `#6B4EFF` | Links, interactive text |

### Zodiac Element Colors

| Element | Signs | Primary | Light | Background |
|---|---|---|---|---|
| **Fire** | Aries, Leo, Sagittarius | `#FF6B35` | `#FF9A6C` | `#FFF3ED` |
| **Earth** | Taurus, Virgo, Capricorn | `#4CAF7D` | `#7ECBA1` | `#EDFAF2` |
| **Air** | Gemini, Libra, Aquarius | `#5BA4E6` | `#8CC3F0` | `#EDF5FC` |
| **Water** | Cancer, Scorpio, Pisces | `#8B5CF6` | `#A88BFA` | `#F3EFFE` |

### Gradient Definitions

```
celestialDawn:     linear-gradient(135deg, #F8F0FF 0%, #FFF5F5 50%, #FFFAF0 100%)
auroraGlow:        linear-gradient(180deg, #EDE8FF 0%, #FEFCFA 100%)
sunriseWarm:       linear-gradient(135deg, #FFF0E6 0%, #FFE6F0 50%, #E6E6FF 100%)
purpleBlush:       linear-gradient(135deg, #6B4EFF 0%, #FF6B9D 100%)
moonlitSilver:     linear-gradient(180deg, #F5F3FF 0%, #FEFCFA 40%, #F8F5F1 100%)
cardShimmer:       linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)
goldAccent:        linear-gradient(135deg, #F6D365 0%, #FDA085 100%)
```

### Status Colors

| Token | Hex | Usage |
|---|---|---|
| `success` | `#34C759` | Completed rituals, positive indicators |
| `warning` | `#FFB836` | Caution, challenging transits |
| `error` | `#FF3B5C` | Errors, destructive actions |
| `info` | `#5BA4E6` | Informational, neutral transits |

---

## Typography

### Font Families

```
displayFont:  "SF Pro Display"    // iOS — headings, display text
bodyFont:     "SF Pro Text"       // iOS — body, captions
monoFont:     "SF Mono"           // Timestamps, data
// Android fallbacks:
displayFont:  "Roboto"
bodyFont:     "Roboto"
```

### Type Scale

| Token | Size | Line Height | Weight | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `display` | 34px | 40px | 700 (Bold) | -0.4px | Hero headings, chart reveal |
| `h1` | 28px | 34px | 700 (Bold) | -0.3px | Screen titles |
| `h2` | 22px | 28px | 600 (Semibold) | -0.2px | Section headings |
| `h3` | 18px | 24px | 600 (Semibold) | -0.1px | Card titles |
| `bodyLarge` | 17px | 24px | 400 (Regular) | 0px | Primary body text |
| `body` | 15px | 22px | 400 (Regular) | 0px | Standard body text |
| `bodySmall` | 13px | 18px | 400 (Regular) | 0.1px | Secondary info |
| `caption` | 12px | 16px | 500 (Medium) | 0.2px | Captions, metadata |
| `overline` | 11px | 14px | 600 (Semibold) | 1.5px | Labels, categories (UPPERCASE) |

### Weight Scale

| Token | Value |
|---|---|
| `regular` | 400 |
| `medium` | 500 |
| `semibold` | 600 |
| `bold` | 700 |

---

## Spacing & Layout

### Spacing Scale

| Token | Value |
|---|---|
| `xs` | 4px |
| `sm` | 8px |
| `md` | 12px |
| `base` | 16px |
| `lg` | 20px |
| `xl` | 24px |
| `2xl` | 32px |
| `3xl` | 48px |
| `4xl` | 64px |

### Border Radius Scale

| Token | Value | Usage |
|---|---|---|
| `none` | 0px | — |
| `sm` | 8px | Small chips, badges |
| `md` | 12px | Input fields, small cards |
| `lg` | 16px | Standard cards |
| `xl` | 20px | Large cards, modals |
| `2xl` | 24px | Feature cards |
| `full` | 9999px | Pills, avatars, circular buttons |

### Card Styles

#### Standard Card
```
backgroundColor: #FFFFFF
borderRadius: 16px
padding: 20px
shadow:
  color: rgba(26, 21, 32, 0.06)
  offset: { x: 0, y: 2 }
  blur: 12px
  spread: 0px
border: 1px solid rgba(107, 78, 255, 0.06)
```

#### Elevated Card
```
backgroundColor: #FFFFFF
borderRadius: 20px
padding: 24px
shadow:
  color: rgba(26, 21, 32, 0.10)
  offset: { x: 0, y: 4 }
  blur: 24px
  spread: -2px
border: 1px solid rgba(107, 78, 255, 0.08)
```

#### Glass Card (Glassmorphism)
```
backgroundColor: rgba(255, 255, 255, 0.72)
borderRadius: 20px
padding: 20px
backdropFilter: blur(20px)
shadow:
  color: rgba(26, 21, 32, 0.05)
  offset: { x: 0, y: 2 }
  blur: 16px
  spread: 0px
border: 1px solid rgba(255, 255, 255, 0.5)
```

#### Inset Card
```
backgroundColor: #F8F5F1
borderRadius: 12px
padding: 16px
shadow: none
border: 1px solid rgba(26, 21, 32, 0.04)
```

### Safe Area Handling
```
topInset: SafeAreaView top + 8px padding
bottomInset: SafeAreaView bottom (for tab bar: 80px + bottom inset)
horizontalPadding: 20px (screen-level)
```

---

## Component Design Specs

### 1. Welcome Screen

**Layout:** `flexDirection: column`, `alignItems: center`, `justifyContent: space-between`, full screen height

**Background:** `celestialDawn` gradient overlaid on `bgPrimary`

#### Hero Area (top 50%)
- **3D Spline Element:** Floating celestial sphere/constellation, 280×280px, centered
  - Slowly rotating (8s per revolution)
  - Subtle glow effect: `boxShadow: 0 0 60px rgba(107, 78, 255, 0.15)`
  - Integration point: `@splinetool/react-spline` via WebView or native bridge (iOS via `spline-ios`)
- **Floating particles:** 12-15 small dots (3-5px), colors from `primaryMuted` and `secondaryMuted`, random float animation

#### Brand Text (below hero)
- **App Name:** "Veya" — `display` (34px), `bold`, `textPrimary`, centered
  - `letterSpacing: 2px`
- **Tagline:** "Your stars, your story" — `bodyLarge` (17px), `regular`, `textSecondary`, centered
  - `marginTop: 8px`

#### Feature Pills (below tagline, `marginTop: 32px`)
- Horizontal scroll, 3 pills visible
- Each pill:
  ```
  backgroundColor: rgba(255, 255, 255, 0.8)
  borderRadius: 9999px
  paddingVertical: 10px
  paddingHorizontal: 16px
  marginRight: 10px
  border: 1px solid rgba(107, 78, 255, 0.1)
  ```
- Pill content: emoji (16px) + label (`caption`, `textSecondary`)
- Examples: "✨ AI Readings" · "🌙 Daily Rituals" · "💫 Birth Chart"

#### CTA Button (bottom, `marginBottom: 48px + safeAreaBottom`)
- **Primary CTA:**
  ```
  background: purpleBlush gradient
  borderRadius: 9999px
  paddingVertical: 18px
  paddingHorizontal: 48px
  shadow:
    color: rgba(107, 78, 255, 0.3)
    offset: { x: 0, y: 4 }
    blur: 20px
  ```
- Text: "Begin Your Journey" — `bodyLarge`, `bold`, `textInverse`
- **Pressed state:** `scale: 0.96`, shadow reduces to blur 12px, `opacity: 0.9`
- **Animation:** Spring `{ tension: 300, friction: 20 }`

#### Secondary Link
- "Already have an account? **Sign In**" — `bodySmall`, `textTertiary`, bold part `textAccent`
- `marginTop: 16px`

---

### 2. Onboarding Screens

**Total Steps:** 5 (Name → Birthday → Birth Time → Birth Place → Preferences)

**Layout:** `flexDirection: column`, `paddingHorizontal: 20px`

#### Progress Bar (top)
```
container:
  marginTop: 12px
  height: 3px
  backgroundColor: #F0ECE6
  borderRadius: 9999px
track:
  height: 3px
  backgroundColor: #6B4EFF
  borderRadius: 9999px
  width: (step / totalSteps) * 100%
  transition: width 400ms ease-out
```

#### Step Indicator
- Emoji icon centered: 48px, `marginTop: 48px`
  - Step 1: 👋 Step 2: 🎂 Step 3: ⏰ Step 4: 📍 Step 5: ✨
- Title: `h1` (28px), `bold`, `textPrimary`, centered, `marginTop: 16px`
- Subtitle: `body` (15px), `regular`, `textSecondary`, centered, `marginTop: 8px`, `maxWidth: 280px`

#### Input Fields
```
container:
  backgroundColor: #F8F5F1
  borderRadius: 12px
  paddingVertical: 16px
  paddingHorizontal: 16px
  marginTop: 32px
  border: 1.5px solid transparent
label:
  overline style, textTertiary, marginBottom: 4px
value:
  h3 (18px), semibold, textPrimary
focused:
  border: 1.5px solid #6B4EFF
  backgroundColor: #FFFFFF
  shadow: 0 0 0 4px rgba(107, 78, 255, 0.08)
error:
  border: 1.5px solid #FF3B5C
```

#### Date/Time Pickers
- Native iOS-style wheel picker inside a card
- `backgroundColor: #FFFFFF`, `borderRadius: 16px`
- Centered selection indicator: `backgroundColor: #EDE8FF`, `borderRadius: 8px`, `height: 36px`

#### Location Autocomplete
- Dropdown results in elevated card style
- Each row: `paddingVertical: 14px`, `paddingHorizontal: 16px`
- Divider: `1px solid #F0ECE6`
- Active row: `backgroundColor: #EDE8FF`

#### Continue Button (bottom, fixed)
```
position: absolute
bottom: safeAreaBottom + 20px
left: 20px, right: 20px
Same style as Welcome CTA
Disabled state:
  background: #F0ECE6 (flat, no gradient)
  textColor: #9B93A8
  shadow: none
```

#### Back Button (top-left)
- 44×44px tap target
- Icon: chevron-left, 24px, `textSecondary`
- `backgroundColor: transparent`

---

### 3. Chart Reveal

**The "WOW" moment** — the most important animation in the app.

#### Sequence Timeline (total: ~4 seconds)

**Phase 1: Dark Veil (0–600ms)**
- Screen fills with `backgroundColor: #1A1520` (deep purple-black)
- Text fades in center: "Calculating your cosmos..." — `body`, `textInverse`, `opacity: 0 → 1` over 400ms
- Subtle star particles begin spawning (20 particles, white, 2-4px, random positions)

**Phase 2: Chart Draw (600–2200ms)**
- Central circle appears: stroke animation, 200px diameter
  - `stroke: #6B4EFF`, `strokeWidth: 2`, `opacity: 0.6`
  - SVG path draws clockwise over 800ms
- 12 house lines radiate from center — each draws sequentially (50ms stagger)
  - `stroke: rgba(255, 255, 255, 0.3)`, `strokeWidth: 1`
- Planet glyphs pop in at their positions — spring animation with overshoot
  - Each planet: `scale: 0 → 1.2 → 1.0`, stagger 80ms
  - Colors: each planet gets its element color
  - `fontSize: 14px`, positioned on chart circumference

**Phase 3: Illuminate (2200–3200ms)**
- Background transitions: `#1A1520 → celestialDawn gradient` over 800ms
- Chart elements transition from light-on-dark to dark-on-light
- Aspect lines draw between planets: `stroke: rgba(107, 78, 255, 0.2)`, `strokeWidth: 1`, dashed

**Phase 4: Reveal Content (3200–4000ms)**
- Chart scales down: `scale: 1.0 → 0.6`, moves to top-center
- Below chart, summary cards slide up with stagger:
  - Sun sign card (delay 0ms)
  - Moon sign card (delay 100ms)
  - Rising sign card (delay 200ms)
- Each card uses Elevated Card style with element color accent (`4px` left border)
- Content: Sign glyph + Name + one-line description
- Spring: `{ tension: 200, friction: 22 }`

**Haptic feedback:** Medium impact at Phase 2 start, heavy impact at Phase 3 illuminate, light taps for each planet pop

---

### 4. Daily Reading Card

**The most important UI element in the app.**

**Container:**
```
backgroundColor: #FFFFFF
borderRadius: 24px
padding: 24px
marginHorizontal: 20px
shadow:
  color: rgba(107, 78, 255, 0.08)
  offset: { x: 0, y: 6 }
  blur: 30px
  spread: -4px
border: 1px solid rgba(107, 78, 255, 0.06)
```

**Layout:** `flexDirection: column`

#### Top Section
- **Row:** date + mood indicator
  - Date: `overline`, `textTertiary`, "TUESDAY, FEB 10"
  - Mood dot: 8px circle, fill color based on reading tone (green/amber/purple)
- **Heading:** `h2` (22px), `semibold`, `textPrimary`, `marginTop: 8px`
  - e.g., "A day for bold moves"
- **Sign Badge:** inline pill
  ```
  backgroundColor: element background color
  borderRadius: 9999px
  paddingVertical: 4px
  paddingHorizontal: 10px
  marginTop: 8px
  ```
  - Text: sign glyph + sign name, `caption`, element primary color

#### Reading Body (`marginTop: 16px`)
- First 3 lines visible, fade-to-white gradient mask at bottom if collapsed
- `body` (15px), `regular`, `textSecondary`, `lineHeight: 24px`
- "Read more" link: `bodySmall`, `textAccent`, `fontWeight: 600`

#### Action Row (`marginTop: 20px`)
- Horizontal, `justifyContent: space-between`
- 3 action chips:
  ```
  backgroundColor: #F8F5F1
  borderRadius: 9999px
  paddingVertical: 10px
  paddingHorizontal: 14px
  ```
  - Icon (18px) + label (`caption`, `textSecondary`)
  - "💬 Ask Veya" · "🔮 Go Deeper" · "📤 Share"
- Active chip: `backgroundColor: #EDE8FF`, text `textAccent`

#### Swipe Indicator
- 3 dots below card, `marginTop: 12px`, centered
- Active: 8×8px, `#6B4EFF`; Inactive: 6×6px, `#E0DCE8`
- Swipe left/right for Sun/Moon/Rising readings

---

### 5. Quick Action Cards

**Layout:** 2×2 grid, `gap: 12px`, `paddingHorizontal: 20px`

**Each Card:**
```
backgroundColor: #FFFFFF
borderRadius: 16px
padding: 20px
aspectRatio: 1 (square)
shadow:
  color: rgba(26, 21, 32, 0.04)
  offset: { x: 0, y: 1 }
  blur: 8px
border: 1px solid rgba(26, 21, 32, 0.04)
```

**Content:** `flexDirection: column`, `justifyContent: space-between`
- Top-left: Icon in colored circle
  ```
  width: 44px, height: 44px
  borderRadius: 12px
  backgroundColor: (varies per card, from element background palette)
  alignItems: center, justifyContent: center
  ```
  - Icon: 22px, matching element primary color
- Bottom-left: Label — `bodySmall` (13px), `semibold`, `textPrimary`
- Bottom-left: Sublabel — `caption` (12px), `regular`, `textTertiary`

**Card Variants:**
1. "Chat" — icon: 💬 bubble, bg: `#EDE8FF`, accent: `#6B4EFF`
2. "Compatibility" — icon: 💕 hearts, bg: `#FFF0F5`, accent: `#FF6B9D`
3. "Transit Map" — icon: 🗺️ map, bg: `#EDF5FC`, accent: `#5BA4E6`
4. "Rituals" — icon: 🕯️ candle, bg: `#EDFAF2`, accent: `#4CAF7D`

**Press state:** `scale: 0.97`, spring `{ tension: 400, friction: 20 }`

---

### 6. Chat Bubbles

#### User Message
```
alignSelf: flex-end
maxWidth: 80%
backgroundColor: #6B4EFF
borderRadius: 20px
borderBottomRightRadius: 6px
paddingVertical: 12px
paddingHorizontal: 16px
marginBottom: 4px
```
- Text: `body` (15px), `regular`, `#FFFFFF`
- Timestamp (on last in group): `caption` (12px), `textTertiary`, `alignSelf: flex-end`, `marginTop: 4px`

#### AI Message (Veya)
```
alignSelf: flex-start
maxWidth: 85%
backgroundColor: #F8F5F1
borderRadius: 20px
borderBottomLeftRadius: 6px
paddingVertical: 12px
paddingHorizontal: 16px
marginBottom: 4px
```
- Text: `body` (15px), `regular`, `textSecondary`
- **AI Avatar:** 28px circle, `purpleBlush` gradient, ✨ star icon inside, positioned top-left outside bubble, `marginRight: 8px`
- **Typing indicator:** 3 dots, 6px each, `#9B93A8`, sequential bounce animation (200ms stagger)
  - Bounce: `translateY: 0 → -6 → 0`, `duration: 600ms`, `easing: ease-in-out`

#### AI Rich Cards (inline in chat)
- Chart snippets, compatibility results, transit info render as Elevated Card style within chat
- Full width of chat area, not bubble-shaped
- `marginVertical: 8px`

#### Chat Input Bar
```
container:
  position: absolute, bottom: 0
  backgroundColor: rgba(254, 252, 250, 0.92)
  backdropFilter: blur(20px)
  paddingHorizontal: 20px
  paddingVertical: 12px
  paddingBottom: safeAreaBottom + 12px
  borderTop: 1px solid rgba(26, 21, 32, 0.06)
input:
  backgroundColor: #F8F5F1
  borderRadius: 24px
  paddingVertical: 12px
  paddingHorizontal: 18px
  paddingRight: 48px
  fontSize: 15px
  color: textPrimary
  placeholder: "Ask the stars anything..."
  placeholderColor: textTertiary
sendButton:
  position: absolute, right: 6px, bottom: 6px
  width: 36px, height: 36px
  borderRadius: 18px
  backgroundColor: #6B4EFF
  icon: arrow-up, 18px, white
  disabled: backgroundColor: #E0DCE8
```

---

### 7. Tab Bar

**Container:**
```
position: absolute, bottom: 0
width: 100%
backgroundColor: rgba(254, 252, 250, 0.88)
backdropFilter: blur(24px)
borderTop: 1px solid rgba(26, 21, 32, 0.06)
paddingTop: 8px
paddingBottom: safeAreaBottom + 4px
height: 80px + safeAreaBottom
flexDirection: row
justifyContent: space-around
alignItems: center
```

**5 Tabs:** Home · Chart · Chat · Rituals · Profile

**Each Tab:**
```
alignItems: center
justifyContent: center
width: 64px
```

**Inactive:**
- Icon: 24px, `#9B93A8`
- Label: `caption` (11px), `medium`, `#9B93A8`, `marginTop: 4px`

**Active:**
- Icon: 24px, `#6B4EFF`
- Label: `caption` (11px), `semibold`, `#6B4EFF`, `marginTop: 4px`
- Indicator dot: 4px circle, `#6B4EFF`, centered above icon, `marginBottom: 2px`
- Icon container: subtle `backgroundColor: rgba(107, 78, 255, 0.08)`, `borderRadius: 12px`, `padding: 6px`

**Center Tab (Chat) — Special:**
```
width: 56px, height: 56px
borderRadius: 28px
backgroundColor: purpleBlush gradient
marginTop: -20px (floats above bar)
shadow:
  color: rgba(107, 78, 255, 0.25)
  offset: { x: 0, y: 4 }
  blur: 16px
icon: sparkle/stars, 26px, white
```
- No label for center tab
- Press: `scale: 0.92`, spring back

---

### 8. Profile Header

**Layout:** `flexDirection: column`, `alignItems: center`, `paddingTop: 24px`

**Background:** `auroraGlow` gradient, extends 200px from top

#### Avatar
```
width: 88px, height: 88px
borderRadius: 44px
border: 3px solid #FFFFFF
shadow:
  color: rgba(107, 78, 255, 0.15)
  offset: { x: 0, y: 4 }
  blur: 20px
```
- If no photo: gradient background (`purpleBlush`), initials in `h2`, `textInverse`

#### Name + Sign
- Name: `h1` (28px), `bold`, `textPrimary`, `marginTop: 16px`
- Sign Badge (below name):
  ```
  flexDirection: row, alignItems: center
  backgroundColor: rgba(107, 78, 255, 0.08)
  borderRadius: 9999px
  paddingVertical: 6px
  paddingHorizontal: 14px
  marginTop: 8px
  gap: 6px
  ```
  - Sign glyph: 18px, `#6B4EFF`
  - Sign name + date range: `bodySmall`, `textAccent`

#### Big Three Row (`marginTop: 20px`)
- 3 columns, evenly spaced, `gap: 16px`
- Each:
  ```
  alignItems: center
  ```
  - Glyph: 20px, element color
  - Label: `overline`, `textTertiary`, "SUN" / "MOON" / "RISING"
  - Value: `bodySmall`, `semibold`, `textPrimary`, "Aries" / "Pisces" / "Leo"

---

### 9. Ritual Card

**Container:** Elevated Card style, `borderRadius: 20px`

**Layout:** `flexDirection: row`, `alignItems: center`

#### Left Side (icon area)
```
width: 56px, height: 56px
borderRadius: 16px
backgroundColor: #FFFAF0 (morning) or #F0ECF8 (evening)
alignItems: center, justifyContent: center
```
- Morning: ☀️ (28px) — Evening: 🌙 (28px)

#### Right Side (`flex: 1`, `marginLeft: 16px`)
- Title: `h3` (18px), `semibold`, `textPrimary`
  - "Morning Ritual" / "Evening Reflection"
- Subtitle: `bodySmall`, `regular`, `textSecondary`
  - "3 of 5 steps complete"
- Progress bar (`marginTop: 8px`):
  ```
  height: 4px
  backgroundColor: #F0ECE6
  borderRadius: 2px
  track:
    height: 4px
    backgroundColor: goldAccent gradient
    borderRadius: 2px
    width: (completed/total) * 100%
  ```

#### Right Chevron
- Chevron-right icon, 20px, `textTertiary`

**States:**
- Completed: checkmark overlay on icon, green tint, strikethrough subtle
- Locked (premium): `opacity: 0.5`, lock icon badge

---

### 10. Moon Phase Display

**Container:** `alignItems: center`, `paddingVertical: 24px`

#### Moon Visual
```
width: 120px, height: 120px
```
- Rendered as SVG or canvas
- Light side: `#FFFCF0` (warm white)
- Dark side: `#E8E4DE` (soft grey)
- Shadow edge: `blur: 3px`
- Subtle crater texture: 3-4 circles at `opacity: 0.05`
- Glow ring: `boxShadow: 0 0 40px rgba(255, 250, 230, 0.4)`

#### Phase Label
- Phase name: `h3`, `semibold`, `textPrimary`, `marginTop: 16px`
  - e.g., "Waxing Gibbous"
- Illumination: `bodySmall`, `regular`, `textSecondary`
  - e.g., "78% illuminated"

#### Phase Timeline (horizontal)
- 8 small moon icons (16px each), representing cycle
- Current phase highlighted: `scale: 1.3`, `opacity: 1`
- Others: `opacity: 0.4`
- `gap: 12px`, `marginTop: 16px`

---

### 11. Compatibility Score Card

**Container:** Elevated Card, `borderRadius: 24px`, `padding: 24px`

#### Header Row
- Both avatars: 44px circles, overlapping by 12px
  - Border: `2px solid #FFFFFF`
- Names: `h3`, `semibold`, `textPrimary`
- Signs: `caption`, `textSecondary`

#### Circular Progress (`marginTop: 24px`, centered)
```
width: 140px, height: 140px
SVG circle:
  track: stroke #F0ECE6, strokeWidth: 8
  progress: stroke purpleBlush gradient, strokeWidth: 8
  strokeLinecap: round
  rotation: -90deg (start from top)
```
- Center text: Score percentage, `display` (34px), `bold`, `textPrimary`
- Below: "Overall Match" — `caption`, `textTertiary`

#### Category Breakdown (`marginTop: 24px`)
- 4 rows: Emotional · Intellectual · Physical · Spiritual
- Each row:
  ```
  flexDirection: row, alignItems: center, marginBottom: 12px
  ```
  - Category emoji (18px)
  - Label: `bodySmall`, `textSecondary`, `flex: 1`, `marginLeft: 8px`
  - Mini progress bar: `width: 80px`, `height: 4px`, same style as ritual progress
  - Score: `bodySmall`, `semibold`, `textPrimary`, `marginLeft: 8px`

---

### 12. Subscription CTA Card

**Container:**
```
background: purpleBlush gradient
borderRadius: 24px
padding: 24px
marginHorizontal: 20px
overflow: hidden
```

**Decorative Elements:**
- Top-right: large semi-transparent star icon (80px, `opacity: 0.1`, `#FFFFFF`)
- Scattered small dots: 5-8 circles, 3-6px, `rgba(255,255,255,0.15)`, random positions

**Content:**
- Overline: "VEYA PRO" — `overline`, `rgba(255,255,255,0.7)`
- Headline: `h2` (22px), `bold`, `#FFFFFF`, `marginTop: 4px`
  - "Unlock your full cosmic potential"
- Feature list (`marginTop: 16px`):
  - 3 rows, each: ✓ checkmark (16px, `#FFFFFF`) + feature text (`body`, `rgba(255,255,255,0.9)`)
  - `gap: 8px`
  - "Unlimited AI readings" · "Full birth chart analysis" · "Daily personalized rituals"
- CTA Button (`marginTop: 20px`):
  ```
  backgroundColor: #FFFFFF
  borderRadius: 9999px
  paddingVertical: 16px
  alignItems: center
  shadow:
    color: rgba(0, 0, 0, 0.1)
    offset: { x: 0, y: 2 }
    blur: 8px
  ```
  - Text: "Start Free Trial" — `bodyLarge`, `bold`, `#6B4EFF`
- Dismiss: "Maybe later" — `bodySmall`, `rgba(255,255,255,0.6)`, `marginTop: 12px`, centered

---

## Animation Specs

### Page Transitions
```
screenTransition:
  type: "slide"
  direction: horizontal
  duration: 350ms
  easing: cubic-bezier(0.32, 0.72, 0, 1)  // iOS spring-like
  
modalTransition:
  type: "slide-up"
  duration: 400ms
  easing: cubic-bezier(0.32, 0.72, 0, 1)
  backdrop: opacity 0 → 0.4 over 300ms
```

### Card Appear Animations
```
cardAppear:
  initial: { opacity: 0, translateY: 20 }
  animate: { opacity: 1, translateY: 0 }
  spring: { tension: 200, friction: 22 }
  stagger: 80ms per card

listItemAppear:
  initial: { opacity: 0, translateY: 12 }
  animate: { opacity: 1, translateY: 0 }
  duration: 300ms
  easing: ease-out
  stagger: 50ms
```

### Button Press Feedback
```
buttonPress:
  scale: 1.0 → 0.96
  spring: { tension: 400, friction: 20 }
  duration: ~150ms down, ~200ms up
  
smallButtonPress:
  scale: 1.0 → 0.94
  spring: { tension: 500, friction: 22 }
```

### Loading States
```
skeletonPulse:
  backgroundColor: oscillate between #F0ECE6 and #F8F5F1
  duration: 1200ms
  easing: ease-in-out
  infinite: true

loadingSpinner:
  Custom: 3 dots orbiting center point
  radius: 12px, dot size: 4px
  color: #6B4EFF
  rotation: 1000ms per revolution
  
contentShimmer:
  gradient sweep left-to-right
  gradientColors: [#F0ECE6, #FEFCFA, #F0ECE6]
  duration: 1500ms
  infinite: true
```

### Pull-to-Refresh
```
pullIndicator:
  Custom constellation animation
  threshold: 80px pull distance
  icon: constellation that "connects" as you pull
  strokeDasharray animation synced to pull distance
  release: constellation pulses, then data refreshes
  spring: { tension: 300, friction: 26 }
```

### Onboarding Reveal Sequence
```
stepTransition:
  outgoing: { opacity: 1→0, translateX: 0→-40 }, 250ms
  incoming: { opacity: 0→1, translateX: 40→0 }, 350ms, delay 100ms
  spring: { tension: 220, friction: 22 }
  
emojiPop:
  scale: 0 → 1.15 → 1.0
  duration: 500ms
  spring: { tension: 300, friction: 14 }
  delay: 200ms after step appears
```

---

## Micro-interactions

### Haptic Feedback Moments
| Event | Haptic Type |
|---|---|
| Button press | `impactLight` |
| Tab switch | `selectionChanged` |
| Card swipe snap | `impactMedium` |
| Chart reveal illuminate | `notificationSuccess` |
| Planet glyph pop | `impactLight` |
| Pull-to-refresh trigger | `impactMedium` |
| Error/validation | `notificationError` |
| Ritual step complete | `notificationSuccess` |
| Compatibility score reveal | `impactHeavy` |

### Spring Physics Parameters

| Context | Tension | Friction | Mass |
|---|---|---|---|
| Button press | 400 | 20 | 1 |
| Card appear | 200 | 22 | 1 |
| Modal slide | 250 | 26 | 1 |
| Bounce back (overscroll) | 300 | 20 | 1 |
| Tab indicator slide | 350 | 24 | 1 |
| Chart element pop | 300 | 14 | 1 |
| Pull-to-refresh snap | 300 | 26 | 1 |
| Page swipe | 220 | 22 | 1 |

### Parallax Effects
- **Home screen header:** background gradient shifts 0.3× scroll speed
- **Profile header:** avatar scales 1.0 → 0.8 on scroll, background parallax 0.5×
- **Daily reading card:** subtle 2px translateY on device tilt (accelerometer)
- **Moon phase:** 3px parallax on scroll

### Floating Particle Specs
```
particles:
  count: 12-18
  sizes: [3, 4, 5, 6] px (random)
  colors: ["#EDE8FF", "#FFF0F5", "#FFFAF0", "rgba(107,78,255,0.15)"]
  animation:
    translateY: random(-40, 40)px oscillation
    translateX: random(-20, 20)px oscillation
    opacity: oscillate 0.3 ↔ 0.8
    duration: random(4000, 8000)ms
    easing: ease-in-out
    infinite: true
  blur: 0-1px (larger particles slightly blurred)
  screens: Welcome, Chart Reveal, Subscription CTA
```

---

## Icon & Illustration Style

### Icon Set
- **Primary set:** SF Symbols (iOS) / Material Symbols (Android)
- **Style:** Outlined, weight 300 (light), with rounded corners
- **Size grid:** 20px (small), 24px (standard), 28px (emphasized)
- **Color:** Inherits from context (`textSecondary` default, `textAccent` active)

### Zodiac Symbol Rendering
- **Style:** Custom thin-line glyphs, 1.5px stroke weight
- **Format:** SVG, exported as React Native SVG components
- **Sizes:** 16px (inline), 20px (badge), 32px (featured), 48px (chart)
- **Color:** Element primary color by default, `textPrimary` in neutral contexts
- **Animation:** On first appear, stroke draws in (SVG strokeDashoffset animation, 600ms)

### Illustration Style
- **Primary:** Soft gradient illustrations with thin outlines
- **Approach:** Semi-abstract celestial elements — not literal astronomy, more poetic
- **Color palette:** Uses app gradients (`celestialDawn`, `purpleBlush`)
- **3D elements:** Via Spline — floating orbs, constellation models, zodiac symbols
  - Integration: `@splinetool/react-spline` loads Spline scenes in WebView
  - For iOS native: use `spline-ios` Swift bridge via React Native native module
  - Keep Spline scenes < 2MB for performance
  - Use Spline scenes for: Welcome hero, Chart reveal, Loading states

### Spline 3D Integration Points
1. **Welcome Screen** — floating celestial orb with gentle rotation
2. **Chart Reveal** — 3D zodiac wheel that spins during reveal
3. **Empty states** — small floating 3D planet/star
4. **Subscription CTA** — subtle 3D element in background

---

## Screen-by-Screen Visual Description

### Screen 1: Welcome / Landing

**What the user sees:**

A warm, creamy off-white screen (`#FEFCFA`) with a subtle dawn-colored gradient wash at the top. In the upper half, a luminous 3D celestial sphere (Spline) slowly rotates — it's translucent purple and pink with tiny star particles orbiting it. Tiny floating dots (particles) drift lazily across the screen in muted purples and golds.

Below the 3D element, "Veya" is displayed in large, bold serif-weight text (34px, tracking +2px) in deep purple-black. Underneath, "Your stars, your story" in lighter grey text.

A horizontal row of small pills scrolls gently: "✨ AI Readings", "🌙 Daily Rituals", "💫 Birth Chart" — each in a frosted white capsule.

At the bottom, a large pill-shaped button with a purple-to-pink gradient reads "Begin Your Journey" in white bold text. Below it, a subtle "Already have an account? Sign In" link.

The entire screen breathes — particles float, the orb rotates, the gradient subtly shifts.

---

### Screen 2: Onboarding — Name (Step 1/5)

**What the user sees:**

A slim purple progress bar at top shows ~20% filled. Below, a large 👋 emoji. Bold heading: "What's your name?" with subtitle "We'll use this to personalize your experience."

A single text input field with warm grey background, placeholder "Your first name" in grey. When tapped, a purple border appears with a subtle glow.

Below, the keyboard rises. A purple gradient "Continue" button sits above the keyboard. It's disabled (grey) until text is entered.

Top-left: a subtle back chevron.

---

### Screen 3: Onboarding — Birthday (Step 2/5)

**What the user sees:**

Progress bar ~40%. Large 🎂 emoji. "When were you born?" heading. Subtitle: "Your birth date reveals your Sun sign."

A native date picker (wheel style on iOS) in a white card. The selected date row is highlighted with a lavender background.

Continue button at bottom, active once date is selected.

---

### Screen 4: Onboarding — Birth Time (Step 3/5)

**What the user sees:**

Progress ~60%. ⏰ emoji. "Do you know your birth time?" heading. Subtitle: "This helps calculate your Rising sign — it's okay if you're unsure."

Two options as large tappable cards:
- "I know my time" — tap reveals time picker
- "I'm not sure" — subtle secondary style, skips to next

If time picker shown: hour/minute wheel picker in white card.

---

### Screen 5: Onboarding — Birth Place (Step 4/5)

**What the user sees:**

Progress ~80%. 📍 emoji. "Where were you born?" heading.

A search input with location icon. As user types, autocomplete dropdown appears below with city results. Each result shows city, state/country. Tapping selects and collapses.

---

### Screen 6: Onboarding — Preferences (Step 5/5)

**What the user sees:**

Progress 100%. ✨ emoji. "What interests you most?" heading. Subtitle: "Choose as many as you like."

Grid of selectable pills/chips (3 per row, wrapping):
"Daily readings" · "Love & compatibility" · "Career guidance" · "Personal growth" · "Moon phases" · "Rituals" · "Transit alerts" · "Birth chart deep dives"

Each chip: outlined in light grey, tap fills with lavender background + purple text + checkmark.

CTA: "Create My Chart ✨"

---

### Screen 7: Chart Reveal

**What the user sees:**

(See Chart Reveal component spec above for full animation sequence)

After animation completes: the birth chart (SVG) sits at top-center at 60% scale on the warm white background. Below, three horizontally arranged cards show:
- ☀️ Sun in Aries — "Bold, pioneering, passionate"
- 🌙 Moon in Pisces — "Dreamy, intuitive, compassionate"  
- ⬆️ Rising in Leo — "Charismatic, warm, confident"

Each card has a left accent border in the sign's element color. Below the cards, a large CTA: "Explore Your Chart" and secondary "Go to Home."

---

### Screen 8: Home

**What the user sees:**

Top: Greeting area on `auroraGlow` gradient. "Good morning, Sarah ☀️" in `h1` with current date in `caption` below.

Below greeting: **Daily Reading Card** (see component spec #4). This is the hero element, taking prominent space.

Below reading: **Section heading** "Quick Actions" in `h2` with `marginTop: 24px`.

**Quick Action Grid** (see component spec #5): 2×2 grid of square cards — Chat, Compatibility, Transit Map, Rituals.

Below grid: **Moon Phase strip** — horizontal card showing current moon phase icon + name + "Waxing Gibbous · 78%" in a single row Inset Card.

Below: **Ritual Card** (see component spec #9) for morning or evening depending on time.

Below: **Subscription CTA** (if not subscribed, see component spec #12).

Bottom: **Tab Bar** (see component spec #7), with Home tab active.

Whole screen scrolls vertically. Tab bar stays fixed.

---

### Screen 9: Chart

**What the user sees:**

Top: "Your Chart" heading. Segmented control: "Natal" | "Transits" | "Progressions" — pill-style selector.

Center: Large birth chart SVG/Canvas, ~300px diameter. Interactive — tap a planet to see details.

Below chart: Scrollable list of planet placements in cards:
Each row: Planet glyph + name + sign + house + degree. Tapping expands to show interpretation.

Format: Standard Card per row with Inset Card style.

---

### Screen 10: Chat

**What the user sees:**

Full-screen chat interface. Top bar: "Veya ✨" with online indicator dot (green). Subtle back/close button.

Messages flow top-to-bottom. AI messages left-aligned with Veya avatar, user messages right-aligned in purple bubbles.

AI can send rich cards inline — e.g., a transit alert card, a mini chart snippet.

Bottom: Chat input bar (see component spec #6) with frosted glass background.

Suggested prompts float above input when chat is empty:
- "What does today look like for me?"
- "Tell me about my Venus placement"
- "Am I compatible with a Scorpio?"

Each prompt in a pill: Inset Card style, tappable.

---

### Screen 11: Rituals

**What the user sees:**

Top: "Rituals" heading. Today's date.

Two main cards (Ritual Card style):
- ☀️ Morning Ritual (with progress if partially done)
- 🌙 Evening Reflection

Tapping opens a sequence of ritual steps — each step is a full-screen with:
- Step instruction in `h2`
- Description in `body`
- Timer/meditation component if applicable
- "Complete Step" button

Below main cards: "Ritual Streak" section — a row of 7 day circles (Mon-Sun), filled if ritual was completed that day. Current day highlighted. Streak count: `h3`, `textAccent`.

---

### Screen 12: Profile

**What the user sees:**

Profile Header (see component spec #8) at top with gradient background.

Below: Scrollable list of settings/info in grouped Inset Card sections:

**Section: My Chart**
- "Full Birth Chart" → Chart screen
- "Planet Placements" → list
- "Houses" → list

**Section: Preferences**
- "Notification Settings"
- "Reading Style" (dropdown: poetic / direct / detailed)
- "Appearance" (light mode only for v2)

**Section: Account**
- "Subscription" → manage
- "Help & Support"
- "About Veya"
- "Sign Out"

Each row: `body`, `textPrimary`, chevron-right icon `textTertiary`, `paddingVertical: 16px`, divider between rows.

---

## Design Inspirations

### From Co-Star
- **Stark minimalism:** Veya uses generous whitespace, never clutters
- **Direct voice:** Reading text is confident, not flowery (but warmer than Co-Star)
- **Black-and-white foundation:** Our `textPrimary` on `bgPrimary` provides strong contrast
- **Push notification style:** Short, punchy daily messages

### From The Pattern
- **Psychological depth:** Readings feel like therapy, not fortune telling
- **Dark-to-light transition:** Our Chart Reveal borrows the dramatic dark-screen-then-illuminate
- **Compatibility depth:** Multi-category scoring (Emotional, Intellectual, Physical, Spiritual)
- **No astrology jargon upfront:** Lead with insight, let users dig into technical details

### From CHANI
- **Warmth and healing:** Our warm off-white (`#FEFCFA`) and golden accents create nurturing feel
- **Editorial quality:** Reading cards feel like curated content, not generated text
- **Educational approach:** Astro 101 style tooltips and learning paths
- **Social impact messaging:** Authentic, values-driven brand personality

### From Sanctuary
- **Fun and approachable:** Emoji usage, playful pill labels, casual tone option
- **Chat-first experience:** AI chat is a primary tab, not hidden
- **Interactive elements:** Tappable chart, suggested prompts, quick actions
- **Gen-Z friendly:** Shareable card designs, Instagram-ready aesthetics

### From Calm / Headspace
- **Premium light mode:** Warm whites, not clinical; soft shadows, not flat
- **Ritual/routine framework:** Morning/evening structure borrowed from meditation apps
- **Progress tracking:** Streaks, step completion, visual progress
- **Sound design mindset:** (future) Ambient sounds tied to zodiac elements
- **Breathing room:** Large touch targets, generous spacing, nothing feels cramped

---

## Implementation Notes

### React Native Specific
- Use `react-native-reanimated` for all animations (spring physics, layout animations)
- Use `react-native-gesture-handler` for swipes and presses
- Use `react-native-svg` for chart rendering and moon phases
- Use `expo-haptics` for haptic feedback
- Use `expo-blur` for glassmorphism blur effects (fallback: semi-transparent bg)
- Use `@shopify/react-native-skia` for advanced gradients and particle effects
- Spline 3D: embed via WebView using `@splinetool/runtime` or native iOS bridge

### Performance Guidelines
- Limit simultaneous animations to 3 on main thread
- Use `useNativeDriver: true` for all opacity/transform animations
- Lazy-load Spline scenes; show skeleton until ready
- Pre-calculate particle positions, animate with native driver
- Card shadows: use `react-native-shadow-2` for cross-platform consistency

### Accessibility
- All touch targets minimum 44×44px
- Color contrast ratios meet WCAG AA (4.5:1 for body text, 3:1 for large text)
- Support Dynamic Type scaling on iOS
- VoiceOver/TalkBack labels for all interactive elements
- Reduce Motion: disable particles, simplify transitions to fade-only
