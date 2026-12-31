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
import featureRollChange from '../assets/icons/products/feature-roll-change.svg'
import featureHousing from '../assets/icons/products/feature-housing.svg'
import featureLubrication from '../assets/icons/products/feature-lubrication.svg'
import featureWearLiner from '../assets/icons/products/feature-wear-liner.svg'
import featureRollPass from '../assets/icons/products/feature-roll-pass.svg'
import featureControl from '../assets/icons/products/feature-control.svg'
import specAdd from '../assets/icons/products/spec-add.svg'
import specStraighten from '../assets/icons/products/spec-straighten.svg'
import featureMultiStrand from '../assets/icons/products/feature-multi-strand.svg'
import featureFurnaceTemperature from '../assets/icons/products/feature-furnace-temperature.svg'
import specThermostat from '../assets/icons/products/spec-thermostat.svg'
import specTune from '../assets/icons/products/spec-tune.svg'
import facebook from '../assets/icons/social/facebook.svg'
import instagram from '../assets/icons/social/instagram.svg'
import whatsapp from '../assets/icons/social/whatsapp.svg'

/**
 * Central icon registry — files live under `src/assets/icons/{social,layout,menu,products}`.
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
  featureRollChange,
  featureHousing,
  featureLubrication,
  featureWearLiner,
  featureRollPass,
  featureControl,
  specAdd,
  specStraighten,
  featureMultiStrand,
  featureFurnaceTemperature,
  specThermostat,
  specTune,
} as const

export type IconKey = keyof typeof icons
