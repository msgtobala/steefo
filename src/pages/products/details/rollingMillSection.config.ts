import { productDetailsStrings } from '../../../resources/product_details_strings'
import { buildMailto } from '../../../utils'
import type { ProductDetail } from './productDetail.types'

const copy = productDetailsStrings['rolling-mill-section']
const { overview, process, features, specifications, applications } = copy

/** Product 02 — Figma 1:513 */
export const rollingMillSection: ProductDetail = {
  hero: { ...copy.hero, image: 'sectionHeroBanner' },
  overview: {
    ...overview,
    image: 'sectionOverview',
    flow: [
      { id: 'melting', ...overview.flow.melting },
      { id: 'casting', ...overview.flow.casting },
      { id: 'rolling', ...overview.flow.rolling, active: true },
      { id: 'dispatch', ...overview.flow.dispatch },
    ],
  },
  process: {
    ...process,
    steps: [
      { id: 'reheat', ...process.steps.reheat, barHeight: 56, barColor: '#ffd766' },
      { id: 'rough', ...process.steps.rough, barHeight: 44, barColor: '#ffb03b' },
      { id: 'intermediate', ...process.steps.intermediate, barHeight: 32, barColor: '#ff8a1f' },
      { id: 'finish', ...process.steps.finish, barHeight: 20, barColor: '#f2601a' },
      { id: 'cool', ...process.steps.cool, barHeight: 20, barColor: '#a0686a' },
      { id: 'straighten', ...process.steps.straighten, barHeight: 20, barColor: '#8d9196' },
      { id: 'cut', ...process.steps.cut, barHeight: 20, barColor: '#aeb2b6' },
    ],
    diagrams: [
      { id: 'beams', ...process.diagrams.beams, image: 'sectionDiagramBeam' },
      { id: 'channels', ...process.diagrams.channels, image: 'sectionDiagramChannel' },
      { id: 'angles', ...process.diagrams.angles, image: 'sectionDiagramAngle' },
    ],
  },
  features: {
    ...features,
    items: [
      { id: 'multi-strand', ...features.items.multiStrand, icon: 'featureMultiStrand' },
      { id: 'furnace-temperature', ...features.items.furnaceTemperature, icon: 'featureFurnaceTemperature' },
      { id: 'roll-change', ...features.items.rollChange, icon: 'featureRollChange' },
      { id: 'lubrication', ...features.items.lubrication, icon: 'featureLubrication' },
      { id: 'wear-liner', ...features.items.wearLiner, icon: 'featureWearLiner' },
      { id: 'roll-pass', ...features.items.rollPass, icon: 'featureRollPass' },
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
      image: 'sectionHeroBanner',
      strongOverlay: true,
    },
    accent: { ...specifications.accent, icon: 'specThermostat' },
    list: {
      title: specifications.list.title,
      items: [
        { id: 'beam', ...specifications.list.items.beam },
        { id: 'channel', ...specifications.list.items.channel },
        { id: 'angle', ...specifications.list.items.angle },
      ],
    },
    highlight: { ...specifications.highlight, size: 54, icon: 'specTune' },
    custom: {
      ...specifications.custom,
      items: [
        { id: 'capacity', ...specifications.custom.items.capacity },
        { id: 'size-range', ...specifications.custom.items.sizeRange },
        { id: 'stands', ...specifications.custom.items.stands },
        { id: 'furnace', ...specifications.custom.items.furnace },
        { id: 'drive', ...specifications.custom.items.drive },
        { id: 'cooling-bed', ...specifications.custom.items.coolingBed },
      ],
    },
  },
  applications: {
    ...applications,
    items: [
      { id: 'industrial', ...applications.items.industrial, image: 'sectionApplicationIndustrialBuildings' },
      { id: 'bridges', ...applications.items.bridges, image: 'sectionApplicationBridges' },
      { id: 'towers', ...applications.items.towers, image: 'sectionApplicationTransmissionTowers' },
      { id: 'vehicles', ...applications.items.vehicles, image: 'sectionApplicationVehiclesMachinery' },
    ],
    suits: [
      { id: 'new-mills', ...applications.suits.newMills },
      { id: 'upgrades', ...applications.suits.upgrades },
      { id: 'multi-product', ...applications.suits.multiProduct },
    ],
  },
  quote: copy.quote,
}
