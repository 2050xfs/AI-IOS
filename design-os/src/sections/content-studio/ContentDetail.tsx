import data from '@/../product/sections/content-studio/data.json'
import { ContentDetail } from './components/ContentDetail'

export default function ContentDetailPreview() {
  // Use the first content piece as an example
  const exampleContent = data.content[0]

  return (
    <ContentDetail
      content={exampleContent}
      onBack={() => console.log('Navigate back to studio')}
      onApprove={() => console.log('Approve content:', exampleContent.id)}
      onEdit={(newCaption) => console.log('Edit caption:', newCaption)}
      onDelete={() => console.log('Delete content:', exampleContent.id)}
      onRegenerate={(feedback) => console.log('Regenerate with feedback:', feedback)}
      onDuplicate={() => console.log('Duplicate content:', exampleContent.id)}
      onSchedule={(date) => console.log('Schedule for:', date)}
    />
  )
}
