import {
  BadgeDollarSign,
  ChartNoAxesCombined,
  Code,
  Gauge,
  KeyRound,
  Network,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface FeaturesProps {
  className?: string
}

export function Features(_props: FeaturesProps) {
  const { t } = useTranslation()

  const features = [
    {
      title: t('Sell model access with plans and quota'),
      desc: t(
        'Create customer keys, assign groups, and meter usage without exposing upstream credentials.'
      ),
      icon: <KeyRound className='size-4' />,
    },
    {
      title: t('Keep margins visible'),
      desc: t(
        'Track recharge revenue, token cost, per-model spend, and profit signals from one operating view.'
      ),
      icon: <BadgeDollarSign className='size-4' />,
    },
    {
      title: t('Route traffic across providers'),
      desc: t(
        'Distribute requests by channel priority, weight, health, and model availability.'
      ),
      icon: <Network className='size-4' />,
    },
    {
      title: t('OpenAI-compatible for customers'),
      desc: t(
        'Customers keep their existing SDKs and only change the Base URL and API key.'
      ),
      icon: <Code className='size-4' />,
    },
  ]

  const additionalFeatures = [
    {
      icon: Gauge,
      title: t('Operational controls'),
      desc: t(
        'Rate limits, channel status, and fallback routing for stable delivery'
      ),
    },
    {
      icon: ReceiptText,
      title: t('Usage ledger'),
      desc: t(
        'Request logs, tokens, errors, and quota settlement stay traceable'
      ),
    },
    {
      icon: ChartNoAxesCombined,
      title: t('Business analytics'),
      desc: t('See which users, models, and channels drive consumption'),
    },
    {
      icon: ShieldCheck,
      title: t('Access governance'),
      desc: t('Separate admin tools from customer self-service workflows'),
    },
  ]

  return (
    <section className='border-border/40 relative z-10 border-y px-6 py-20 md:py-24'>
      <div className='mx-auto max-w-6xl'>
        <div className='mb-14 max-w-xl'>
          <p className='text-muted-foreground mb-3 text-xs font-medium tracking-wider uppercase'>
            {t('Commercial operating layer')}
          </p>
          <h2 className='text-2xl leading-tight font-semibold tracking-tight md:text-3xl'>
            {t('Everything needed to run a paid model gateway')}
          </h2>
        </div>

        <div className='grid gap-px overflow-hidden rounded-lg border bg-border/40 md:grid-cols-2'>
          {features.map((f, i) => (
            <div
              key={i}
              className='group bg-background p-6 transition-colors hover:bg-muted/20 md:p-8'
            >
              <div className='text-primary mb-3 flex size-8 items-center justify-center rounded-md border'>
                {f.icon}
              </div>
              <h3 className='mb-2 text-base font-semibold'>{f.title}</h3>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <div className='mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12'>
          {additionalFeatures.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className='flex flex-col items-center text-center'>
                <div className='text-muted-foreground mb-3 flex size-12 items-center justify-center rounded-xl border'>
                  <Icon className='size-5' strokeWidth={1.5} />
                </div>
                <h3 className='mb-1.5 text-sm font-semibold'>{f.title}</h3>
                <p className='text-muted-foreground max-w-[200px] text-xs leading-relaxed'>
                  {f.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
