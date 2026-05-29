/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Boxes,
  FileText,
  Layers3,
  Search,
} from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { Markdown } from '@/components/ui/markdown'
import { Button } from '@/components/ui/button'
import { PublicLayout } from '@/components/layout'
import { Footer } from '@/components/layout/components/footer'
import { usePricingData } from '@/features/pricing/hooks/use-pricing-data'
import { CTA, Features, Hero, HowItWorks, Stats } from './components'
import { useHomePageContent } from './hooks'
import { getHomeLandingAccess } from './lib/home-landing-access'

export function Home() {
  const navigate = useNavigate()
  const { auth } = useAuthStore()
  const landingAccess = getHomeLandingAccess(auth.user?.role)
  const redirectTarget = landingAccess.canViewLanding
    ? null
    : landingAccess.redirectTarget

  useEffect(() => {
    if (redirectTarget === 'dashboardOverview') {
      void navigate({
        to: '/dashboard/$section',
        params: { section: 'overview' },
        replace: true,
      })
    }
  }, [navigate, redirectTarget])

  if (!landingAccess.canViewLanding) {
    return null
  }

  if (landingAccess.landingVariant === 'public') {
    return <PublicHomeLanding />
  }

  return <ManagementHomeLanding />
}

function PublicHomeLanding() {
  const { t } = useTranslation()
  const { models, vendors, usableGroup, isLoading } = usePricingData()
  const groups = Object.keys(usableGroup || {})

  const summaryItems = [
    {
      icon: Boxes,
      label: t('Enabled models'),
      value: isLoading ? '...' : models.length.toLocaleString(),
      hint: t('Enabled on this site'),
    },
    {
      icon: Layers3,
      label: t('User groups'),
      value: isLoading ? '...' : groups.length.toLocaleString(),
      hint: t('Groups available for keys'),
    },
    {
      icon: FileText,
      label: t('Vendor'),
      value: isLoading ? '...' : vendors.length.toLocaleString(),
      hint: t('Models are filtered by your group and administrator pricing settings.'),
    },
  ]

  const entryItems = [
    {
      icon: Search,
      title: t('Available models'),
      description: t('Find a model ID, compare pricing, then copy it into your client.'),
      to: '/pricing',
    },
    {
      icon: BarChart3,
      title: t('Rankings'),
      description: t('Public rankings page based on live usage data.'),
      to: '/rankings',
    },
    {
      icon: BookOpen,
      title: t('Docs'),
      description: t('Copy Base URL and SDK examples for your app'),
      to: '/docs',
    },
  ] as const

  return (
    <PublicLayout showMainContainer={false}>
      <main className='min-h-screen border-b px-6 pt-28 pb-14'>
        <div className='mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start'>
          <section className='max-w-3xl'>
            <p className='text-muted-foreground mb-3 text-xs font-medium tracking-wider uppercase'>
              {t('Model catalog')}
            </p>
            <h1 className='text-4xl leading-tight font-semibold tracking-tight md:text-6xl'>
              {t('Available models')}
            </h1>
            <p className='text-muted-foreground mt-5 max-w-2xl text-base leading-relaxed md:text-lg'>
              {t('Find a model ID, compare pricing, then copy it into your client.')}
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-3'>
              <Button className='group rounded-md' render={<Link to='/pricing' />}>
                {t('View available models')}
                <ArrowRight className='ml-1 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
              <Button
                variant='outline'
                className='rounded-md'
                render={<Link to='/rankings' />}
              >
                <BarChart3 className='size-4' />
                {t('Rankings')}
              </Button>
            </div>
          </section>

          <aside className='bg-card rounded-lg border p-4 shadow-sm'>
            <div className='grid gap-3'>
              {summaryItems.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className='bg-background rounded-md border p-3'>
                    <div className='text-muted-foreground flex items-center gap-2 text-xs font-medium'>
                      <Icon className='size-3.5' aria-hidden='true' />
                      {item.label}
                    </div>
                    <div className='mt-1 text-lg font-semibold tabular-nums'>
                      {item.value}
                    </div>
                    <div className='text-muted-foreground mt-0.5 text-xs'>
                      {item.hint}
                    </div>
                  </div>
                )
              })}
            </div>
          </aside>
        </div>

        <div className='mx-auto mt-10 grid max-w-7xl gap-3 md:grid-cols-3'>
          {entryItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.title}
                to={item.to}
                className='bg-card hover:bg-muted/30 rounded-lg border p-4 transition-colors'
              >
                <div className='bg-muted mb-4 flex size-9 items-center justify-center rounded-md'>
                  <Icon className='size-4' aria-hidden='true' />
                </div>
                <h2 className='text-sm font-semibold'>{item.title}</h2>
                <p className='text-muted-foreground mt-2 text-sm leading-relaxed'>
                  {item.description}
                </p>
              </Link>
            )
          })}
        </div>
      </main>
      <Footer />
    </PublicLayout>
  )
}

function ManagementHomeLanding() {
  const { t } = useTranslation()
  const { auth } = useAuthStore()
  const isAuthenticated = !!auth.user
  const { content, isLoaded, isUrl } = useHomePageContent()

  if (!isLoaded) {
    return (
      <PublicLayout showMainContainer={false}>
        <main className='flex min-h-screen items-center justify-center'>
          <div className='text-muted-foreground'>{t('Loading...')}</div>
        </main>
      </PublicLayout>
    )
  }

  if (content) {
    return (
      <PublicLayout showMainContainer={false}>
        <main className='overflow-x-hidden'>
          {isUrl ? (
            <iframe
              src={content}
              className='h-screen w-full border-none'
              title={t('Custom Home Page')}
            />
          ) : (
            <div className='container mx-auto py-8'>
              <Markdown className='custom-home-content'>{content}</Markdown>
            </div>
          )}
        </main>
      </PublicLayout>
    )
  }

  return (
    <PublicLayout showMainContainer={false}>
      <Hero isAuthenticated={isAuthenticated} />
      <Stats />
      <Features />
      <HowItWorks />
      <CTA isAuthenticated={isAuthenticated} />
      <Footer />
    </PublicLayout>
  )
}
