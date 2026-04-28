# Aarthi UI: The Digital Archetype Concept

This document outlines the conceptual roadmap and systemic updates required to evolve the **Aarthi UI** theme provider into a world-class heritage design system.

## 1. The "Gharana" System (Style Sub-sets)
**Concept:** Just as Indian classical music has different *Gharanas*, the theme should support regional architectural sub-sets.
- **Dravida Gharana:** Emphasis on stone textures (Shila), granite shadows, and pyramidal symmetry.
- **Rajputana Gharana:** Emphasis on vibrant pigments (Jaipur Pink), ornate jharokha borders, and delicate lattice (Jaali) overlays.
- **Magadha Gharana:** Minimalist, monastic aesthetic with terracotta tones and wide, spacious layouts.

## 2. Prāṇa (Micro-interaction Library)
**Concept:** Animations should not be generic. They should evoke cultural "Prana" (Life Force).
- **The Bloom Toggle:** Checkboxes and switches that unfurl like a lotus.
- **Diya Pulse:** Subtle glowing effects on focus states that mimic a flickering flame.
- **Dhariya Interaction:** A "silk-slide" transition between pages that mimics the drape of a saree.

## 3. Tamas: The Night Museum (Dark Mode)
**Concept:** Dark mode should not be "Grey/Black". It should feel like a museum at night under moonlight.
- Use **Dharma Navy** as the background base instead of pure black.
- Use **Zari Gold** for luminous highlights that "glow" against the dark surroundings.
- Implement "Moonlight" radial gradients for focal points.

## 4. Lipī (Typography) Expansion
**Concept:** Deeper integration of Indic scripts with modern Sans-serifs.
- **Script Pairing:** Curate pairings for Devanagari (e.g., *Noto Sans Devanagari*) and Tamil (*Mukta Malar*) that match the height and weight of *Tenor Sans*.
- **Lithic Type:** CSS effects that make text appear "engraved" into the sandstone/shila backgrounds.

## 5. Vāstu (Responsive Layout Engine)
**Concept:** Grid systems based on sacred geometry (Mandala) that adapt gracefully to mobile.
- **Mandala Grids:** Use CSS Grid to create circular or semi-circular navigational layouts for mobile.
- **Architectural Scaling:** Ensure that complex borders (Alaṅkāra) don't clutter the UI on small screens by having "Simplified" versions of ornaments for mobile.

## 6. Accessibility & The Color Pact
**Concept:** Modern UI must be inclusive without losing its "loud" Indian soul.
- **Contrast Guardrails:** Automate color selection so that mixing pigments like Haldi and Kumkum always meets WCAG AAA standards.
- **Texture Control:** Allow users to toggle "Paper/Stone Textures" off for maximum readability if needed.

## 7. The Sutra Builder (Playground 2.0)
**Concept:** A more powerful drag-and-drop tool for non-developers to build themed pages.
- **Archetype Templates:** One-click generation of "Gov Portal," "Museum Exhibit," or "Temple Page."
- **Export to CSS:** Direct generation of theme-provider JSON for distribution as a standalone NPM package.
