import { Sparkles, Image, Layout, Send, BarChart3, Settings, HelpCircle } from 'lucide-react'
import { AppShell } from './components/AppShell'

export default function ShellPreview() {
  const navigationItems = [
    {
      label: 'Influencer Designer',
      href: '/influencer-designer',
      icon: Sparkles,
      isActive: true,
    },
    {
      label: 'Content Studio',
      href: '/content-studio',
      icon: Image,
    },
    {
      label: 'Command Dashboard',
      href: '/command-dashboard',
      icon: Layout,
    },
    {
      label: 'Deployment Engine',
      href: '/deployment-engine',
      icon: Send,
    },
    {
      label: 'Analytics & Insights',
      href: '/analytics-insights',
      icon: BarChart3,
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: Settings,
    },
    {
      label: 'Help',
      href: '/help',
      icon: HelpCircle,
    },
  ]

  const user = {
    name: 'Alex Morgan',
    email: 'alex@influenceros.app',
  }

  return (
    <>
      {/* Google Fonts Import */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <style>
        {`
          body {
            font-family: 'Inter', sans-serif;
          }
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Space Grotesk', sans-serif;
          }
          code, pre {
            font-family: 'JetBrains Mono', monospace;
          }
        `}
      </style>

      <AppShell
        navigationItems={navigationItems}
        user={user}
        onNavigate={(href) => console.log('Navigate to:', href)}
        onLogout={() => console.log('Logout')}
      >
        <div className="p-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Influencer Designer
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Create and configure AI influencers with visual identity, personality traits, voice,
              boundaries, and brand rules.
            </p>
          </div>

          <div className="grid gap-6">
            {/* Sample Content Card */}
            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Sample Content Area
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                This is where section-specific content will render. Each section's screen designs
                will appear in this content area while the shell navigation remains persistent.
              </p>
              <div className="flex gap-3">
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-fuchsia-600 to-fuchsia-700 hover:from-fuchsia-700 hover:to-fuchsia-800 text-white font-medium transition-all shadow-sm hover:shadow">
                  Primary Action
                </button>
                <button className="px-4 py-2 rounded-lg bg-cyan-50 dark:bg-cyan-950/30 text-cyan-700 dark:text-cyan-400 font-medium hover:bg-cyan-100 dark:hover:bg-cyan-950/50 transition-colors">
                  Secondary Action
                </button>
              </div>
            </div>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-lg bg-gradient-to-br from-fuchsia-50 to-cyan-50 dark:from-fuchsia-950/20 dark:to-cyan-950/20 border border-fuchsia-200/50 dark:border-fuchsia-800/50">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Electric Design
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Vibrant fuchsia and cyan accents create a holographic, modern aesthetic.
                </p>
              </div>
              <div className="p-5 rounded-lg bg-gradient-to-br from-cyan-50 to-fuchsia-50 dark:from-cyan-950/20 dark:to-fuchsia-950/20 border border-cyan-200/50 dark:border-cyan-800/50">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Responsive Shell
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Sidebar navigation adapts to mobile with a collapsible hamburger menu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AppShell>
    </>
  )
}
