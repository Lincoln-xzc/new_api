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
import { type SVGProps, useId } from 'react'
import { cn } from '@/lib/utils'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  const baseId = useId().replace(/:/g, '')
  const ringId = `${baseId}-ring`
  const starId = `${baseId}-star`

  return (
    <svg
      id='astra-relay-logo'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='none'
      className={cn('size-6', className)}
      {...props}
    >
      <title>Astra Relay</title>
      <defs>
        <linearGradient
          id={ringId}
          x1='3.73'
          y1='2.4'
          x2='20.27'
          y2='21.6'
          gradientUnits='userSpaceOnUse'
        >
          <stop offset='0' stopColor='#22D3EE' />
          <stop offset='0.52' stopColor='#4F46E5' />
          <stop offset='1' stopColor='#F43F5E' />
        </linearGradient>
        <linearGradient
          id={starId}
          x1='17.6'
          y1='4.67'
          x2='6'
          y2='19.33'
          gradientUnits='userSpaceOnUse'
        >
          <stop offset='0' stopColor='#F8FAFC' />
          <stop offset='1' stopColor='#67E8F9' />
        </linearGradient>
      </defs>
      <rect width='24' height='24' rx='5.6' fill='#0F172A' />
      <path
        d='M6.53 5.07h10.94l4 6.93-4 6.93H6.53l-4-6.93 4-6.93Z'
        stroke={`url(#${ringId})`}
        strokeWidth='1.87'
        strokeLinejoin='round'
      />
      <path
        d='M6.27 14.4c3.33 2.93 8.4 2.67 11.47-.53 1.87-2 2.67-4.67 2-7.2'
        stroke={`url(#${ringId})`}
        strokeWidth='1.6'
        strokeLinecap='round'
      />
      <path
        d='M12 7.2l1.2 3.6 3.6 1.2-3.6 1.2-1.2 3.6-1.2-3.6L7.2 12l3.6-1.2L12 7.2Z'
        fill={`url(#${starId})`}
      />
    </svg>
  )
}
