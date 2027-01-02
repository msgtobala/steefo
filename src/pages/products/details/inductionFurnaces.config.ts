import { productDetailsStrings } from '../../../resources/product_details_strings'
import { buildMailto } from '../../../utils'
import type { ProductDetail } from './productDetail.types'

const copy = productDetailsStrings['induction-furnaces']
const { overview, process, features, specifications, applications } = copy

/** Product 03 — Figma 1:939 */
export const inductionFurnaces: ProductDetail = {
  hero: { ...copy.hero, image: 'furnaceHeroBanner' },
  overview: {
    ...overview,
    image: 'furnaceOverview',
    flow: [
      { id: 'melting', ...overview.flow.melting, active: true },
      { id: 'casting', ...overview.flow.casting },
      { id: 'rolling', ...overview.flow.rolling },
      { id: 'dispatch', ...overview.flow.dispatch },
    ],
  },
  process: {
    ...process,
    steps: [
      { id: 'charge', ...process.steps.charge, barHeight: 14, barColor: '#aeb2b6' },
      { id: 'power-on', ...process.steps.powerOn, barHeight: 20, barColor: '#a0686a' },
      { id: 'heat', ...process.steps.heat, barHeight: 28, barColor: '#c8322b' },
      { id: 'melt', ...process.steps.melt, barHeight: 36, barColor: '#f2601a' },
      { id: 'stir', ...process.steps.stir, barHeight: 44, barColor: '#ff8a1f' },
      { id: 'check', ...process.steps.check, barHeight: 50, barColor: '#ffb03b' },
      { id: 'tap', ...process.steps.tap, barHeight: 56, barColor: '#ffd766' },
    ],
    diagrams: [
      { id: 'magnetic-field', ...process.diagrams.magneticField, image: 'furnaceDiagramMagneticField' },
      { id: 'heat-in-metal', ...process.diagrams.heatInMetal, image: 'furnaceDiagramHeatInMetal' },
      { id: 'self-stirring', ...process.diagrams.selfStirring, image: 'furnaceDiagramSelfStirring' },
    ],
  },
  features: {
    ...features,
    items: [
      { id: 'direct-heating', ...features.items.directHeating, icon: 'featureDirectHeating' },
      { id: 'temperature-control', ...features.items.temperatureControl, icon: 'featureFurnaceTemperature' },
      { id: 'stirring', ...features.items.stirring, icon: 'featureStirring' },
      { id: 'charging', ...features.items.charging, icon: 'featureCharging' },
      { id: 'size-range', ...features.items.sizeRange, icon: 'featureSizeRange' },
      { id: 'installation', ...features.items.installation, icon: 'featureHandover' },
    ],
  },
  specifications: {
    ...specifications,
    // No datasheet file exists yet: ask the sales inbox for it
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
      size: 124,
      image: 'furnaceHeroBanner',
      strongOverlay: true,
    },
    accent: { ...specifications.accent, size: 56, icon: 'specBolt' },
    list: {
      title: specifications.list.title,
      items: [
        { id: 'scrap', ...specifications.list.items.scrap },
        { id: 'dri', ...specifications.list.items.dri },
        { id: 'mix', ...specifications.list.items.mix },
      ],
    },
    highlight: { ...specifications.highlight, size: 54, icon: 'specConstruction' },
    custom: {
      ...specifications.custom,
      items: [
        { id: 'power', ...specifications.custom.items.power },
        { id: 'frequency', ...specifications.custom.items.frequency },
        { id: 'melt-rate', ...specifications.custom.items.meltRate },
        { id: 'lining', ...specifications.custom.items.lining },
        { id: 'cooling', ...specifications.custom.items.cooling },
        { id: 'tilting', ...specifications.custom.items.tilting },
      ],
    },
  },
  applications: {
    ...applications,
    items: [
      { id: 'billets', ...applications.items.billets, image: 'furnaceApplicationBillets' },
      { id: 'construction', ...applications.items.construction, image: 'furnaceApplicationConstructionSteel' },
      { id: 'castings', ...applications.items.castings, image: 'furnaceApplicationSteelCastings' },
      { id: 'alloys', ...applications.items.alloys, image: 'furnaceApplicationAlloySteels' },
    ],
    suits: [
      { id: 'new-shops', ...applications.suits.newShops },
      { id: 'expansion', ...applications.suits.expansion },
      { id: 'integrated', ...applications.suits.integrated },
    ],
  },
  quote: copy.quote,
}
