# Deployment Engine Specification

## Overview
The Deployment Engine is the execution layer that automatically publishes finished content from Content Studio to Instagram and TikTok. It adapts each post to platform requirements, intelligently schedules based on performance data and deployment rules, and monitors real-time engagement—all while allowing manual intervention when needed.

## User Flows
- View Active Deployment Status - User sees current posts going live, upcoming queue, and recent publishes in a timeline view
- Configure Influencer Deployment Rules - User sets up posting frequency, time windows, platform behavior, campaign priorities, and content depletion strategy via a wizard/stepper (first time) or editable settings afterward
- Monitor Live Performance - User views real-time engagement metrics, performance indicators, platform-specific stats, and adaptation logs for published content
- Manual Intervention - User can pause/resume an influencer, fast-track specific content, reschedule posts, or inject priority content from Content Studio
- Platform-Specific Adaptation - Engine automatically adjusts aspect ratios, captions, hook pacing, hashtags, and formatting for each platform while preserving influencer voice
- Content Depletion Handling - When content runs low, engine automatically pulls from Content Studio or recycles top-performing posts based on strategy
- Campaign-Tagged Content - Content displays campaign tags, and deployment rules reference campaign priorities for intelligent selection

## UI Requirements
- Primary view shows active deployment timeline: currently publishing, queued (with time estimates), and recently published posts
- Per-influencer deployment configuration accessed via wizard for initial setup, then editable settings panel
- Deployment rules include: posting frequency, time windows, platform-specific behaviors, campaign priority weighting, product focus, CTA logic
- Real-time monitoring displays: engagement metrics (likes, comments, shares, saves), performance indicators (over/underperforming vs baseline), platform-specific stats (TikTok watch time, Instagram reach), adaptation log showing what changed per platform
- Manual controls: pause/resume toggle per influencer, fast-track button on queued content, drag-to-reschedule interface, inject priority content from Studio
- Campaign tags visible on content cards in queue and timeline
- Content depletion strategy settings: auto-pull from Studio, recycle top performers, or combination
- Visual distinction between Instagram and TikTok posts in queue/timeline
- Platform adaptation preview showing original content vs. adapted versions
- Fully automatic deployment (no approval step required)
- Transparent but hands-off operation with clear override options

## Configuration
- shell: true
