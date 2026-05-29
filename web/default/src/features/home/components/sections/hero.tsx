import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ShieldCheck,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()

  return (
    <section
      className={cn(
        'relative overflow-hidden px-6 pt-28 pb-16 md:pt-36 md:pb-20',
        props.className
      )}
    >
      <div className='relative mx-auto flex max-w-5xl flex-col items-center text-center'>
        <div
          className='mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur'
        >
          <ShieldCheck className='size-3.5 text-primary' aria-hidden='true' />
          {t('Commercial AI API gateway')}
        </div>

        <h1 className='max-w-4xl text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-semibold tracking-tight'>
          {t('Turn model access into')}
          <br />
          <span className='text-primary'>{t('a billable API business')}</span>
        </h1>

        <p className='text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed md:text-lg'>
          {t(
            'Offer OpenAI-compatible keys, route traffic across premium and budget models, and settle every request with transparent usage data.'
          )}
        </p>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          {props.isAuthenticated ? (
            <Button
              size='lg'
              className='group h-11 rounded-md px-8'
              render={<Link to='/dashboard' />}
            >
              {t('Go to Dashboard')}
              <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
            </Button>
          ) : (
            <>
              <Button
                size='lg'
                className='group h-11 rounded-md px-8'
                render={<Link to='/sign-up' />}
              >
                {t('Start your API platform')}
                <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='h-11 rounded-md px-8'
                render={<Link to='/pricing' />}
              >
                {t('View available models')}
              </Button>
            </>
          )}
        </div>

        <div className='mt-12 grid w-full max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-lg border bg-border/40'>
          {[
            { icon: BarChart3, label: t('API keys for customers') },
            { icon: ShieldCheck, label: t('Recharge and quota') },
            { icon: BookOpen, label: t('Multi-channel routing') },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className='flex items-center justify-center gap-2 bg-background px-4 py-3'>
                <Icon className='size-4 text-muted-foreground' aria-hidden='true' />
                <span className='text-sm text-muted-foreground'>{item.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
