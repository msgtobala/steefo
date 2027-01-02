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

  /** Figma 1:513 */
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
    applications: {
      eyebrow: 'Applications',
      titleBefore: 'Where the ',
      titleHighlight: 'sections go.',
      items: {
        industrial: {
          title: 'Industrial buildings',
          body: 'Frames and roofs for factories, warehouses and sheds.',
        },
        bridges: {
          title: 'Bridges',
          body: 'Girders, bracing and support steel for road and rail.',
        },
        towers: {
          title: 'Transmission towers',
          body: 'Angles for power and telecom towers.',
        },
        vehicles: {
          title: 'Vehicles and machinery',
          body: 'Channels for truck bodies, trailers and machine frames.',
        },
      },
      suitsTitle: 'Plants it suits',
      suits: {
        newMills: {
          title: 'New section mills',
          body: 'Complete line, planned from an empty site.',
        },
        upgrades: {
          title: 'Existing mill upgrades',
          body: 'New stands or automation on a running line.',
        },
        multiProduct: {
          title: 'Multi-product plants',
          body: 'Several profiles from one mill.',
        },
      },
    },
    quote: {
      title: 'Planning a section mill?',
      body:
        'Tell us your profiles and target capacity. We’ll prepare a technical proposal and price for your plant.',
    },
  },

  /** Figma 1:939 */
  'induction-furnaces': {
    hero: {
      subtitle:
        'Electric melting furnaces that turn scrap and DRI into clean liquid steel, with close control of temperature.',
      specificationsCta: 'See specifications',
    },
    overview: {
      eyebrow: 'Overview',
      titleBefore: 'Scrap goes in.',
      titleHighlight: 'Liquid steel comes out.',
      body: [
        'An induction furnace melts steel with electricity instead of a flame. A coil around the furnace creates a magnetic field, and that field heats the metal from within.',
        'It is the first step in many steel plants. The liquid steel then goes to the caster, which forms it into billets for rolling.',
        'Steefo supplies and installs furnaces from 6 MT to 40 MT for melting scrap and DRI (sponge iron).',
      ],
      imageAlt: 'Worker in protective gear beside glowing hot steel',
      flowTitle: 'Where it fits in your steel plant',
      flow: {
        melting: {
          title: 'Melting',
          body: 'This product: the induction furnace',
        },
        casting: {
          title: 'Casting',
          body: 'Continuous caster forms solid billets',
        },
        rolling: {
          title: 'Rolling',
          body: 'Mill rolls the steel to its final shape',
        },
        dispatch: {
          title: 'Dispatch',
          body: 'Finished steel is packed and shipped',
        },
      },
    },
    process: {
      eyebrow: 'Working principle',
      title: 'How scrap becomes liquid steel.',
      body:
        'Follow the metal from step 1 to 7. It climbs from cold scrap to glowing liquid steel.',
      steps: {
        charge: {
          title: '1. Charge',
          body: 'Scrap and DRI are loaded into the furnace.',
        },
        powerOn: {
          title: '2. Power on',
          body: 'Current flows through the coil around the furnace.',
        },
        heat: {
          title: '3. Heat',
          body: 'The metal heats up from within.',
        },
        melt: {
          title: '4. Melt',
          body: 'Solid pieces sink into a pool of liquid steel.',
        },
        stir: {
          title: '5. Stir',
          body: 'The magnetic field mixes the melt by itself.',
        },
        check: {
          title: '6. Check',
          body: 'Slag is removed, then chemistry and heat are checked.',
        },
        tap: {
          title: '7. Tap',
          body: 'The furnace tilts and pours into the ladle.',
        },
      },
      diagramsTitle: 'What happens inside the furnace',
      diagrams: {
        magneticField: {
          title: 'Magnetic field',
          body: 'The copper coil creates a field through the scrap.',
        },
        heatInMetal: {
          title: 'Heat in the metal',
          body: 'Currents flow in the steel and heat it directly.',
        },
        selfStirring: {
          title: 'Self-stirring',
          body: 'The melt circulates, so heat and alloys spread evenly.',
        },
      },
    },
    features: {
      eyebrow: 'Key features',
      titleBefore: 'Clean, even melting,',
      titleHighlight: 'batch after batch.',
      body:
        'Heat is made inside the metal itself, so the melt is easy to control and simple to repeat.',
      items: {
        directHeating: {
          title: 'Direct heating',
          body: 'Heat is made in the metal, not passed to it from a flame.',
        },
        temperatureControl: {
          title: 'Close temperature control',
          body:
            'Power can be raised or lowered to hold the melt at the right heat.',
        },
        stirring: {
          title: 'Natural stirring',
          body:
            'The magnetic field mixes the melt, so its chemistry stays even.',
        },
        charging: {
          title: 'Scrap and DRI charging',
          body: 'Melt scrap, sponge iron or a mix, based on your raw material.',
        },
        sizeRange: {
          title: 'Sizes from 6 to 40 MT',
          body: 'Choose the furnace that matches your caster and rolling mill.',
        },
        installation: {
          title: 'Supply and installation',
          body: 'We supply the furnace and install it at your plant.',
        },
      },
    },
    specifications: {
      eyebrow: 'Technical specifications',
      titleBefore: 'Matched to your',
      titleHighlight: 'melting target.',
      body:
        'Final values depend on your charge mix, power supply and output. Our engineers confirm them in the technical proposal.',
      downloadCta: 'Download datasheet (PDF)',
      downloadMailSubject: 'Datasheet request: Induction Furnaces',
      downloadMailBody: 'Please send me the datasheet for Induction Furnaces.',
      capacity: {
        label: 'Furnace capacity range',
        value: '6–40 MT',
      },
      accent: {
        label: 'Heat source',
        value: 'Electric',
      },
      list: {
        title: 'Charge material',
        items: {
          scrap: {
            title: 'Scrap',
            body: 'Steel scrap',
          },
          dri: {
            title: 'DRI',
            body: 'Sponge iron',
          },
          mix: {
            title: 'Mix',
            body: 'Both together',
          },
        },
      },
      highlight: {
        label: 'Our scope',
        value: 'Supply + install',
      },
      custom: {
        title: 'Set to suit your plant',
        body: 'We size these with you during the proposal.',
        items: {
          power: {
            title: 'Power rating',
            body: 'Matched to your melting target',
          },
          frequency: {
            title: 'Operating frequency',
            body: 'Set by furnace size and charge',
          },
          meltRate: {
            title: 'Melt rate',
            body: 'Paced to your caster and mill',
          },
          lining: {
            title: 'Furnace lining',
            body: 'Chosen for the steel you make',
          },
          cooling: {
            title: 'Cooling system',
            body: 'Sized to the furnace power',
          },
          tilting: {
            title: 'Tilting system',
            body: 'Planned around your ladle layout',
          },
        },
      },
    },
    applications: {
      eyebrow: 'Applications',
      titleBefore: 'What the ',
      titleHighlight: 'melt becomes.',
      items: {
        billets: {
          title: 'Billets',
          body: 'Cast and sent straight to the rolling mill.',
        },
        construction: {
          title: 'Construction steel',
          body: 'Rolled into TMT bars, sections and wire rod.',
        },
        castings: {
          title: 'Steel castings',
          body: 'Poured into moulds for machine and pump parts.',
        },
        alloys: {
          title: 'Alloy steels',
          body: 'Alloys are added to the melt for special grades.',
        },
      },
      suitsTitle: 'Plants it suits',
      suits: {
        newShops: {
          title: 'New melt shops',
          body: 'Furnace planned with caster and mill.',
        },
        expansion: {
          title: 'Capacity expansion',
          body: 'Extra melting for a running plant.',
        },
        integrated: {
          title: 'Integrated steel plants',
          body: 'Melt, cast and roll on one site.',
        },
      },
    },
    quote: {
      title: 'Planning a melt shop?',
      body:
        'Tell us your raw material and target output. We’ll prepare a technical proposal and price for your plant.',
    },
  },

  /** Figma 1:1393 */
  'wire-rod-lines': {
    hero: {
      subtitle:
        'A complete block mill that rolls billets into thin, even wire rod and delivers it in neat coils.',
      specificationsCta: 'See specifications',
    },
    overview: {
      eyebrow: 'Overview',
      titleBefore: 'From thick billet',
      titleHighlight: 'to fine coiled rod.',
      body: [
        'The line takes a hot billet and rolls it down through many stands until it is only a few millimetres thick.',
        'A compact finishing block does the last passes at high speed. The rod is then water cooled, laid into loops and gathered into a coil.',
        'Steefo supplies the complete block mill, producing coils from 5.5 mm up to 12 mm.',
      ],
      imageAlt: 'Glowing wire rod laid in loops on a conveyor',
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
          title: 'Rolling and coiling',
          body: 'This product: the wire rod line',
        },
        dispatch: {
          title: 'Dispatch',
          body: 'Finished steel is packed and shipped',
        },
      },
    },
    process: {
      eyebrow: 'Working principle',
      title: 'How a billet becomes wire rod.',
      body:
        'Follow the steel from step 1 to 7. It gets much thinner, then cools and winds into a coil.',
      steps: {
        reheat: {
          title: '1. Reheat',
          body: 'Billets are heated evenly until soft enough to roll.',
        },
        rough: {
          title: '2. Rough',
          body: 'The first stands make the heaviest cuts.',
        },
        intermediate: {
          title: '3. Intermediate',
          body: 'More stands make the bar round and thin.',
        },
        blockMill: {
          title: '4. Block mill',
          body: 'The finishing block rolls the final size at speed.',
        },
        waterCool: {
          title: '5. Water cool',
          body: 'Water brings down the rod’s heat quickly.',
        },
        lay: {
          title: '6. Lay',
          body: 'The laying head throws the rod into loops.',
        },
        coil: {
          title: '7. Coil',
          body: 'Loops cool on a conveyor and form a coil.',
        },
      },
      diagramsTitle: 'What happens after the last stand',
      diagrams: {
        waterCooling: {
          title: 'Water cooling',
          body: 'Jets cool the rod surface as it leaves the block.',
        },
        layingLoops: {
          title: 'Laying into loops',
          body: 'Spread loops let air reach the rod evenly.',
        },
        finishedCoil: {
          title: 'Finished coil',
          body: 'Loops drop into a tidy coil, ready to tie.',
        },
      },
    },
    features: {
      eyebrow: 'Key features',
      titleBefore: 'Fast rolling,',
      titleHighlight: 'even quality.',
      body:
        'The line is planned to keep size and strength the same from the first loop to the last.',
      items: {
        blockMill: {
          title: 'Complete block mill',
          body: 'The finishing passes sit in one compact block.',
        },
        sizeRange: {
          title: '5.5 to 12 mm coils',
          body: 'One line covers the common wire rod sizes.',
        },
        cooling: {
          title: 'Controlled cooling',
          body: 'Water and air cooling give the rod even strength.',
        },
        coil: {
          title: 'Neat coil forming',
          body: 'Loops are laid and collected in order for easy handling.',
        },
        layout: {
          title: 'Tailor-made layout',
          body: 'The line is planned around your building and billet supply.',
        },
        control: {
          title: 'Guided or automatic control',
          body: 'Electrical, hydraulic and lubrication systems work together.',
        },
      },
    },
    specifications: {
      eyebrow: 'Technical specifications',
      titleBefore: 'Sized to your',
      titleHighlight: 'coil output.',
      body:
        'Final values depend on your billet, rod sizes and grades. Our engineers confirm them in the technical proposal.',
      downloadCta: 'Download datasheet (PDF)',
      downloadMailSubject: 'Datasheet request: Wire Rod Lines',
      downloadMailBody: 'Please send me the datasheet for Wire Rod Lines.',
      capacity: {
        label: 'Finished rod diameter',
        value: '5.5–12 mm',
      },
      accent: {
        label: 'Mill type',
        value: 'Block mill',
      },
      list: {
        title: 'Made into',
        items: {
          wire: {
            title: 'Wire',
            body: 'Cables, ropes',
          },
          bolts: {
            title: 'Bolts',
            body: 'Fasteners',
          },
          mesh: {
            title: 'Mesh',
            body: 'Concrete',
          },
        },
      },
      highlight: {
        label: 'Product form',
        value: 'Coils',
      },
      custom: {
        title: 'Set to suit your plant',
        body: 'We size these with you during the proposal.',
        items: {
          capacity: {
            title: 'Capacity',
            body: 'Based on your target output',
          },
          speed: {
            title: 'Finishing speed',
            body: 'Set by rod size and grade',
          },
          billet: {
            title: 'Input billet size',
            body: 'Based on your billet supply',
          },
          grades: {
            title: 'Steel grades',
            body: 'Matched to what you sell',
          },
          coilWeight: {
            title: 'Coil weight',
            body: 'Set by your handling and buyers',
          },
          conveyor: {
            title: 'Cooling conveyor',
            body: 'Sized for your grades and output',
          },
        },
      },
    },
    applications: {
      eyebrow: 'Applications',
      titleBefore: 'What the ',
      titleHighlight: 'wire rod makes.',
      items: {
        drawnWire: {
          title: 'Drawn wire',
          body: 'Pulled through dies into thinner wire and cable.',
        },
        fasteners: {
          title: 'Fasteners',
          body: 'Formed into bolts, screws, nails and rivets.',
        },
        mesh: {
          title: 'Welded mesh',
          body: 'Used in slabs, fences and precast concrete.',
        },
        springs: {
          title: 'Springs and ropes',
          body: 'Higher grades for springs, ropes and tyre wire.',
        },
      },
      suitsTitle: 'Plants it suits',
      suits: {
        newMills: {
          title: 'New wire rod mills',
          body: 'Complete line, planned from an empty site.',
        },
        extensions: {
          title: 'Bar mill extensions',
          body: 'Add coils to an existing bar mill.',
        },
        integrated: {
          title: 'Integrated steel plants',
          body: 'Paired with our furnaces and casting machines.',
        },
      },
    },
    quote: {
      title: 'Planning a wire rod line?',
      body:
        'Tell us your rod sizes and target output. We’ll prepare a technical proposal and price for your plant.',
    },
  },

  /** Figma 1:1830 */
  'turnkey-solutions-for-steel-plants': {
    hero: {
      subtitle:
        'One team to plan, engineer, supply and commission your complete steel plant, from concept to first production.',
      specificationsCta: 'See project scope',
    },
    overview: {
      eyebrow: 'Overview',
      titleBefore: 'One partner for',
      titleHighlight: 'the whole plant.',
      body: [
        'A steel plant needs a furnace, a caster and a mill that work at the same pace. When one team plans them together, the parts fit and the project is easier to run.',
        'Steefo provides engineering, consultancy and project management, right from concept to commissioning.',
        'You deal with one team for layout, machinery, installation and start-up.',
      ],
      imageAlt: 'Two engineers reading a plan inside a steel plant',
      flowTitle: 'What a turnkey project can cover',
      flow: {
        melting: {
          title: 'Melting',
          body: 'Induction furnaces from 6 to 40 MT',
        },
        casting: {
          title: 'Casting',
          body: 'Continuous casting machines',
        },
        rolling: {
          title: 'Rolling',
          body: 'TMT bar, section and wire rod mills',
        },
        handling: {
          title: 'Handling',
          body: 'Cooling, cutting, bundling and dispatch',
        },
      },
    },
    process: {
      eyebrow: 'How we work',
      title: 'How your plant takes shape.',
      body:
        'Follow the project from step 1 to 7, from the first idea to a running plant.',
      steps: {
        concept: {
          title: '1. Concept',
          body: 'We study your product, capacity and site.',
        },
        layout: {
          title: '2. Layout',
          body: 'The plant is planned for smooth material flow.',
        },
        engineer: {
          title: '3. Engineer',
          body: 'Equipment is designed and drawn in detail.',
        },
        manufacture: {
          title: '4. Manufacture',
          body: 'Machinery is built and checked before dispatch.',
        },
        install: {
          title: '5. Install',
          body: 'Our team guides installation at your site.',
        },
        commission: {
          title: '6. Commission',
          body: 'Systems are tested and the first steel is rolled.',
        },
        support: {
          title: '7. Support',
          body: 'Spares and service keep the plant running.',
        },
      },
      diagramsTitle: 'The three main systems we bring together',
      diagrams: {
        melt: {
          title: 'Melt',
          body: 'Furnaces turn scrap and DRI into liquid steel.',
        },
        cast: {
          title: 'Cast',
          body: 'Casting machines form the liquid into billets.',
        },
        roll: {
          title: 'Roll',
          body: 'Mills shape billets into finished steel.',
        },
      },
    },
    features: {
      eyebrow: 'Key features',
      titleBefore: 'Fewer handovers,',
      titleHighlight: 'a clearer project.',
      body:
        'One team carries the plan through every stage, so decisions stay connected.',
      items: {
        contact: {
          title: 'One point of contact',
          body: 'A single team answers for design, supply and start-up.',
        },
        inHouse: {
          title: 'In-house design and build',
          body: 'Core machinery is designed and made by Steefo.',
        },
        layout: {
          title: 'Layout for your site',
          body: 'Buildings, cranes and material flow are planned together.',
        },
        matched: {
          title: 'Matched equipment',
          body: 'Furnace, caster and mill are sized to work at one pace.',
        },
        commissioning: {
          title: 'Guided commissioning',
          body: 'Our experts are on site for testing and first production.',
        },
        support: {
          title: 'After-sales support',
          body: 'Spares and service continue after handover.',
        },
      },
    },
    specifications: {
      eyebrow: 'Project scope',
      titleBefore: 'Know what is',
      titleHighlight: 'in your scope.',
      body:
        'Every project is different. The final scope, timeline and responsibilities are fixed in the project proposal.',
      downloadCta: 'Download brochure (PDF)',
      downloadMailSubject:
        'Brochure request: Turnkey Solutions for Steel Plants',
      downloadMailBody:
        'Please send me the brochure for Turnkey Solutions for Steel Plants.',
      capacity: {
        label: 'From concept to commissioning',
        value: '1 team',
      },
      accent: {
        label: 'Furnace range',
        value: '6–40 MT',
      },
      list: {
        title: 'Mills we build',
        items: {
          tmt: {
            title: 'TMT',
            body: 'Bars',
          },
          section: {
            title: 'Section',
            body: 'Beams, angles',
          },
          wire: {
            title: 'Wire',
            body: 'Coils',
          },
        },
      },
      highlight: {
        label: 'Our service',
        value: 'Plan to start-up',
      },
      custom: {
        title: 'Set for your project',
        body: 'We agree these with you in the proposal.',
        items: {
          capacity: {
            title: 'Plant capacity',
            body: 'Based on your target output',
          },
          timeline: {
            title: 'Project timeline',
            body: 'Set by scope and site',
          },
          civil: {
            title: 'Civil works',
            body: 'Agreed with your site team',
          },
          equipment: {
            title: 'Equipment list',
            body: 'Matched to your products',
          },
          training: {
            title: 'Operator training',
            body: 'Planned around your team',
          },
          warranty: {
            title: 'Warranty and spares',
            body: 'Confirmed in your contract',
          },
        },
      },
    },
    applications: {
      eyebrow: 'Project types',
      titleBefore: 'Which projects ',
      titleHighlight: 'it suits.',
      items: {
        newPlants: {
          title: 'New steel plants',
          body: 'A full plant planned from an empty site.',
        },
        tmtProducers: {
          title: 'TMT bar producers',
          body: 'Melting, casting and bar rolling in one flow.',
        },
        expansion: {
          title: 'Plant expansion',
          body: 'New capacity added to a running plant.',
        },
        modernisation: {
          title: 'Plant modernisation',
          body: 'Older lines updated with new machinery and layout.',
        },
      },
      suitsTitle: 'To start, tell us',
      suits: {
        capacity: {
          title: 'Target capacity',
          body: 'Tonnes per day or per year.',
        },
        range: {
          title: 'Product range',
          body: 'Bars, sections, wire rod or a mix.',
        },
        site: {
          title: 'Site details',
          body: 'Location, land area and power supply.',
        },
      },
    },
    quote: {
      title: 'Planning a steel plant?',
      body:
        'Tell us your target capacity, products and site. We’ll prepare a technical proposal for the complete project.',
    },
  },
} as const

export type ProductDetailsStrings = typeof productDetailsStrings
