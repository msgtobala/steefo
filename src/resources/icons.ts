import designServices from '../assets/icons/layout/design-services.svg'
import footerNotch from '../assets/icons/layout/footer-notch.svg'
import gridLine from '../assets/icons/layout/grid-line.svg'
import gridLineV from '../assets/icons/layout/grid-line-v.svg'
import handyman from '../assets/icons/layout/handyman.svg'
import left from '../assets/icons/layout/left.svg'
import plus from '../assets/icons/layout/plus.svg'
import right from '../assets/icons/layout/right.svg'
import ruleSettings from '../assets/icons/layout/rule-settings.svg'
import verifiedUser from '../assets/icons/layout/verified-user.svg'
import menuCompany from '../assets/icons/menu/company.svg'
import menuLeadership from '../assets/icons/menu/leadership.svg'
import menuFacilities from '../assets/icons/menu/facilities.svg'
import menuCertifications from '../assets/icons/menu/certifications.svg'
import menuGlobalClients from '../assets/icons/menu/global-clients.svg'
import menuCaseStudies from '../assets/icons/menu/case-studies.svg'
import facebook from '../assets/icons/social/facebook.svg'
import instagram from '../assets/icons/social/instagram.svg'
import whatsapp from '../assets/icons/social/whatsapp.svg'

/**
 * Central icon registry — files live under `src/assets/icons/{social,layout,menu}`.
 * Import icons only from here (never from `assets/` directly in components).
 */
export const icons = {
  facebook,
  instagram,
  whatsapp,
  footerNotch,
  plus,
  gridLine,
  gridLineV,
  left,
  right,
  handyman,
  designServices,
  ruleSettings,
  verifiedUser,
  menuCompany,
  menuLeadership,
  menuFacilities,
  menuCertifications,
  menuGlobalClients,
  menuCaseStudies,
} as const

export type IconKey = keyof typeof icons
