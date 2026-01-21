# Command Dashboard Specification

## Overview
The Command Dashboard is the central control room for managing AI influencers. It provides a real-time, high-level view of what each influencer is doing—what's scheduled, live, performing, and learning—with fluid management controls to adjust tone, guardrails, campaigns, and posting cadence across one influencer or an entire portfolio.

## User Flows
- View all influencers in a grid, showing status, metrics, next post, and active campaigns at a glance
- Make quick adjustments from any card: adjust tone/personality, update guardrails, change campaign priority, or control posting schedule
- Drill into influencer details to see unified view with content pipeline, performance data, and control panel
- Explore performance insights with user-controlled depth: simple metrics by default, expandable to show AI decision reasoning and adaptation strategy
- Approve/manage content through hybrid deployment: review queue for manual approval influencers, or pause/kill auto-posted content
- Organize at scale using search, filters, sorting, and groups/tags to manage large portfolios
- Control deployment instantly: pause, accelerate, or throttle posting across individual influencers or groups

## UI Requirements
- Grid layout of influencer cards as primary view
- Each card displays: current status badge, recent performance metrics, next scheduled post, active campaigns
- Quick action buttons visible on each card for tone, guardrails, campaign priority, and posting controls
- Detail view (on card click) with unified sections: content pipeline, performance dashboard, control panel
- Performance data with expandable depth: summary metrics visible by default, click to reveal AI reasoning and learning patterns
- Search/filter bar to find influencers by name, status, campaign, or platform
- Sorting dropdown: by performance, status, last active, next post time
- Groups/tags system for categorizing and organizing influencers
- Hybrid deployment controls: approval queue for manual-review influencers, pause/kill switches for auto-posting influencers
- Real-time status indicators showing scheduled, live, and learning states
- Deployment gate actions: approve, pause, accelerate, or kill content with immediate effect

## Configuration
- shell: true
