import { memo } from 'react'
import { ChevronRight, Copy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getLobeIcon } from '@/lib/lobe-icon'
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard'
import { cn } from '@/lib/utils'
import { GroupBadge } from '@/components/group-badge'
import { StatusBadge } from '@/components/status-badge'
import { DEFAULT_TOKEN_UNIT } from '../constants'
import {
  getDynamicDisplayGroupRatio,
  getDynamicPricingSummary,
} from '../lib/dynamic-price'
import { parseTags } from '../lib/filters'
import { isTokenBasedModel } from '../lib/model-helpers'
import { formatPrice, formatRequestPrice } from '../lib/price'
import type { PricingModel, TokenUnit } from '../types'
import { ModelPerfBadge, type ModelPerfBadgeData } from './model-perf-badge'

export interface ModelCardProps {
  model: PricingModel
  onClick: () => void
  priceRate?: number
  usdExchangeRate?: number
  tokenUnit?: TokenUnit
  showRechargePrice?: boolean
  perf?: ModelPerfBadgeData
}

function PriceMetric(props: {
  label: string
  value: string
  unit?: string
  muted?: boolean
}) {
  return (
    <div className='rounded-md border bg-muted/20 p-2'>
      <div className='text-muted-foreground text-[11px] font-medium'>
        {props.label}
      </div>
      <div
        className={cn(
          'mt-1 truncate font-mono text-sm font-semibold tabular-nums',
          props.muted && 'text-muted-foreground'
        )}
      >
        {props.value}
      </div>
      {props.unit && (
        <div className='text-muted-foreground/60 mt-0.5 text-[10px]'>
          {props.unit}
        </div>
      )}
    </div>
  )
}

