# Design System Document: Studio Eclecea

## 1. Overview & Creative North Star: "The Architectural Monograph"
The Creative North Star for this design system is **The Architectural Monograph**. We are not building a website; we are curating a digital exhibition of space and form. The goal is to move beyond "standard" UI and into a territory of premium restraint. 

This system breaks the "template" look through **Spacious Editorialism**. We favor intentional asymmetry, extreme negative space (white space), and a refusal to use traditional decorative elements. The layout should feel like a high-end physical portfolio where the structural grid is felt but not seen. By utilizing high-contrast typography scales and tonal depth, we ensure that every pixel feels considered, quiet, and authoritative.

---

## 2. Colors
Our palette is rooted in the materials of architecture: limestone, charcoal, and bronze. It is designed to be quiet, allowing the firm's photography to be the protagonist.

### The Palette (Material Design 3 Logic)
*   **Surface/Background:** `#fbf9f4` (Warm White). This is our canvas. It should feel like high-grade museum paper.
*   **On-Surface (Primary Text):** `#31332c` (Charcoal). Used for maximum legibility and heavy-hitting headlines.
*   **On-Surface Variant (Secondary Text):** `#5e6058` (Muted Gray). Used for captions, labels, and metadata.
*   **Primary:** `#5f5e5e` (Deep Charcoal). Reserved for primary actions.
*   **Tertiary:** `#6d5c4e` (Deep Taupe/Bronze). Used sparingly as a "signature" accent for active states or micro-interactions.

### The "No-Line" Rule
To maintain a premium editorial feel, **1px solid borders are prohibited for sectioning.** 
*   Boundaries must be defined solely through background color shifts. 
*   Use a transition from `surface` to `surface-container-low` (`#f5f4ed`) to denote a new section.
*   If a visual break is needed, use a wide gutter of whitespace (64px+) rather than a line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of paper.
*   **Base:** `surface` (`#fbf9f4`)
*   **Subtle Inset:** `surface-container-low` (`#f5f4ed`) for secondary content blocks.
*   **Elevated Card:** `surface-container-lowest` (`#ffffff`) to make a project card "pop" against the warm background without using a shadow.

---

## 3. Typography
Typography is the architectural skeleton of this system. We use two sans-serifs to create a tension between "The Draftsman" (headings) and "The Reader" (body).

*   **Display & Headlines (Manrope):** Set to Light (300) or Extra Light (200) weights. These should be large, airy, and tracked out slightly (+2% to +5% letter spacing). This mimics the *Helvetica Neue Thin* aesthetic, conveying precision.
*   **Body & Titles (Inter):** Set to Regular (400) for high legibility. 

### Typography Scale
*   **Display-LG:** 3.5rem / Manrope Light. Used for hero titles.
*   **Headline-MD:** 1.75rem / Manrope Light. Used for section headers.
*   **Body-LG:** 1rem / Inter Regular. The standard for all narrative text.
*   **Label-MD:** 0.75rem / Inter Medium (All Caps). Used for category tags and metadata.

---

## 4. Elevation & Depth: Tonal Layering
We reject the "drop shadow" defaults of the web. Depth in this system is achieved through **Tonal Layering**.

*   **The Layering Principle:** To create hierarchy, stack surface tiers. Place a project detail card (`surface-container-lowest`) onto a section background (`surface-container-low`). The contrast is so subtle it requires the user to pause—this is the essence of premium design.
*   **Ambient Shadows:** If an element must float (e.g., a modal or navigation bar), use an "Architectural Shadow": 
    *   `box-shadow: 0 20px 40px rgba(49, 51, 44, 0.04);` 
    *   This uses the charcoal `on-surface` color at a very low opacity to mimic natural ambient light.
*   **The "Ghost Border" Fallback:** For input fields or secondary buttons where a container is required, use the `outline-variant` (`#b1b3a9`) at **20% opacity**. It should be barely visible, acting as a whisper of a boundary.

---

## 5. Components

### Buttons
*   **Primary:** Dark filled (`primary` `#5f5e5e`). Text: `on-primary` (`#faf7f6`). Radius: `0.25rem`. Sharp and decisive.
*   **Secondary:** Ghost style. Transparent background with a `primary` border at 100% opacity. 
*   **Tertiary/Text:** No container. All-caps `label-md` text with a `tertiary` (`#6d5c4e`) 1px underline that expands on hover.

### Cards & Lists
*   **Forbid Divider Lines:** Never use horizontal lines to separate list items. Use 24px–32px of vertical padding instead.
*   **Project Cards:** Use `surface-container-highest` for image placeholders. Typography should be placed outside the image container to maintain a clean, "gallery" look.

### Input Fields
*   **Style:** Minimalist bottom-border only. 
*   **Active State:** The bottom border transitions from `outline-variant` to `tertiary`. 
*   **Error State:** Use `error` (`#9e422c`) for the label and border. No heavy red boxes.

### Featured Component: The "Architectural Lead"
A specialized component for project intros: A 2-column layout where the left column is a high-contrast `headline-lg` and the right column is a narrow-column `body-lg`. This breaks the standard full-width text block and feels like a page from a book.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Align text to the left but allow images to bleed off the right edge of the 12-column grid.
*   **Use Intentional Voids:** If a section only has one paragraph, let it sit alone. Do not "fill" the space with icons or decorations.
*   **Micro-Transitions:** Use slow, ease-in-out transitions (300ms+) for hovers to mimic the deliberate pace of a physical gallery.

### Don’t:
*   **No Glassmorphism:** While popular, it feels "techy." We want "tactile." Avoid backdrop blurs and heavy frosted effects.
*   **No Heavy Gradients:** Only use the most subtle tonal shifts (e.g., `surface` to `surface-container-low`) to guide the eye.
*   **No Generic Icons:** Avoid thick, rounded iconography. Use thin-stroke (1px) icons that match the weight of the `manrope` light typeface.