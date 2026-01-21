# Influencer Designer Specification

## Overview
Influencer Designer is a guided, high-fidelity creation flow where users engineer AI influencers from the ground up. Through a linear 5-step wizard, users define visual identity (AI-generated foundation image, contact sheet of camera angles, and video samples), personality architecture (traits that inform voice and behavior), voice and language (caption style and tone), boundaries (explicit guardrails and restrictions), and brand rules (visual standards and marketing goals). The result is a fully formed digital influencer with consistent visual assets ready to be deployed with consistency and intent.

## User Flows
- View influencer list with all existing influencers, showing preview images, names, and key traits
- Click "Create New Influencer" to enter the creation wizard
- Step 1: Visual Identity
  - Define appearance using hybrid inputs (parameter selectors for age range, body type, wardrobe style + text prompt for detailed description)
  - AI generates foundation image (the core base image of the influencer)
  - User reviews foundation image and can regenerate if not satisfied
  - Once approved, AI generates contact sheet of 8-12 camera angles (front, profile, 3/4 view, full body, close-up, various distances and framings) maintaining visual consistency
  - System automatically generates short video samples showing natural expressions, movements, and poses
  - User reviews complete visual identity package before proceeding
- Step 2: Personality Architecture - Select and refine core traits using sliders (confidence, warmth, authority) and text inputs for nuanced elements (humor style, emotional tone, behavioral patterns)
- Step 3: Voice & Language - Define caption style, formality, slang usage, pacing, and cultural references through form controls and text examples
- Step 4: Boundaries - Build list of restrictions, topics to avoid, values to uphold, language rules, and controversy thresholds
- Step 5: Brand Rules - Set visual standards, messaging priorities, product focus, CTA style, posting intent, and marketing goals
- Step 6: Preview - Review complete summary (foundation image + contact sheet, video samples, personality summary, voice example caption, boundaries list, brand rules) before saving
- Navigate wizard with progress indicator (Step X of 5) and back button to revise previous steps
- Save influencer from preview and return to influencer list
- Edit existing influencer by selecting from list and entering wizard with pre-populated data

## UI Requirements
- Influencer list page with card grid displaying influencer preview images, names, and condensed trait summaries
- Prominent "Create New Influencer" button
- Linear wizard interface with clear progress indicator showing current step out of 5 total steps
- Consistent Back and Next navigation buttons throughout wizard
- Visual identity step:
  - Parameter selection controls (dropdowns for age range, body type, wardrobe style, lighting mood) + text prompt field for detailed description
  - "Generate Foundation" button to trigger AI generation
  - Large preview display of foundation image with approve/regenerate options
  - Once approved, loading state while contact sheet and video generate
  - Contact sheet display showing 8-12 camera angles in grid layout with labels (front, profile, 3/4, full body, close-up, etc.)
  - Video player for generated video samples showing expressions and movements
  - "Approve Visual Identity" button to proceed to next step
- Personality step: Slider controls for quantifiable traits (confidence low-to-high, warmth, authority, relatability), text input fields for humor style, emotional tone, and behavioral notes
- Voice step: Dropdown menus for formality level and pacing, toggle switches for slang usage, text areas for cultural references and example captions
- Boundaries step: List builder UI for adding/removing restrictions, categorized sections for topics to avoid, values to uphold, language restrictions, controversy thresholds
- Brand rules step: Form layout with fields for visual standards, messaging priorities, product focus, CTA preferences, posting intent, marketing goals
- Preview screen: Organized summary layout with sections for foundation image + contact sheet grid, video samples, personality overview, voice example, boundaries checklist, and brand rules
- Save and Cancel buttons on preview screen
- Mobile responsive across all wizard steps (contact sheet adapts to smaller grid, video player responsive)
- Electric/holographic aesthetic with fuchsia accent for primary actions, cyan for secondary highlights

## Configuration
- shell: true
