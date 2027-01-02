import { productDetailsStrings } from '../../../resources/product_details_strings'
import { buildMailto } from '../../../utils'
import type { ProductDetail } from './productDetail.types'

const copy = productDetailsStrings['wire-rod-lines']
const { overview, process, features, specifications, applications } = copy

/** Product 04 — Figma 1:1393 */
export const wireRodLines: ProductDetail = {
  hero: { ...copy.hero, image: 'wireRodHeroBanner' },
  overview: {
    ...overview,
    image: 'wireRodOverview',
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
      { id: 'rough', ...process.steps.rough, barHeight: 38, barColor: '#ffb03b' },
      { id: 'intermediate', ...process.steps.intermediate, barHeight: 22, barColor: '#ff8a1f' },
      { id: 'block-mill', ...process.steps.blockMill, barHeight: 7, barColor: '#f2601a' },
      { id: 'water-cool', ...process.steps.waterCool, barHeight: 7, barColor: '#c8322b' },
      { id: 'lay', ...process.steps.lay, barHeight: 7, barColor: '#a0686a' },
      { id: 'coil', ...process.steps.coil, barHeight: 7, barColor: '#aeb2b6' },
    ],
    diagrams: [
      { id: 'water-cooling', ...process.diagrams.waterCooling, image: 'wireRodDiagramWaterCooling' },
      { id: 'laying-loops', ...process.diagrams.layingLoops, image: 'wireRodDiagramLayingLoops' },
      { id: 'finished-coil', ...process.diagrams.finishedCoil, image: 'wireRodDiagramFinishedCoil' },
    ],
  },
  features: {
    ...features,
    items: [
      { id: 'block-mill', ...features.items.blockMill, icon: 'featureRollChange' },
      { id: 'size-range', ...features.items.sizeRange, icon: 'featureSizeRange' },
      { id: 'cooling', ...features.items.cooling, icon: 'featureCooling' },
      { id: 'coil', ...features.items.coil, icon: 'featureCoil' },
      { id: 'layout', ...features.items.layout, icon: 'featureLayout' },
      { id: 'control', ...features.items.control, icon: 'featureControl' },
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
      size: 112,
      image: 'wireRodHeroBanner',
      strongOverlay: true,
    },
    accent: { ...specifications.accent, size: 50, icon: 'specPrecisionManufacturing' },
    list: {
      title: specifications.list.title,
      items: [
        { id: 'wire', ...specifications.list.items.wire },
        { id: 'bolts', ...specifications.list.items.bolts },
        { id: 'mesh', ...specifications.list.items.mesh },
      ],
    },
    highlight: { ...specifications.highlight, size: 72, icon: 'specAdjust' },
    custom: {
      ...specifications.custom,
      items: [
        { id: 'capacity', ...specifications.custom.items.capacity },
        { id: 'speed', ...specifications.custom.items.speed },
        { id: 'billet', ...specifications.custom.items.billet },
        { id: 'grades', ...specifications.custom.items.grades },
        { id: 'coil-weight', ...specifications.custom.items.coilWeight },
        { id: 'conveyor', ...specifications.custom.items.conveyor },
      ],
    },
  },
  applications: {
    ...applications,
    items: [
      { id: 'drawn-wire', ...applications.items.drawnWire, image: 'wireRodApplicationDrawnWire' },
      { id: 'fasteners', ...applications.items.fasteners, image: 'wireRodApplicationFasteners' },
      { id: 'mesh', ...applications.items.mesh, image: 'wireRodApplicationWeldedMesh' },
      { id: 'springs', ...applications.items.springs, image: 'wireRodApplicationSpringsRopes' },
    ],
    suits: [
      { id: 'new-mills', ...applications.suits.newMills },
      { id: 'extensions', ...applications.suits.extensions },
      { id: 'integrated', ...applications.suits.integrated },
    ],
  },
  quote: copy.quote,
  related: [
    'rolling-mill-tmt-bar',
    'rolling-mill-section',
    'turnkey-solutions-for-steel-plants',
    'induction-furnaces',
  ],
}
