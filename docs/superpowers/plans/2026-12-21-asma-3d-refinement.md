# 99 Names 3D Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve 3D sphere rotation with inertia, enhance modal UI, and remove robotic voice warnings.

**Architecture:** Update the custom CSS 3D engine in `asma3d.js` to use a velocity-based rotation loop with friction, and refine `asma.js` modal logic for better content display.

**Tech Stack:** Vanilla JavaScript (ES6), CSS3D Transforms.

**Spec:** Refine 3D sphere rotation smoothness with inertia, add interactive detail modals, and clean up robotic voice artifacts.

## Global Constraints

- Menu/UI labels in English; content in Roman Urdu.
- No external 3D libraries (Three.js etc.).
- Maintain PWA performance and offline capability.
- Clean mobile (360px) and desktop visuals.

## Review Focus

- Rotation inertia continues after drag release and decays smoothly.
- No "No Urdu voice" warnings appear on any page.
- 3D sphere remains responsive on low-end mobile devices (360px).
- Modal content is vertically scrollable if meanings are long.
- "Spin" button state correctly interacts with manual dragging inertia.

---

### Task 1: Suppress Robotic Voice Warnings

**Files:**
- Modify: `assets/js/story.js`
- Modify: `assets/js/asma.js`

- [ ] **Step 1: Suppress warning in `story.js`**
- [ ] **Step 2: Suppress warning in `asma.js`**
- [ ] **Step 3: Verify**
- [ ] **Step 4: Commit**

### Task 2: Implement Inertia in 3D Sphere

**Files:**
- Modify: `assets/js/asma3d.js`
- Modify: `assets/css/asma3d.css`

- [ ] **Step 1: Update state and pointer logic**
- [ ] **Step 2: Update `loop()` for physics**
- [ ] **Step 3: Refine CSS for depth**
- [ ] **Step 4: Verify**
- [ ] **Step 5: Commit**

### Task 3: Enhance Detail Modal UI

**Files:**
- Modify: `assets/js/asma.js`

- [ ] **Step 1: Update `open()` function**
- [ ] **Step 2: Add human audio placeholder**
- [ ] **Step 3: Verify**
- [ ] **Step 4: Commit**
