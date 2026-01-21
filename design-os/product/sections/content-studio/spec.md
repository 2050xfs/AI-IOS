# Content Studio Specification

## Overview
Content Studio is where AI influencers generate content aligned with their identity from Influencer Designer. Users activate content protocols (repeatable structures like daily posts, weekly themes, campaign bursts) that automatically generate high-quality visuals and captions. Content goes through iterative refinement with user feedback, then moves through status stages (Draft → Approved → Scheduled → Published) before deployment. The system learns from edits without drifting off-brand.

## User Flows
- Select influencer to create content for, enter their content workspace
- View content workspace organized by status tabs (Draft, Approved, Scheduled, Published)
- Create and manage content protocols (daily posts, weekly themes, campaign bursts, product drops)
- Activate a content protocol to auto-generate content (visual + caption matching influencer's identity)
- Review generated content in iterative refinement flow: view initial generation, provide feedback prompts, system regenerates, repeat until satisfied
- Approve content and move to Approved status
- Edit captions or swap visuals for approved content pieces
- Schedule content for specific dates and times
- Duplicate content pieces to create variations
- Delete or completely regenerate unwanted content
- Filter and organize content by format type (static image, video, carousel, reel, TikTok), status, or date range

## UI Requirements
- Influencer selector on entry to Content Studio (dropdown or card grid)
- Content workspace with status-based tabs: Draft, Approved, Scheduled, Published
- Content protocol management interface with create/edit/activate controls
- Protocol template library for common patterns (daily post, weekly theme, campaign burst, product drop)
- Content generation preview showing visual thumbnail and caption text
- Iterative refinement interface: feedback prompt text input with regenerate button
- Content grid/card display showing visual thumbnail, caption preview excerpt, format type badge, status indicator
- Content action buttons: Approve, Edit, Delete, Regenerate, Duplicate, Schedule
- Inline caption editor (click to edit text)
- Visual swap/regenerate options (regenerate with same prompt or provide new guidance)
- Date/time scheduling picker modal
- Format type indicators with icons (static image, video, carousel, reel, TikTok)
- Filter controls by format, status, date range
- Mobile responsive grid (1 column mobile, 2 tablet, 3-4 desktop)
- Empty states for each tab
- Electric/holographic aesthetic with fuchsia accent for primary actions, cyan for secondary highlights

## Configuration
- shell: true
