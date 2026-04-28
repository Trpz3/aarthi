# Component Enhancement Analysis: Aarthi UI

This document analyzes the current component library, identifies missing architectural elements, and proposes enhancements to achieve a true "Digital Museum" fidelity.

## 1. Core Component Analysis

| Component Category | Current Status | Missing / Needs Enhancement |
| :--- | :--- | :--- |
| **Buttons (Sūtra)** | Diverse (14+ types), rich colors. | **FAB (Floating Diya):** A fixed interaction button for "Sacred Actions." **Button Groups:** Architectural grouping of buttons resembling a single stone slab. |
| **Inputs (Lekhana)** | Clean, legacy focus. | **Scroll Select:** Dropdowns that unfurl vertically like a palm-leaf manuscript. **Panchang Picker:** A date-time picker based on the Indian lunar calendar interface. |
| **Cards (Vāstu)** | Architectural, 3D elevation. | **Artifact Flip:** A 3D-flipping card to show artifact metadata on the back. **Glass Shila:** A semi-transparent "stone" card for overlaying on rich backgrounds. |
| **Loaders (Prāṇa)** | Iconic Lotus loader. | **Temple Bell:** A ringing bell animation for subtle state changes. **Agarbatti Smoke:** A linear progress loader using rising smoke paths. |
| **Modals (Kosh)** | Centered, wedding-styled. | **Sacred Scroll Drawer:** Side-panels that expand from the right with a "rolled-paper" animation. **Notification Tulsi:** Fixed toast notifications with floral borders. |
| **Navigation (Toran)** | Sidebar-focused. | **Stepper (Yātrā):** A progress/journey stepper for historical or onboarding flows. **Heritage Breadcrumbs:** Dynamic paths using ornamental arrows. |
| **Tables (Sāraṇī)** | Functional, clean. | **Chronicle List:** A list-view designed for historical logs or museum catalogues. **Manuscript Grid:** A dense data layout mimicking ancient scribe notes. |

## 2. Missing Specialized Components

### A. The "Vigraha" (Artifact Viewer)
- **Goal:** A dedicated component for high-fidelity image display.
- **Features:** Ornate frames (Jharokha), subtle parallax, and "Lithic" captioning (engraved text look).

### B. The "Likhita" (Textured Typography)
- **Goal:** Components that handle large blocks of text with heritage aesthetics.
- **Features:** Drop caps using Sanskrit characters, ornamental dividers (Upasarga), and "Parchment" text backgrounds.

### C. The "Mandala" (Interaction Grid)
- **Goal:** A circular or geometric layout for dashboards.
- **Features:** Radial menus, central focus points, and symmetrical data distribution.

## 3. Systemic Enhancements

### I. Texture Injection
- **Problem:** Many components look "flat" despite the theme variables.
- **Solution:** System-wide class `.texture-rich` that applies a combination of noise, grain, and subtle paper-fiber SVG filters to *any* component.

### II. The "Dhwani" Layer (Sound System)
- **Problem:** UI is visually loud but audibly silent.
- **Solution:** Subtle haptic-inspired sounds (Temple bell chime, sitar pluck, paper rustle) for critical interactions like saving or opening a modal.

### III. Responsive Alaṅkāra
- **Problem:** Complex borders break on small screens.
- **Solution:** A "Border Scaling" logic that swaps intricate `.border-gopuram` with a simplified `.border-line` variant automatically on mobile breakpoints.

## 4. Next Implementation Priority
1. **The Scroll Drawer** (Modal enhancement)
2. **Artifact Flip Card** (Card enhancement)
3. **Temple Bell Vibration** (Loader enhancement)
4. **Chronicle Stepper** (Navigation enhancement)
