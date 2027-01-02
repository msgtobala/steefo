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
import featureDirectHeating from '../assets/icons/products/feature-direct-heating.svg'
import featureStirring from '../assets/icons/products/feature-stirring.svg'
import featureCharging from '../assets/icons/products/feature-charging.svg'
import featureSizeRange from '../assets/icons/products/feature-size-range.svg'
import featureHandover from '../assets/icons/products/feature-handover.svg'
import featureCooling from '../assets/icons/products/feature-cooling.svg'
import featureCoil from '../assets/icons/products/feature-coil.svg'
import featureLayout from '../assets/icons/products/feature-layout.svg'
import featureContact from '../assets/icons/products/feature-contact.svg'
import featureFactory from '../assets/icons/products/feature-factory.svg'
import specBolt from '../assets/icons/products/spec-bolt.svg'
import specConstruction from '../assets/icons/products/spec-construction.svg'
import specPrecisionManufacturing from '../assets/icons/products/spec-precision-manufacturing.svg'
import specAdjust from '../assets/icons/products/spec-adjust.svg'
import specFire from '../assets/icons/products/spec-fire.svg'
import specAccountTree from '../assets/icons/products/spec-account-tree.svg'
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
  featureDirectHeating,
  featureStirring,
  featureCharging,
  featureSizeRange,
  featureHandover,
  featureCooling,
  featureCoil,
  featureLayout,
  featureContact,
  featureFactory,
  specBolt,
  specConstruction,
  specPrecisionManufacturing,
  specAdjust,
  specFire,
  specAccountTree,
} as const

export type IconKey = keyof typeof icons
