import { productDetailsStrings } from '../../../resources/product_details_strings'
import { buildMailto } from '../../../utils'
import type { ProductDetail } from './productDetail.types'

const copy = productDetailsStrings['turnkey-solutions-for-steel-plants']
const { overview, process, features, specifications, applications } = copy

/** Product 05 — Figma 1:1830 */
export const turnkeySolutions: ProductDetail = {
  hero: { ...copy.hero, image: 'turnkeyHeroBanner' },
  overview: {
    ...overview,
    image: 'turnkeyOverview',
    flow: [
      { id: 'melting', ...overview.flow.melting, active: true },
      { id: 'casting', ...overview.flow.casting, active: true },
      { id: 'rolling', ...overview.flow.rolling, active: true },
      { id: 'handling', ...overview.flow.handling, active: true },
    ],
  },
  process: {
    ...process,
    steps: [
      { id: 'concept', ...process.steps.concept, barHeight: 8, barColor: '#5e1721' },
      { id: 'layout', ...process.steps.layout, barHeight: 16, barColor: '#801521' },
      { id: 'engineer', ...process.steps.engineer, barHeight: 24, barColor: '#a3222f' },
      { id: 'manufacture', ...process.steps.manufacture, barHeight: 32, barColor: '#c8322b' },
      { id: 'install', ...process.steps.install, barHeight: 40, barColor: '#f2601a' },
      { id: 'commission', ...process.steps.commission, barHeight: 48, barColor: '#ff8a1f' },
      { id: 'support', ...process.steps.support, barHeight: 56, barColor: '#ffd766' },
    ],
    diagrams: [
      { id: 'melt', ...process.diagrams.melt, image: 'turnkeyDiagramMelt' },
      { id: 'cast', ...process.diagrams.cast, image: 'turnkeyDiagramCast' },
      { id: 'roll', ...process.diagrams.roll, image: 'turnkeyDiagramRoll' },
    ],
  },
  features: {
    ...features,
    items: [
      { id: 'contact', ...features.items.contact, icon: 'featureContact' },
      { id: 'in-house', ...features.items.inHouse, icon: 'featureFactory' },
      { id: 'layout', ...features.items.layout, icon: 'featureLayout' },
      { id: 'matched', ...features.items.matched, icon: 'featureSizeRange' },
      { id: 'commissioning', ...features.items.commissioning, icon: 'featureControl' },
      { id: 'support', ...features.items.support, icon: 'featureHandover' },
    ],
  },
  specifications: {
    ...specifications,
    // No brochure file exists yet: ask the sales inbox for it
    download: {
      label: specifications.downloadCta,
      to: buildMailto({
        subject: specifications.downloadMailSubject,
        body: specifications.downloadMailBody,
      }),
    },
    // Figma uses the banner photo here too
    capacity: {
      ...specifications.capacity,
      size: 128,
      image: 'turnkeyHeroBanner',
      strongOverlay: true,
    },
    accent: { ...specifications.accent, size: 54, icon: 'specFire' },
    list: {
      title: specifications.list.title,
      items: [
        { id: 'tmt', ...specifications.list.items.tmt },
        { id: 'section', ...specifications.list.items.section },
        { id: 'wire', ...specifications.list.items.wire },
      ],
    },
    highlight: { ...specifications.highlight, size: 54, icon: 'specAccountTree' },
    custom: {
      ...specifications.custom,
      items: [
        { id: 'capacity', ...specifications.custom.items.capacity },
        { id: 'timeline', ...specifications.custom.items.timeline },
        { id: 'civil', ...specifications.custom.items.civil },
        { id: 'equipment', ...specifications.custom.items.equipment },
        { id: 'training', ...specifications.custom.items.training },
        { id: 'warranty', ...specifications.custom.items.warranty },
      ],
    },
  },
  applications: {
    ...applications,
    items: [
      { id: 'new-plants', ...applications.items.newPlants, image: 'turnkeyApplicationNewSteelPlants' },
      { id: 'tmt-producers', ...applications.items.tmtProducers, image: 'turnkeyApplicationTmtBarProducers' },
      { id: 'expansion', ...applications.items.expansion, image: 'turnkeyApplicationPlantExpansion' },
      { id: 'modernisation', ...applications.items.modernisation, image: 'turnkeyApplicationPlantModernisation' },
    ],
    suits: [
      { id: 'capacity', ...applications.suits.capacity },
      { id: 'range', ...applications.suits.range },
      { id: 'site', ...applications.suits.site },
    ],
  },
  quote: copy.quote,
}
