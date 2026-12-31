import { productDetailsStrings } from '../../../resources/product_details_strings'
import { buildMailto } from '../../../utils'
import type { ProductDetail } from './productDetail.types'

const copy = productDetailsStrings['rolling-mill-tmt-bar']
const { overview, process, features, specifications, applications } = copy

/** Product 01 — Figma 2024:189 */
export const rollingMillTmtBar: ProductDetail = {
  hero: {
    ...copy.hero,
    image: 'tmtHeroBanner',
    showSectionLinks: true,
  },
  overview: {
    ...overview,
    image: 'tmtOverview',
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
      { id: 'rough', ...process.steps.rough, barHeight: 40, barColor: '#ffb03b' },
      { id: 'intermediate', ...process.steps.intermediate, barHeight: 26, barColor: '#ff8a1f' },
      { id: 'finish', ...process.steps.finish, barHeight: 14, barColor: '#f2601a' },
      { id: 'quench', ...process.steps.quench, barHeight: 14, barColor: '#c8322b' },
      { id: 'cool', ...process.steps.cool, barHeight: 14, barColor: '#a0686a' },
      { id: 'cut', ...process.steps.cut, barHeight: 14, barColor: '#aeb2b6' },
    ],
    diagrams: [
      { id: 'quenching', ...process.diagrams.quenching, image: 'tmtDiagramQuenching' },
      { id: 'self-tempering', ...process.diagrams.selfTempering, image: 'tmtDiagramSelfTempering' },
      { id: 'final-cooling', ...process.diagrams.finalCooling, image: 'tmtDiagramFinalCooling' },
    ],
  },
  features: {
    ...features,
    items: [
      { id: 'roll-change', ...features.items.rollChange, icon: 'featureRollChange' },
      { id: 'housing', ...features.items.housing, icon: 'featureHousing' },
      { id: 'lubrication', ...features.items.lubrication, icon: 'featureLubrication' },
      { id: 'wear-liner', ...features.items.wearLiner, icon: 'featureWearLiner' },
      { id: 'roll-pass', ...features.items.rollPass, icon: 'featureRollPass' },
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
    capacity: { ...specifications.capacity, image: 'tmtCapacity' },
    accent: { ...specifications.accent, image: 'tmtSpeedLines' },
    list: {
      title: specifications.list.title,
      items: [
        { id: 'is', ...specifications.list.items.is },
        { id: 'bs', ...specifications.list.items.bs },
        { id: 'eu', ...specifications.list.items.eu },
      ],
    },
    highlight: { ...specifications.highlight, icon: 'specStraighten' },
    custom: {
      ...specifications.custom,
      items: [
        { id: 'grades', ...specifications.custom.items.grades },
        { id: 'billet', ...specifications.custom.items.billet },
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
      { id: 'buildings', ...applications.items.buildings, image: 'tmtApplicationBuildings' },
      { id: 'bridges', ...applications.items.bridges, image: 'tmtApplicationBridges' },
      { id: 'earthquake', ...applications.items.earthquake, image: 'tmtApplicationEarthquake' },
      { id: 'dams', ...applications.items.dams, image: 'tmtApplicationDams' },
    ],
    suits: [
      { id: 'new-plants', ...applications.suits.newPlants },
      { id: 'upgrades', ...applications.suits.upgrades },
      { id: 'integrated', ...applications.suits.integrated },
    ],
  },
  quote: copy.quote,
}
