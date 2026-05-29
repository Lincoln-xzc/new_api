import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

interface CTAProps {
  className?: string
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps) {
  const { t } = useTranslation()

  if (props.isAuthenticated) {
    return null
  }

  return (
    <section className='px-6 py-20 md:py-28'>
      <div className='mx-auto max-w-6xl'>
        <div className='flex flex-col items-center rounded-lg border bg-muted/20 px-8 py-12 text-center md:px-16 md:py-16'>
          <p className='text-muted-foreground mb-4 text-xs font-medium tracking-wider uppercase'>
            {t('Ready for customers')}
          </p>
          <h2 className='max-w-2xl text-2xl leading-tight font-semibold tracking-tight md:text-3xl'>
            {t('Launch a model API business that customers can understand')}
          </h2>
          <p className='text-muted-foreground mt-4 max-w-2xl text-sm leading-relaxed md:text-base'>
            {t(
              'Show model availability, sell quota, issue keys, and keep every token auditable from the same product surface.'
            )}
          </p>
          <div className='mt-8 flex flex-wrap items-center gap-3'>
            <Button className='group h-11 rounded-md px-8' render={<Link to='/sign-up' />}>
              {t('Create account')}
              <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
            </Button>
            <Button
              variant='outline'
              className='h-11 rounded-md px-8'
              render={<Link to='/pricing' />}
            >
              {t('View available models')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
