import { CreationWizard } from './components/CreationWizard'

export default function CreationWizardPreview() {
  return (
    <CreationWizard
      onSave={(influencer) => {
        console.log('Save influencer:', influencer)
        alert('Influencer saved successfully! (In production, this would save to your database)')
      }}
      onCancel={() => {
        console.log('Cancel wizard')
        alert('Wizard cancelled (In production, this would return to the influencer list)')
      }}
    />
  )
}
