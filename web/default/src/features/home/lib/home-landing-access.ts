import { ROLE } from '@/lib/roles'

type HomeLandingAccess =
  | {
      canViewLanding: true
      landingVariant: 'public' | 'management'
      redirectTarget?: never
    }
  | {
      canViewLanding: false
      redirectTarget: 'dashboardOverview'
      landingVariant?: never
    }

export function getHomeLandingAccess(role?: number): HomeLandingAccess {
  if (role == null || role <= ROLE.GUEST) {
    return {
      canViewLanding: true,
      landingVariant: 'public',
    }
  }

  if (role >= ROLE.ADMIN) {
    return {
      canViewLanding: true,
      landingVariant: 'management',
    }
  }

  return {
    canViewLanding: false,
    redirectTarget: 'dashboardOverview',
  }
}
