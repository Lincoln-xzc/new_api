import { BarChart3, CreditCard, KeyRound, LibraryBig } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export function HowItWorks() {
  const { t } = useTranslation()

  const steps = [
    {
      num: '1',
      title: t('Publish the model catalog'),
      desc: t(
        'Expose available models, group access, and pricing so customers know exactly what they can call.'
      ),
      icon: <LibraryBig className='size-6' strokeWidth={1.5} />,
    },
    {
      num: '2',
      title: t('Sell credits and issue keys'),
      desc: t(
        'Users register, recharge, choose a plan, and create OpenAI-compatible keys from the console.'
      ),
      icon: <KeyRound className='size-6' strokeWidth={1.5} />,
    },
    {
      num: '3',
      title: t('Route, bill, and reconcile'),
      desc: t(
        'Every request is routed through the healthiest channel, logged with token usage, and settled against quota.'
      ),
      icon: <BarChart3 className='size-6' strokeWidth={1.5} />,
    },
  ]

  return (
    <section className='px-6 py-20 md:py-24'>
      <div className='mx-auto max-w-6xl'>
        <div className='mb-12 max-w-xl'>
          <p className='text-muted-foreground mb-3 text-xs font-medium tracking-wider uppercase'>
            {t('Launch flow')}
          </p>
          <h2 className='max-w-lg text-2xl font-semibold tracking-tight md:text-3xl'>
            {t('From model supply to customer billing in one loop')}
          </h2>
        </div>

        <div className='grid gap-6 md:grid-cols-3'>
          {steps.map((step) => (
            <div key={step.num} className='group relative rounded-lg border p-6 transition-colors hover:bg-muted/20'>
              <div className='text-muted-foreground/20 absolute top-4 right-4 font-mono text-4xl font-bold'>
                {step.num}
              </div>
              <div className='text-foreground relative mb-5 flex size-12 items-center justify-center rounded-md border'>
                {step.icon}
              </div>
              <h3 className='relative mb-2 text-base font-semibold'>{step.title}</h3>
              <p className='text-muted-foreground relative text-sm leading-relaxed'>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className='mt-10 rounded-lg border bg-muted/20 p-5 md:p-6'>
          <div className='flex items-start gap-4'>
            <div className='text-primary flex size-10 shrink-0 items-center justify-center rounded-md border bg-background'>
              <CreditCard className='size-5' />
            </div>
            <div>
              <p className='mb-1 font-medium'>{t('Revenue follows usage')}</p>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {t(
                  'The platform connects registration, recharge, API key creation, routing, and usage logs so the customer path feels complete instead of experimental.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
