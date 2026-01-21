import data from '@/../product/sections/content-studio/data.json'
import influencerData from '@/../product/sections/influencer-designer/data.json'
import { ContentStudio } from './components/ContentStudio'

export default function ContentStudioPreview() {
  // Map influencer data to the format expected by InfluencerSelector
  const influencers = influencerData.influencers.map(inf => ({
    id: inf.id,
    name: inf.visualIdentity.name,
    avatarUrl: inf.visualIdentity.foundationImageUrl
  }))

  return (
    <ContentStudio
      content={data.content}
      contentProtocols={data.contentProtocols}
      influencers={influencers}
      selectedInfluencerId={undefined}
      onSelectInfluencer={(id) => console.log('Select influencer:', id)}
      onApprove={(id) => console.log('Approve content:', id)}
      onEdit={(id, newCaption) => console.log('Edit content:', id, newCaption)}
      onDelete={(id) => console.log('Delete content:', id)}
      onRegenerate={(id, feedback) => console.log('Regenerate content:', id, 'with feedback:', feedback)}
      onDuplicate={(id) => console.log('Duplicate content:', id)}
      onSchedule={(id, date) => console.log('Schedule content:', id, 'for:', date)}
      onCreateProtocol={(protocol) => console.log('Create protocol:', protocol)}
      onActivateProtocol={(id) => console.log('Toggle protocol:', id)}
      onEditProtocol={(id, updates) => console.log('Edit protocol:', id, updates)}
      onDeleteProtocol={(id) => console.log('Delete protocol:', id)}
    />
  )
}
