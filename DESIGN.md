# Design System Document: Sua Clínica — "The Ethereal Editorial"

## 1. Overview & Creative North Star: "The Digital Sanctuary"

The purpose of this design system is to transcend the "medical" category and position Sua Clínica as a high-end lifestyle sanctuary. Our Creative North Star is **The Digital Sanctuary**: an experience that feels as immersive and calming as stepping into a luxury spa.

We embrace **Intentional Asymmetry** and **Editorial Layering**. Elements should breathe, often overlapping one another with soft transparency to create a sense of three-dimensional depth. The screen is treated not as a grid of data, but as a series of curated, fine-paper surfaces stacked in a light-filled room.

---

## 2. Color & Surface Architecture

### The Palette

| Token                   | Hex         | Usage                                      |
| :---------------------- | :---------- | :----------------------------------------- |
| `background`            | `#fcf9f4`   | Warm cream — the "canvas"                  |
| `primary`               | `#775a19`   | High-value CTAs and signature accents      |
| `primary-container`     | `#c5a059`   | Gradient end for primary CTAs              |
| `primary-fixed-dim`     | `#e9c176`   | Subtle accent backgrounds behind images    |
| `secondary`             | `#585f67`   | Muted supporting elements                  |
| `secondary-container`   | `#d9e0e9`   | Secondary component backgrounds            |
| `tertiary`              | `#74565f`   | Soft interactive elements, feminine touches |
| `tertiary-container`    | `#c09ca6`   | Tertiary component backgrounds             |
| `on-primary`            | `#ffffff`   | Text on primary surfaces                   |
| `on-background`         | `#1c1c19`   | Deep charcoal — main text color            |
| `on-surface`            | `#1c1c19`   | General text on surfaces                   |
| `on-surface-variant`    | `#4e4639`   | Secondary text                             |
| `outline`               | `#7f7667`   | Subtle outlines                            |
| `outline-variant`       | `#d1c5b4`   | Ghost borders (use at 15% opacity)         |
| `surface`               | `#fcf9f4`   | Main surface                               |
| `surface-container`     | `#f0ede9`   | Elevated card backgrounds                  |
| `surface-container-low` | `#f6f3ee`   | Alternate section backgrounds              |
| `surface-container-lowest` | `#ffffff` | Highest contrast cards                    |
| `surface-dim`           | `#dcdad5`   | Dimmed surface                             |
| `error`                 | `#ba1a1a`   | Error states                               |

### Override Colors (Brand)

| Token            | Hex         |
| :--------------- | :---------- |
| Primary Gold     | `#C5A059`   |
| Secondary Dark   | `#2C333A`   |
| Tertiary Rose    | `#D4AFB9`   |
| Neutral Warm     | `#F9F6F1`   |

### The "No-Line" Rule

Standard 1px borders are **strictly prohibited** for sectioning. Boundaries are defined through **Tonal Transitions**:
- Hero section → `surface` (`#fcf9f4`)
- Next section → `surface-container-low` (`#f6f3ee`)
- Creates a "blind-embossed" effect — sophisticated, quiet, and intentional.

### Signature Textures & Glass

- **Primary CTA Gradient**: `primary` → `primary-container` (`#775a19` → `#c5a059`)
- **Glassmorphism** (nav, modals):
  - Background: `surface` at 80% opacity
  - Backdrop-blur: `12px`

---

## 3. Typography: The Editorial Voice

| Role             | Font         | Size         | Weight   | Additional                    |
| :--------------- | :----------- | :----------- | :------- | :---------------------------- |
| Display (Hero)   | Noto Serif   | `3.5rem`     | 700      | letter-spacing: `-0.02em`     |
| Headlines        | Noto Serif   | `2rem–3rem`  | 600–700  | letter-spacing: `-0.02em`     |
| Body             | Manrope      | `1rem`       | 400      | Standard line-height: `1.6`   |
| Labels/Eyebrow   | Manrope      | `0.75rem`    | 700      | `UPPERCASE`, tracking: `0.1em` |

**Rule**: Noto Serif for all "emotional" headers. Manrope for body and labels. Never use Manrope for large display titles.

---

## 4. Elevation & Depth: Tonal Layering

| Element              | Technique                                                    |
| :------------------- | :----------------------------------------------------------- |
| Card lift            | `surface-container-lowest` on `surface-container` background |
| Ambient shadow       | `0px 20px 50px rgba(28, 28, 25, 0.05)`                      |
| Ghost border (input) | `outline-variant` at **15% opacity**                         |

**No heavy drop shadows.** Emphasis achieved through tonal shifts, not shadow depth.

---

## 5. Components

### Buttons

| Variant    | Style                                                                 |
| :--------- | :-------------------------------------------------------------------- |
| Primary    | Filled `primary`, text `on-primary`, `rounded-md` (0.375rem), gradient on hover |
| Secondary  | Outline with ghost border, `primary` text, no fill                    |

### Cards & Content Modules

- **No dividers** — use spacing (`4rem` – `5.5rem`) for groupings
- **Images**: `rounded-lg` (0.5rem) corner radius
- **Overlapping layouts**: text blocks partially over images for editorial feel

### Inputs & Forms

- Background: `surface-container-low`
- On focus: `surface-container-lowest` (white) + `primary` ghost border
- Labels: `label-md` (Manrope)

### Treatment Carousel

Staggered vertical list — odd items left-aligned, even items indented by `3.5rem`.

---

## 6. Spacing & Rhythm (Geometric Scale)

| Use                        | Token | Value    |
| :------------------------- | :---- | :------- |
| Tight groupings            | `1.5` | `0.5rem` |
| Internal card padding      | `6`   | `2rem`   |
| Section separation         | `20`  | `7rem`   |
| Major section gap          | `20`  | `7rem`   |

*Large gaps signal premium quality — they are not "empty."*

---

## 7. Do's and Don'ts

| ✅ Do                                                              | ❌ Don't                                                 |
| :----------------------------------------------------------------- | :------------------------------------------------------- |
| Use `7rem` between major sections                                  | Use 1px grey borders to separate sections                |
| Use Noto Serif for all "emotional" headers                         | Use Manrope for large display titles                     |
| Use Glassmorphism for overlays                                     | Use heavy, dark drop shadows                             |
| Use `primary-fixed-dim` for subtle accent backgrounds              | Use bright, neon, or "clinical" blue tones               |
| Embrace white space as a luxury "material"                         | Fill every corner with content or icons                  |

---

## 8. Page Structure

1. **Navigation** — Glassmorphic fixed navbar: Sua Clínica, Tratamentos, Sobre, Resultados, Depoimentos
2. **Hero** — "Realce sua beleza natural" with sanctuary tagline + CTA buttons
3. **Treatments** — 4 editorial cards: Botox, Preenchimento, Estética Facial, Bioestimuladores
4. **About** — "Um Legado de Confiança e Excelência" with brand story + stats
5. **Results** — "A Sutil Arte da Renovação": Harmonização Facial, Contorno Mandibular, Rejuvenescimento
6. **Testimonials** — "Vozes que Confiam" with 2 client testimonials
7. **CTA** — "Pronta para viver sua melhor versão?" with appointment link
8. **Footer** — Contact info, social links, copyright
