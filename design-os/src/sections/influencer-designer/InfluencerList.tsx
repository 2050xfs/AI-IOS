import data from '@/../product/sections/influencer-designer/data.json'
import { InfluencerList } from './components/InfluencerList'

export default function InfluencerListPreview() {
  return (
    <InfluencerList
      influencers={data.influencers}
      onView={(id) => console.log('View influencer:', id)}
      onEdit={(id) => console.log('Edit influencer:', id)}
      onDelete={(id) => console.log('Delete influencer:', id)}
      onDuplicate={(id) => console.log('Duplicate influencer:', id)}
      onCreate={() => console.log('Create new influencer')}
    />
  )
}
