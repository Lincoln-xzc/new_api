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
import { useMemo, type ElementType, type ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import {
  Activity,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  KeyRound,
  ListChecks,
  MessageSquareText,
  ReceiptText,
  ShieldCheck,
  Terminal,
  WalletCards,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/stores/auth-store'
import { getUserModels } from '@/lib/api'
import { formatQuota } from '@/lib/format'
import { useStatus } from '@/hooks/use-status'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { CopyButton } from '@/components/copy-button'
import { SectionPageLayout } from '@/components/layout'
import { getApiKeys } from '@/features/keys/api'
import { usePricingData } from '@/features/pricing/hooks/use-pricing-data'

function getOrigin() {
  if (typeof window === 'undefined') return ''
  return window.location.origin
}

function getApiBaseUrl(serverAddress?: unknown) {
  const raw = typeof serverAddress === 'string' ? serverAddress.trim() : ''
  const base = raw || getOrigin()
  return base.replace(/\/+$/, '')
}

function buildEnvExample(baseUrl: string, model: string) {
  return [
    `NEW_API_BASE_URL=${baseUrl}/v1`,
    'NEW_API_KEY=sk-your-api-key',
    `NEW_API_MODEL=${model}`,
  ].join('\n')
}

function buildOpenAIExample(baseUrl: string, model: string) {
  return [
    "import OpenAI from 'openai'",
    '',
    'const client = new OpenAI({',
    '  apiKey: process.env.NEW_API_KEY,',
    `  baseURL: '${baseUrl}/v1',`,
    '})',
    '',
    'const completion = await client.chat.completions.create({',
    `  model: '${model}',`,
    "  messages: [{ role: 'user', content: 'Say hello in one sentence.' }],",
    '})',
    '',
    'console.log(completion.choices[0]?.message?.content)',
  ].join('\n')
}

function buildPythonExample(baseUrl: string, model: string) {
  return [
    'import os',
    'from openai import OpenAI',
    '',
    'client = OpenAI(',
    '    api_key=os.environ["NEW_API_KEY"],',
    `    base_url="${baseUrl}/v1",`,
    ')',
    '',
    'completion = client.chat.completions.create(',
    `    model="${model}",`,
    '    messages=[{"role": "user", "content": "Say hello in one sentence."}],',
    ')',
    '',
    'print(completion.choices[0].message.content)',
  ].join('\n')
}

function buildCurlExample(baseUrl: string, model: string) {
  return [
    `curl ${baseUrl}/v1/chat/completions \\`,
    '  -H "Content-Type: application/json" \\',
    '  -H "Authorization: Bearer $NEW_API_KEY" \\',
    `  -d '{"model":"${model}","messages":[{"role":"user","content":"Say hello in one sentence."}]}'`,
  ].join('\n')
}

function CodeBlock(props: {
  title: string
  value: string
  description?: string
  icon?: ElementType
}) {
  const { t } = useTranslation()
  const Icon = props.icon ?? Code2

  return (
    <Card className='rounded-lg'>
      <CardHeader className='border-b'>
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0'>
            <CardTitle className='flex items-center gap-2'>
              <Icon className='size-4' aria-hidden='true' />
              {props.title}
            </CardTitle>
            {props.description && (
              <CardDescription>{props.description}</CardDescription>
            )}
          </div>
          <CopyButton
            value={props.value}
            variant='outline'
            size='sm'
            className='h-8 gap-1.5 px-2.5'
            tooltip={t('Copy code')}
            successTooltip={t('Copied!')}
            aria-label={t('Copy code')}
          >
            {t('Copy')}
          </CopyButton>
        </div>
      </CardHeader>
      <CardContent>
        <pre className='bg-muted/50 overflow-x-auto rounded-md border p-3 text-xs leading-relaxed'>
          <code>{props.value}</code>
        </pre>
      </CardContent>
    </Card>
  )
}

function StatItem(props: { icon: ElementType; label: string; value: string }) {
  const Icon = props.icon

  return (
    <div className='bg-background rounded-lg border p-3'>
      <div className='text-muted-foreground flex items-center gap-2 text-xs font-medium'>
        <Icon className='size-3.5' aria-hidden='true' />
        {props.label}
      </div>
      <div className='mt-1 truncate text-sm font-semibold'>{props.value}</div>
    </div>
  )
}

function StepCard(props: {
  icon: ElementType
  title: string
  description: string
  children?: ReactNode
}) {
  const Icon = props.icon

  return (
    <Card className='rounded-lg'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-base'>
          <span className='bg-muted flex size-8 items-center justify-center rounded-md border'>
            <Icon className='size-4' aria-hidden='true' />
          </span>
          {props.title}
        </CardTitle>
        <CardDescription>{props.description}</CardDescription>
      </CardHeader>
      {props.children && <CardContent>{props.children}</CardContent>}
    </Card>
  )
}

function ReferenceRow(props: {
  label: string
  value: string
  description: string
  copyValue?: string
}) {
  const { t } = useTranslation()

  return (
    <div className='grid gap-3 border-b px-4 py-3 last:border-b-0 md:grid-cols-[10rem_1fr_auto] md:items-center'>
      <div className='text-sm font-medium'>{props.label}</div>
      <div className='min-w-0'>
        <div className='truncate font-mono text-sm'>{props.value}</div>
        <div className='text-muted-foreground mt-1 text-xs'>
          {props.description}
        </div>
      </div>
      {props.copyValue && (
        <CopyButton
          value={props.copyValue}
          variant='outline'
          size='sm'
          className='h-8 justify-self-start md:justify-self-end'
          tooltip={t('Copy')}
          successTooltip={t('Copied!')}
          aria-label={t('Copy')}
        >
          {t('Copy')}
        </CopyButton>
      )}
    </div>
  )
}

export function IntegrationDocs() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.auth.user)
  const isAuthenticated = !!user
  const { status } = useStatus()
  const pricingData = usePricingData()

  const baseUrl = useMemo(
    () => getApiBaseUrl(status?.server_address),
    [status?.server_address]
  )

  const modelsQuery = useQuery({
    queryKey: ['integration-docs', 'user-models'],
    queryFn: async () => {
      const result = await getUserModels()
      return result.success ? (result.data ?? []) : []
    },
    staleTime: 5 * 60 * 1000,
    enabled: isAuthenticated,
  })

  const apiKeysQuery = useQuery({
    queryKey: ['integration-docs', 'api-keys'],
    queryFn: async () => {
      const result = await getApiKeys({ p: 1, size: 50 })
      return result.success ? (result.data?.items ?? []) : []
    },
    staleTime: 60 * 1000,
    enabled: isAuthenticated,
  })

  const publicModels = useMemo(
    () => pricingData.models.map((item) => item.model_name),
    [pricingData.models]
  )
  const models = isAuthenticated ? (modelsQuery.data ?? []) : publicModels
  const model = models[0] ?? 'gpt-4.1'
  const activeKeys = (apiKeysQuery.data ?? []).filter((key) => key.status === 1)
  const baseUrlWithVersion = `${baseUrl}/v1`
  const publicDocsLoading = !isAuthenticated && pricingData.isLoading

  const stats = isAuthenticated
    ? [
        {
          icon: WalletCards,
          label: t('Remaining balance'),
          value: formatQuota(user?.quota ?? 0),
        },
        {
          icon: Activity,
          label: t('Active keys'),
          value: String(activeKeys.length),
        },
        {
          icon: Boxes,
          label: t('Available models'),
          value: String(models.length),
        },
        {
          icon: CheckCircle2,
          label: t('User group'),
          value: user?.group || 'default',
        },
      ]
    : [
        {
          icon: Terminal,
          label: t('Base URL'),
          value: baseUrlWithVersion,
        },
        {
          icon: ShieldCheck,
          label: t('Authentication'),
          value: 'Bearer API Key',
        },
        {
          icon: Boxes,
          label: t('Available models'),
          value: publicDocsLoading ? '...' : String(models.length),
        },
        {
          icon: CheckCircle2,
          label: t('User group'),
          value: 'default',
        },
      ]

  const endpointRows = [
    {
      endpoint: '/v1/chat/completions',
      usage: t('Text chat and most OpenAI-compatible chat clients'),
    },
    {
      endpoint: '/v1/embeddings',
      usage: t('Embedding models when enabled for your group'),
    },
    {
      endpoint: '/v1/models',
      usage: t('List models available to the current API key'),
    },
  ]

  const checks = [
    t('Use a key created in the API Keys page, not an upstream provider key.'),
    t('Use a model ID shown in the model catalog or in the list below.'),
    t('Keep enough balance or quota before sending production traffic.'),
    t('Check usage logs when a request fails or costs look unusual.'),
  ]

  return (
    <SectionPageLayout>
      <SectionPageLayout.Title>{t('Integration docs')}</SectionPageLayout.Title>
      <SectionPageLayout.Actions>
        <Button variant='outline' render={<Link to='/pricing' />}>
          <Boxes data-icon='inline-start' />
          {t('View Models')}
        </Button>
        {isAuthenticated ? (
          <Button render={<Link to='/keys' />}>
            <KeyRound data-icon='inline-start' />
            {t('Create API Key')}
          </Button>
        ) : (
          <Button render={<Link to='/sign-in' search={{ redirect: '/keys' }} />}>
            <KeyRound data-icon='inline-start' />
            {t('Create API Key')}
          </Button>
        )}
      </SectionPageLayout.Actions>
      <SectionPageLayout.Content>
        <div className='grid gap-4'>
          <Card className='rounded-lg'>
            <CardHeader className='border-b'>
              <CardTitle>
                {t('Connect with an OpenAI-compatible API')}
              </CardTitle>
              <CardDescription>
                {t(
                  'Use the platform Base URL, your API key, and an allowed model ID to connect SDKs, agents, and business systems.'
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className='grid gap-3 md:grid-cols-4'>
                {stats.map((item) => (
                  <StatItem
                    key={item.label}
                    icon={item.icon}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <div className='grid gap-4 lg:grid-cols-3'>
            <StepCard
              icon={KeyRound}
              title={t('1. Create an API key')}
              description={t(
                'Generate a customer key in the console. The key represents your account, quota, and permissions.'
              )}
            >
              {isAuthenticated ? (
                <Button variant='outline' render={<Link to='/keys' />}>
                  <KeyRound data-icon='inline-start' />
                  {t('Go to API Keys')}
                </Button>
              ) : (
                <Button
                  variant='outline'
                  render={<Link to='/sign-in' search={{ redirect: '/keys' }} />}
                >
                  <KeyRound data-icon='inline-start' />
                  {t('Go to API Keys')}
                </Button>
              )}
            </StepCard>
            <StepCard
              icon={Boxes}
              title={t('2. Choose a model')}
              description={t(
                'Pick a model ID that is available to your user group. Different models can have different billing ratios.'
              )}
            >
              <Button variant='outline' render={<Link to='/pricing' />}>
                <Boxes data-icon='inline-start' />
                {t('View available models')}
              </Button>
            </StepCard>
            <StepCard
              icon={ClipboardCheck}
              title={t('3. Send requests and review usage')}
              description={t(
                'Requests are routed by the platform and settled into quota. Logs show model, tokens, status, and cost.'
              )}
            >
              {isAuthenticated ? (
                <Button variant='outline' render={<Link to='/usage-logs' />}>
                  <Activity data-icon='inline-start' />
                  {t('View Usage Logs')}
                </Button>
              ) : (
                <Button
                  variant='outline'
                  render={
                    <Link to='/sign-in' search={{ redirect: '/usage-logs' }} />
                  }
                >
                  <Activity data-icon='inline-start' />
                  {t('View Usage Logs')}
                </Button>
              )}
            </StepCard>
          </div>

          <div className='grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]'>
            <div className='grid gap-4'>
              <Card className='rounded-lg'>
                <CardHeader className='border-b'>
                  <CardTitle>{t('Connection values')}</CardTitle>
                  <CardDescription>
                    {t(
                      'Copy these values into your SDK, proxy, agent framework, or automation tool.'
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent className='p-0'>
                  <ReferenceRow
                    label={t('Base URL')}
                    value={baseUrlWithVersion}
                    description={t(
                      'Use this as the OpenAI-compatible baseURL.'
                    )}
                    copyValue={baseUrlWithVersion}
                  />
                  <ReferenceRow
                    label={t('Authentication')}
                    value='Authorization: Bearer YOUR_API_KEY'
                    description={t(
                      'Replace YOUR_API_KEY with a key created on this platform.'
                    )}
                    copyValue='Authorization: Bearer YOUR_API_KEY'
                  />
                  <ReferenceRow
                    label={t('Model ID')}
                    value={model}
                    description={t(
                      'Pass this value in the model field of each request.'
                    )}
                    copyValue={model}
                  />
                </CardContent>
              </Card>

              <CodeBlock
                icon={ListChecks}
                title={t('Environment variables')}
                description={t(
                  'Store connection settings outside your application source code.'
                )}
                value={buildEnvExample(baseUrl, model)}
              />

              <CodeBlock
                title={t('OpenAI SDK for Node.js')}
                description={t(
                  'Set baseURL to this platform and keep your user API key in an environment variable.'
                )}
                value={buildOpenAIExample(baseUrl, model)}
              />

              <CodeBlock
                title={t('OpenAI SDK for Python')}
                description={t(
                  'The official OpenAI Python client can call this platform with the same Base URL pattern.'
                )}
                value={buildPythonExample(baseUrl, model)}
              />

              <CodeBlock
                icon={Terminal}
                title='curl'
                description={t(
                  'A quick request you can run after creating an API key.'
                )}
                value={buildCurlExample(baseUrl, model)}
              />
            </div>

            <div className='grid content-start gap-4'>
              <Card className='rounded-lg'>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <ShieldCheck className='size-4' aria-hidden='true' />
                    {t('Authentication rules')}
                  </CardTitle>
                  <CardDescription>
                    {t(
                      'Use your platform API key as a Bearer token. Upstream provider keys stay hidden by the platform.'
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className='text-muted-foreground grid gap-2 text-sm'>
                    {checks.map((item) => (
                      <li key={item} className='flex gap-2'>
                        <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400' />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className='rounded-lg'>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <MessageSquareText className='size-4' aria-hidden='true' />
                    {t('Compatible endpoints')}
                  </CardTitle>
                  <CardDescription>
                    {t(
                      'Use the same paths most OpenAI-compatible tools expect.'
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent className='grid gap-3'>
                  {endpointRows.map((row) => (
                    <div key={row.endpoint} className='rounded-md border p-3'>
                      <div className='font-mono text-xs'>{row.endpoint}</div>
                      <div className='text-muted-foreground mt-1 text-xs'>
                        {row.usage}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className='rounded-lg'>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <Boxes className='size-4' aria-hidden='true' />
                    {t('Models available to you')}
                  </CardTitle>
                  <CardDescription>
                    {t(
                      'The platform filters models by your group, subscription, and administrator settings.'
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {models.length > 0 ? (
                    <div className='flex flex-wrap gap-2'>
                      {models.slice(0, 14).map((item) => (
                        <span
                          key={item}
                          className='bg-muted rounded-md border px-2 py-1 font-mono text-xs'
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className='text-muted-foreground text-sm'>
                      {t('No models available yet')}
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className='rounded-lg'>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <ReceiptText className='size-4' aria-hidden='true' />
                    {t('Billing and logs')}
                  </CardTitle>
                  <CardDescription>
                    {t(
                      'Each request records model, token usage, quota cost, response status, and error details.'
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isAuthenticated ? (
                    <Button variant='outline' render={<Link to='/usage-logs' />}>
                      <Activity data-icon='inline-start' />
                      {t('View Usage Logs')}
                    </Button>
                  ) : (
                    <Button
                      variant='outline'
                      render={
                        <Link
                          to='/sign-in'
                          search={{ redirect: '/usage-logs' }}
                        />
                      }
                    >
                      <Activity data-icon='inline-start' />
                      {t('View Usage Logs')}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </SectionPageLayout.Content>
    </SectionPageLayout>
  )
}
