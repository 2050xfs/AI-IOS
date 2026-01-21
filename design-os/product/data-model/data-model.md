# Data Model

## Entities

### Influencer
AI influencer entity with persistent identity, including visual style, personality, voice, brand rules, and memory. Represents a long-term digital asset that maintains coherence across all content and time.

### Content
Generated images and videos created for a specific influencer. Represents the visual assets that express the influencer's identity and messaging.

### Campaign
Orchestrated publishing initiative coordinating multiple influencers with shared goals, targeting, and scheduling. Represents strategic marketing efforts across the platform.

### Platform
Social media destination (Instagram, TikTok) with platform-specific settings and credentials. Represents the external channels where influencers publish content.

### Deployment
Individual post published to a specific platform, linking content to its live presence. Represents the actual published instance of content on a social platform.

### Analytics Record
Performance metrics and audience data tracking influencer performance over time. Represents the measurable outcomes and insights for strategic decision-making.

## Relationships

- Influencer has many Content
- Content belongs to one Influencer
- Campaign coordinates many Influencers
- Influencer participates in many Campaigns
- Deployment belongs to one Content and one Platform
- Analytics Record belongs to one Influencer
- Analytics Record may track one Deployment
