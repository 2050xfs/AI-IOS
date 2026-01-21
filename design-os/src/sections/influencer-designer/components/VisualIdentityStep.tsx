import { useState } from 'react'
import { Sparkles, RefreshCw, Check, Play } from 'lucide-react'
import type { VisualIdentityStepProps } from '@/../product/sections/influencer-designer/types'

export function VisualIdentityStep({
  data,
  onApprove,
  currentStep,
  totalSteps,
}: VisualIdentityStepProps) {
  const [ageRange, setAgeRange] = useState('20-29')
  const [bodyType, setBodyType] = useState('athletic')
  const [wardrobeStyle, setWardrobeStyle] = useState('casual')
  const [lightingMood, setLightingMood] = useState('natural')
  const [promptText, setPromptText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [foundationImage, setFoundationImage] = useState(data?.foundationImageUrl || '')
  const [contactSheet, setContactSheet] = useState(data?.contactSheet || [])
  const [videoSamples, setVideoSamples] = useState(data?.videoSampleUrls || [])
  const [showContactSheet, setShowContactSheet] = useState(false)

  const handleGenerateFoundation = () => {
    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      setFoundationImage('/assets/placeholder-influencer.jpg')
      setIsGenerating(false)
    }, 2000)
  }

  const handleApproveFoundation = () => {
    setIsGenerating(true)
    setShowContactSheet(true)
    // Simulate contact sheet and video generation
    setTimeout(() => {
      const mockContactSheet = [
        { label: 'Front View', imageUrl: '/assets/placeholder-front.jpg' },
        { label: 'Profile Left', imageUrl: '/assets/placeholder-profile-left.jpg' },
        { label: 'Profile Right', imageUrl: '/assets/placeholder-profile-right.jpg' },
        { label: '3/4 View', imageUrl: '/assets/placeholder-three-quarter.jpg' },
        { label: 'Full Body Front', imageUrl: '/assets/placeholder-full-front.jpg' },
        { label: 'Full Body Side', imageUrl: '/assets/placeholder-full-side.jpg' },
        { label: 'Close-Up', imageUrl: '/assets/placeholder-closeup.jpg' },
        { label: 'Action Shot', imageUrl: '/assets/placeholder-action.jpg' },
        { label: 'Wide Shot', imageUrl: '/assets/placeholder-wide.jpg' },
        { label: 'Low Angle', imageUrl: '/assets/placeholder-low.jpg' },
        { label: 'High Angle', imageUrl: '/assets/placeholder-high.jpg' },
        { label: 'Candid Pose', imageUrl: '/assets/placeholder-candid.jpg' },
      ]
      setContactSheet(mockContactSheet)
      setVideoSamples(['/assets/placeholder-video.mp4', '/assets/placeholder-video2.mp4'])
      setIsGenerating(false)
    }, 3000)
  }

  const handleApproveVisualIdentity = () => {
    onApprove?.({
      foundationImageUrl: foundationImage,
      contactSheet,
      videoSampleUrls: videoSamples,
      description: promptText || `${ageRange} ${bodyType} ${wardrobeStyle} ${lightingMood}`,
    })
  }

  return (
    <div className="space-y-6">
      {/* Parameter Controls */}
      {!foundationImage && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Define Appearance
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Age Range
              </label>
              <select
                value={ageRange}
                onChange={(e) => setAgeRange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
              >
                <option value="18-24">18-24</option>
                <option value="25-34">25-34</option>
                <option value="35-44">35-44</option>
                <option value="45+">45+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Body Type
              </label>
              <select
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
              >
                <option value="athletic">Athletic</option>
                <option value="slender">Slender</option>
                <option value="curvy">Curvy</option>
                <option value="average">Average</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Wardrobe Style
              </label>
              <select
                value={wardrobeStyle}
                onChange={(e) => setWardrobeStyle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
              >
                <option value="casual">Casual</option>
                <option value="business">Business</option>
                <option value="streetwear">Streetwear</option>
                <option value="luxury">Luxury</option>
                <option value="athletic">Athletic</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Lighting Mood
              </label>
              <select
                value={lightingMood}
                onChange={(e) => setLightingMood(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
              >
                <option value="natural">Natural</option>
                <option value="studio">Studio</option>
                <option value="golden-hour">Golden Hour</option>
                <option value="dramatic">Dramatic</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Detailed Description (Optional)
            </label>
            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Describe specific features, expressions, or styling details..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-fuchsia-500 dark:focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all resize-none"
            />
          </div>

          <button
            onClick={handleGenerateFoundation}
            disabled={isGenerating}
            className="mt-4 w-full px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-500 hover:to-fuchsia-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-fuchsia-500/50 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Foundation Image</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Foundation Image Preview */}
      {foundationImage && !showContactSheet && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Foundation Image
          </h3>

          <div className="relative aspect-[3/4] max-w-md mx-auto rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-4">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${foundationImage})` }}
            />
            <div className="absolute inset-0 ring-2 ring-fuchsia-500/50 ring-inset rounded-xl" />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setFoundationImage('')}
              className="flex-1 px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
            <button
              onClick={handleApproveFoundation}
              disabled={isGenerating}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-500 hover:to-fuchsia-600 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-fuchsia-500/50 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  <span>Approve & Continue</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Contact Sheet & Video Samples */}
      {showContactSheet && contactSheet.length > 0 && (
        <div className="space-y-6">
          {/* Contact Sheet */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Contact Sheet
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {contactSheet.map((angle, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform group-hover:scale-105"
                      style={{ backgroundImage: `url(${angle.imageUrl})` }}
                    />
                  </div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1 text-center">
                    {angle.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Video Samples */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Video Samples
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videoSamples.map((videoUrl, index) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-fuchsia-600/90 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 text-xs font-medium text-white bg-slate-900/70 backdrop-blur-sm px-2 py-1 rounded">
                    {index === 0 ? 'Expressions' : 'Movements'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Approve Visual Identity */}
          <button
            onClick={handleApproveVisualIdentity}
            className="w-full px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-cyan-500 hover:from-fuchsia-500 hover:to-cyan-400 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-fuchsia-500/50 flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" />
            <span>Approve Visual Identity</span>
          </button>
        </div>
      )}
    </div>
  )
}
