/**
 * Copy for the product detail pages, keyed by catalog id.
 * Order, images, icons and links live in `pages/products/details/*.config`.
 */
export const productDetailsStrings = {
  common: {
    requestQuote: 'Request a Quote →',
    sectionLinksAriaLabel: 'On this page',
    sectionLinks: {
      overview: 'Overview',
      process: 'How it works',
      features: 'Key features',
      specifications: 'Specifications',
      applications: 'Applications',
      quote: 'Get a quote',
    },
  },

  /** Figma 2024:189 */
  'rolling-mill-tmt-bar': {
    hero: {
      subtitle:
        'A continuous mill that turns hot steel billets into high‑strength TMT rebar, quenched in line and ready to bundle.',
      specificationsCta: 'See specifications',
    },
    overview: {
      eyebrow: 'Overview',
      titleBefore: 'One line, from billet',
      titleHighlight: 'to finished rebar.',
      body: [
        'The mill takes a reheated billet and passes it through a series of roll stands. Each stand makes the bar thinner and longer until it reaches its final size and rib pattern.',
        'Straight after the last stand, water quenching gives the bar a hard outer ring and leaves a ductile core. That treatment is what makes it TMT: strong, bendable and made from economical low-carbon steel.',
        'Steefo designs, manufactures and commissions the complete line around your site layout.',
      ],
      imageAlt: 'Row of TMT bar mill stands rolling a hot bar',
      flowTitle: 'Where it fits in your steel plant',
      flow: {
        melting: {
          title: 'Melting',
          body: 'Induction furnace melts scrap and sponge iron',
        },
        casting: {
          title: 'Casting',
          body: 'Continuous caster forms solid billets',
        },
        rolling: {
          title: 'Rolling and quenching',
          body: 'This product: the TMT bar mill',
        },
        dispatch: {
          title: 'Dispatch',
          body: 'Bars are bundled, tagged and shipped',
        },
      },
    },
    process: {
      eyebrow: 'Working principle',
      title: 'How a billet becomes TMT bar.',
      body: 'Follow the steel from step 1 to 7. It gets thinner at every rolling stage, then cools from glowing hot to finished grey.',
      steps: {
        reheat: {
          title: '1. Reheat',
          body: 'Billets are heated evenly until soft enough to roll.',
        },
        rough: {
          title: '2. Rough',
          body: 'The first stands make the heaviest cuts in thickness.',
        },
        intermediate: {
          title: '3. Intermediate',
          body: 'More stands bring the bar close to its final size.',
        },
        finish: {
          title: '4. Finish',
          body: 'The last stand sets the diameter and rolls in the ribs.',
        },
        quench: {
          title: '5. Quench',
          body: 'Water jets cool the surface in moments. The core stays hot.',
        },
        cool: {
          title: '6. Cool',
          body: 'Bars settle to air temperature on the cooling bed.',
        },
        cut: {
          title: '7. Cut and bundle',
          body: 'Shears cut to length, then bars are packed.',
        },
      },
      diagramsTitle: 'What quenching does inside the bar',
      diagrams: {
        quenching: {
          title: 'Quenching',
          body: 'Water hardens the outer ring into martensite.',
        },
        selfTempering: {
          title: 'Self-tempering',
          body: 'Heat from the core flows out and toughens the ring.',
        },
        finalCooling: {
          title: 'Final cooling',
          body: 'The core becomes ductile ferrite-pearlite, so the bar can bend.',
        },
      },
    },
    features: {
      eyebrow: 'Key features',
      titleBefore: 'Engineered to keep',
      titleHighlight: 'the line running.',
      body: 'Every part of the stand is designed around two things: fast roll changes and simple maintenance.',
      items: {
        rollChange: {
          title: 'Quick roll changes',
          body: 'Compact stands give fast access to the rolls, so changing bar size takes less downtime.',
        },
        housing: {
          title: 'Stress-relieved housings',
          body: 'Fabricated steel housings are heat-relieved so they hold their alignment under rolling load.',
        },
        lubrication: {
          title: 'Single lubrication point',
          body: 'All mill bearings are greased from one place, which makes daily service quicker and safer.',
        },
        wearLiner: {
          title: 'Replaceable wear liners',
          body: 'Liners take the wear instead of the housing. Swap the liner and keep the stand.',
        },
        rollPass: {
          title: 'Roll pass design included',
          body: 'You receive roll groove designs, full drawings and rolling schedule charts with the mill.',
        },
        control: {
          title: 'Guided or automatic control',
          body: 'Electrical, hydraulic and lubrication systems run together from one control setup.',
        },
      },
    },
    specifications: {
      eyebrow: 'Technical specifications',
      titleBefore: 'Sized to your',
      titleHighlight: 'production target.',
      body: 'Final values depend on your billet, bar range and site. Our engineers confirm them in the technical proposal.',
      downloadCta: 'Download datasheet (PDF)',
      downloadMailSubject: 'Datasheet request: Rolling Mill for TMT Bar',
      downloadMailBody:
        'Please send me the datasheet for the Rolling Mill for TMT Bar.',
      capacity: { label: 'Rolling capacity', value: '500 TPD' },
      accent: { label: 'Finishing speed', value: '105 m/s' },
      list: {
        title: 'Bar standards',
        items: {
          is: { title: 'IS', body: 'Indian' },
          bs: { title: 'BS', body: 'British' },
          eu: { title: 'EU', body: 'European' },
        },
      },
      highlight: { label: 'Finished bar size', value: '8–32 mm' },
      custom: {
        title: 'Set to suit your plant',
        body: 'We size these with you during the proposal.',
        items: {
          grades: {
            title: 'Steel grades',
            body: 'Matched to the standards you sell to',
          },
          billet: {
            title: 'Input billet size',
            body: 'Based on your billet supply',
          },
          stands: {
            title: 'Number of stands',
            body: 'Set by your bar range and output',
          },
          furnace: {
            title: 'Reheating furnace',
            body: 'Sized to your hourly tonnage',
          },
          drive: {
            title: 'Main drive power',
            body: 'Matched to rolling speed and load',
          },
          coolingBed: {
            title: 'Cooling bed',
            body: 'Sized for your bar length and output',
          },
        },
      },
    },
    applications: {
      eyebrow: 'Applications',
      titleBefore: 'Where the ',
      titleHighlight: 'rebar goes.',
      items: {
        buildings: {
          title: 'Buildings',
          body: 'Columns, beams and slabs in homes, towers and commercial blocks.',
        },
        bridges: {
          title: 'Bridges and highways',
          body: 'Decks, piers and flyovers that carry constant moving load.',
        },
        earthquake: {
          title: 'Earthquake zones',
          body: 'High elongation suits structures in seismic zones 3, 4 and 5.',
        },
        dams: {
          title: 'Dams and heavy works',
          body: 'Large concrete structures, ports, foundations and industrial plants.',
        },
      },
      suitsTitle: 'Plants it suits',
      suits: {
        newPlants: {
          title: 'New TMT plants',
          body: 'Complete line, planned from an empty site.',
        },
        upgrades: {
          title: 'Existing mill upgrades',
          body: 'More capacity or automation on a running line.',
        },
        integrated: {
          title: 'Integrated steel plants',
          body: 'Paired with our furnaces and casting machines.',
        },
      },
    },
    quote: {
      title: 'Planning a TMT bar mill?',
      body: 'Tell us your target capacity and bar sizes. We’ll prepare a technical proposal and price for your plant.',
    },
  },

  /** Figma 2024:626 — applications and quote copy still to be read */
  'rolling-mill-section': {
    hero: {
      subtitle:
        'A complete mill that rolls hot steel into beams, channels and angles, then straightens and cuts them to length.',
      specificationsCta: 'See specifications',
    },
    overview: {
      eyebrow: 'Overview',
      titleBefore: 'Hot steel in.',
      titleHighlight: 'Straight sections out.',
      body: [
        'The mill takes billets, blooms, slabs or beam blanks from the reheating furnace. Shaped rolls press the steel closer to its final profile at every pass.',
        'After rolling, the sections are cooled, straightened, cut to length and stacked or bundled for shipment.',
        'Steefo designs the complete mill and plant layout for your site, with all auxiliary equipment specified.',
      ],
      imageAlt: 'Finished steel box section, beam, angle and bars',
      flowTitle: 'Where it fits in your steel plant',
      flow: {
        melting: {
          title: 'Melting',
          body: 'Induction furnace melts scrap and sponge iron',
        },
        casting: {
          title: 'Casting',
          body: 'Continuous caster forms solid billets',
        },
        rolling: {
          title: 'Rolling and straightening',
          body: 'This product: the section mill',
        },
        dispatch: {
          title: 'Dispatch',
          body: 'Finished steel is packed and shipped',
        },
      },
    },
    process: {
      eyebrow: 'Working principle',
      title: 'How a billet becomes a section.',
      body: 'Follow the steel from step 1 to 7. It is shaped at every rolling stage, then cooled, straightened and cut.',
      steps: {
        reheat: {
          title: '1. Reheat',
          body: 'The furnace heats the steel evenly until it can be shaped.',
        },
        rough: {
          title: '2. Rough',
          body: 'The first stands press in the basic shape.',
        },
        intermediate: {
          title: '3. Intermediate',
          body: 'More stands thin the web and flanges.',
        },
        finish: {
          title: '4. Finish',
          body: 'The last stand sets the exact size and edges.',
        },
        cool: {
          title: '5. Cool',
          body: 'Sections cool evenly on the cooling bed.',
        },
        straighten: {
          title: '6. Straighten',
          body: 'A straightening machine removes any bend.',
        },
        cut: {
          title: '7. Cut and stack',
          body: 'Cut to length, then stacked or bundled.',
        },
      },
      diagramsTitle: 'One mill, many profiles',
      diagrams: {
        beams: {
          title: 'Beams',
          body: 'I-shaped. For columns, floors and long spans.',
        },
        channels: {
          title: 'Channels',
          body: 'C-shaped. For frames, purlins and vehicle bodies.',
        },
        angles: {
          title: 'Angles',
          body: 'L-shaped. For towers, trusses and brackets.',
        },
      },
    },
    features: {
      eyebrow: 'Key features',
      titleBefore: 'Lower running cost,',
      titleHighlight: 'less downtime.',
      body: 'The mill saves energy while it runs and is quick to service when it stops.',
      items: {
        multiStrand: {
          title: 'Multi-strand rolling',
          body: 'Sections roll in several strands at once, which saves about 15% power on section sizes.',
        },
        furnaceTemperature: {
          title: 'Lower furnace temperature',
          body: 'Fast rolling keeps the steel hot, so discharge temperature can drop by about 40°C and save gas.',
        },
        rollChange: {
          title: 'Quick roll changes',
          body: 'Compact stands make it fast to place and change rolls between profiles.',
        },
        lubrication: {
          title: 'Single lubrication point',
          body: 'All mill bearings are greased from one place, which makes daily service quicker.',
        },
        wearLiner: {
          title: 'Replaceable wear liners',
          body: 'Liners protect the stress-relieved steel housing and are simple to swap.',
        },
        rollPass: {
          title: 'Roll pass design included',
          body: 'You receive roll groove designs, full drawings and rolling schedule charts.',
        },
      },
    },
    specifications: {
      eyebrow: 'Technical specifications',
      titleBefore: 'Built around',
      titleHighlight: 'your profiles.',
      body: 'Final values depend on your section range, input steel and site. Our engineers confirm them in the technical proposal.',
      downloadCta: 'Download datasheet (PDF)',
      downloadMailSubject: 'Datasheet request: Rolling Mill for Section',
      downloadMailBody:
        'Please send me the datasheet for the Rolling Mill for Section.',
      capacity: { label: 'Power saving on section sizes', value: '~15%' },
      accent: { label: 'Furnace runs cooler by', value: '~40°C' },
      list: {
        title: 'Profiles',
        items: {
          beam: { title: 'Beam', body: 'I-shaped' },
          channel: { title: 'Channel', body: 'C-shaped' },
          angle: { title: 'Angle', body: 'L-shaped' },
        },
      },
      highlight: { label: 'Mill control', value: 'Guided or auto' },
      custom: {
        title: 'Set to suit your plant',
        body: 'We size these with you during the proposal.',
        items: {
          capacity: { title: 'Capacity', body: 'Based on your target output' },
          sizeRange: {
            title: 'Section size range',
            body: 'Set by the profiles you sell',
          },
          stands: {
            title: 'Number of stands',
            body: 'Set by your profiles and output',
          },
          furnace: {
            title: 'Reheating furnace',
            body: 'Sized to your hourly tonnage',
          },
          drive: {
            title: 'Main drive power',
            body: 'Matched to rolling speed and load',
          },
          coolingBed: {
            title: 'Cooling bed',
            body: 'Sized for your section length',
          },
        },
      },
    },
  },
} as const

export type ProductDetailsStrings = typeof productDetailsStrings
