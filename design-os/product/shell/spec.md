# Application Shell Specification

## Overview
The Influencer OS shell uses a sidebar navigation pattern optimized for a command center experience. The persistent sidebar provides quick access to all sections while the user menu anchored at the bottom keeps account controls easily accessible.

## Navigation Structure
- Influencer Designer → Influencer Designer section
- Content Studio → Content Studio section
- Command Dashboard → Command Dashboard section
- Deployment Engine → Deployment Engine section
- Analytics & Insights → Analytics & Insights section
- Settings → Settings page
- Help → Help/documentation

## User Menu
Located at the bottom of the sidebar, the user menu displays the user's avatar, name, and a logout action. This placement keeps navigation items prominent while ensuring account controls remain accessible.

## Layout Pattern
Sidebar navigation with a fixed left sidebar (240px wide) and a flexible content area. The sidebar features the Influencer OS logo at the top, navigation items in the middle, and the user menu anchored at the bottom.

## Responsive Behavior
- **Desktop:** Full sidebar visible on left, content area fills remaining space
- **Tablet:** Same as desktop layout
- **Mobile:** Sidebar hidden by default, hamburger menu button in top-left corner opens sidebar as an overlay

## Design Notes
- Use fuchsia accent for active navigation items and key interactive elements
- Use cyan accent for hover states and secondary highlights
- Apply electric/holographic aesthetic with vibrant color combinations
- Include subtle transitions and animations for modern feel
- Support light and dark modes throughout
