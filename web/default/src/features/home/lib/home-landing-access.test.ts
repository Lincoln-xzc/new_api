import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { ROLE } from '@/lib/roles'
import { getHomeLandingAccess } from './home-landing-access'

describe('getHomeLandingAccess', () => {
  it('shows guests the public landing page', () => {
    assert.deepEqual(getHomeLandingAccess(), {
      canViewLanding: true,
      landingVariant: 'public',
    })
  })

  it('routes regular users to their dashboard', () => {
    assert.deepEqual(getHomeLandingAccess(ROLE.USER), {
      canViewLanding: false,
      redirectTarget: 'dashboardOverview',
    })
  })

  it('keeps admins and super admins on the management landing page', () => {
    assert.deepEqual(getHomeLandingAccess(ROLE.ADMIN), {
      canViewLanding: true,
      landingVariant: 'management',
    })
    assert.deepEqual(getHomeLandingAccess(ROLE.SUPER_ADMIN), {
      canViewLanding: true,
      landingVariant: 'management',
    })
  })
})