export const ModelCard = memo(function ModelCard(props: ModelCardProps) {
  const { t } = useTranslation()
  const { copyToClipboard } = useCopyToClipboard()
  const tokenUnit = props.tokenUnit ?? DEFAULT_TOKEN_UNIT
  const priceRate = props.priceRate ?? 1
  const usdExchangeRate = props.usdExchangeRate ?? 1
  const showRechargePrice = props.showRechargePrice ?? false
  const isTokenBased = isTokenBasedModel(props.model)
  const tokenUnitLabel = tokenUnit === 'K' ? '1K' : '1M'
  const tags = parseTags(props.model.tags)
  const groups = props.model.enable_groups || []
  const endpoints = props.model.supported_endpoint_types || []
  const vendorIcon = props.model.vendor_icon
    ? getLobeIcon(props.model.vendor_icon, 28)
    : null
  const initial = props.model.model_name?.charAt(0).toUpperCase() || '?'
  const isDynamicPricing =
    props.model.billing_mode === 'tiered_expr' &&
    Boolean(props.model.billing_expr)
  const hasCachedPrice = isTokenBased && props.model.cache_ratio != null
  const dynamicSummary = isDynamicPricing
    ? getDynamicPricingSummary(props.model, {
        tokenUnit,
        showRechargePrice,
        priceRate,
        usdExchangeRate,
        groupRatioMultiplier: getDynamicDisplayGroupRatio(props.model),
      })
    : null

  const visibleGroups = groups.slice(0, 2)
  const hiddenGroupCount = Math.max(groups.length - visibleGroups.length, 0)
  const capabilityItems = [...new Set([...endpoints, ...tags])].slice(0, 4)
  const hiddenCapabilityCount = Math.max(
    endpoints.length + tags.length - capabilityItems.length,
    0
  )
  const providerName = props.model.vendor_name || t('Unknown provider')

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation()
    copyToClipboard(props.model.model_name || '')
  }

  return (
    <div
      className='group relative flex flex-col rounded-lg border bg-background p-4 transition-all hover:border-foreground/20 hover:shadow-sm'
    >
      <div className='flex items-start justify-between gap-3'>
        <div className='flex min-w-0 items-start gap-3'>
          <div className='flex size-10 shrink-0 items-center justify-center rounded-md border bg-muted/30'>
            {vendorIcon || (
              <span className='text-muted-foreground text-sm font-bold'>
                {initial}
              </span>
            )}
          </div>
          <div className='min-w-0'>
            <div className='text-muted-foreground text-[11px] font-medium'>
              {t('Model ID')}
            </div>
            <h3 className='text-foreground mt-0.5 line-clamp-2 font-mono text-sm leading-snug font-semibold break-all'>
              {props.model.model_name}
            </h3>
            <div className='text-muted-foreground mt-1 flex items-center gap-1.5 text-xs'>
              <span className='truncate'>{providerName}</span>
              <span className='text-muted-foreground/40'>·</span>
              <span>{isTokenBased ? t('Token-based') : t('Per Request')}</span>
            </div>
          </div>
        </div>

        <div className='flex shrink-0 items-center gap-1.5'>
          <button
            type='button'
            onClick={props.onClick}
            className='text-muted-foreground hover:text-foreground hover:bg-muted inline-flex h-8 items-center gap-1 rounded-md border px-2 text-xs transition-colors'
          >
            {t('View details')}
            <ChevronRight className='size-3.5' />
          </button>
          <button
            type='button'
            onClick={handleCopy}
            className='text-muted-foreground hover:text-foreground hover:bg-muted flex size-8 items-center justify-center rounded-md border transition-colors'
            title={t('Copy model ID')}
          >
            <Copy className='size-3.5' />
          </button>
        </div>
      </div>

      <div className='mt-4 grid gap-2 sm:grid-cols-3'>
        {dynamicSummary ? (
          dynamicSummary.isSpecialExpression ? (
            <div className='rounded-md border bg-amber-500/10 p-2 sm:col-span-3'>
              <div className='text-xs font-medium text-amber-700 dark:text-amber-300'>
                {t('Special billing expression')}
              </div>
              <code className='text-muted-foreground/80 mt-1 line-clamp-2 block font-mono text-[11px] break-all'>
                {dynamicSummary.rawExpression}
              </code>
            </div>
          ) : dynamicSummary.primaryEntries.length > 0 ? (
            dynamicSummary.primaryEntries
              .slice(0, 3)
              .map((entry) => (
                <PriceMetric
                  key={entry.key}
                  label={t(entry.shortLabel)}
                  value={entry.formatted}
                  unit={`/${tokenUnitLabel}`}
                />
              ))
          ) : (
            <PriceMetric
              label={t('Billing')}
              value={t('Dynamic Pricing')}
              muted
            />
          )
        ) : isTokenBased ? (
          <>
            <PriceMetric
              label={t('Input price')}
              value={formatPrice(
                props.model,
                'input',
                tokenUnit,
                showRechargePrice,
                priceRate,
                usdExchangeRate
              )}
              unit={`/${tokenUnitLabel}`}
            />
            <PriceMetric
              label={t('Output price')}
              value={formatPrice(
                props.model,
                'output',
                tokenUnit,
                showRechargePrice,
                priceRate,
                usdExchangeRate
              )}
              unit={`/${tokenUnitLabel}`}
            />
            {hasCachedPrice && (
              <PriceMetric
                label={t('Cached')}
                value={formatPrice(
                  props.model,
                  'cache',
                  tokenUnit,
                  showRechargePrice,
                  priceRate,
                  usdExchangeRate
                )}
                unit={`/${tokenUnitLabel}`}
              />
            )}
          </>
        ) : (
          <PriceMetric
            label={t('Price')}
            value={formatRequestPrice(
              props.model,
              showRechargePrice,
              priceRate,
              usdExchangeRate
            )}
            unit={`/${t('request')}`}
          />
        )}
      </div>

      <p className='text-muted-foreground mt-3 line-clamp-2 min-h-[2.5rem] flex-1 text-[13px] leading-relaxed'>
        {props.model.description || t('No description available.')}
      </p>

      <div className='mt-3 flex flex-wrap items-center gap-1.5 border-t pt-3'>
        {visibleGroups.map((group) => (
          <GroupBadge key={group} group={group} size='sm' />
        ))}
        {hiddenGroupCount > 0 && (
          <span className='text-muted-foreground text-xs'>
            +{hiddenGroupCount}
          </span>
        )}
        {isDynamicPricing && (
          <StatusBadge
            label={t('Dynamic Pricing')}
            variant='warning'
            copyable={false}
            size='sm'
          />
        )}
        {capabilityItems.map((item) => (
          <span
            key={item}
            className='text-muted-foreground rounded-md border bg-muted/20 px-1.5 py-0.5 text-[11px]'
          >
            {item}
          </span>
        ))}
        {capabilityItems.length === 0 && (
          <span className='text-muted-foreground/40 text-xs'>
            {t('No tags')}
          </span>
        )}
        {hiddenCapabilityCount > 0 && (
          <span className='text-muted-foreground text-[11px]'>
            +{hiddenCapabilityCount}
          </span>
        )}
        <ModelPerfBadge perf={props.perf} className='ml-auto' />
      </div>
    </div>
  )
})
