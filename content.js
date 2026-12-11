/* =====================================================================
   CONTENT FILE: edit this file to change what your website says.
   ---------------------------------------------------------------------
   Rules that keep the site working:
   - Text goes between quote marks: 'like this'.
   - If your text contains an apostrophe ('), put a backslash before it: 'I\'ve'
     (or use a curly one: ’).
   - Every item in a list ends with a comma after its closing } or ].
   - To REMOVE an item: delete everything from its opening { to its closing },
   - To ADD an item: copy an existing one, paste it below, and change the text.
   - links: ['Button text', 'https://web-address'] pairs. Leave links: [] for none.
   - photo: 'photos/file-name.jpg' (upload the picture into the photos folder first),
     or photo: '' for no picture.
   See HOW-TO-EDIT.md for step-by-step examples.
   ===================================================================== */

window.SITE = {

  /* ---------- TOP OF THE PAGE ---------- */
  name: 'Owen Zamsky',
  tagline: 'Environmental policy, food systems and environmental justice',
  intro: 'Environmental Studies and Spanish graduate of Skidmore College. I\'ve worked as a registered New York State lobbyist on food waste legislation, supported EU-funded development proposals in Madrid, and run field research from restaurant waste audits to lake water quality.',
  heroPhoto: 'photos/chickens.jpg',
  heroCaption: 'Food scraps feeding an urban flock.',

  /* Big numbers under the intro */
  highlights: [
    { number: '~50', label: 'NYFWAN member organizations, up from under 30' },
    { number: '3,000+ lbs', label: 'solid waste audited for my capstone' },
    { number: '20+', label: 'EC-funded proposals supported (€500M+)' },
  ],

  /* ---------- CONTACT ---------- */
  email: 'owenzamsky@gmail.com',
  phone: '(646) 234-6089',
  linkedin: 'https://www.linkedin.com/in/owen-zamsky',
  location: 'New York, NY',
  contactNote: 'Open to roles in environmental policy, sustainability and community programs.',

  /* ---------- EXPERIENCE (newest first) ---------- */
  jobs: [
    {
      dates: 'Jan – Jun 2026',
      org: 'Environmental Advocates of New York',
      place: 'Albany, NY',
      title: 'Legislative Intern, Healthy Communities · Registered NYS Lobbyist',
      points: [
        'Coordinated and grew the New York Food Waste Action Network from under 30 to about 50 member organizations: meetings, member communications and sign-on letters.',
        'Gathered 50+ organizational sign-ons for the FY27 budget campaign for the $925M Environmental Protection Fund and Clean Water Infrastructure Act.',
        'Tracked state legislation and regulations on food waste, solid waste and environmental health; drafted compliance memos with statutory citations.',
        'Wrote advocacy materials for the Food Date Labeling Act (A.7291/S.7618).',
      ],
      links: [
        ['Legislative analysis', 'https://docs.google.com/document/d/1Zz0BDeSFIV1-7nAS0q_g8lvHYBYIdKOl_tRFQVxCwIw/edit'],
        ['FDLA action alert', 'https://docs.google.com/document/d/1C3TMAAaYWMZX339Nbj6TolXDfXOETGS1wWKIdL8k3xs/edit'],
        ['Letter to Gov. Hochul', 'https://drive.google.com/file/d/1SAKPvRcvFFkJKNBaRl5X5SuS8Z96XRni/view'],
        ['NYFWAN one-pager', 'https://drive.google.com/file/d/1Bk7w40_vN2ERDgkjqSJAGlEX14Ug1Oyw/view'],
        ['FDLA FAQs', 'https://drive.google.com/file/d/1_2ZrKLDxfmFb_EbxO-2jMx7kfLac3gsy/view'],
      ],
    },
    {
      dates: 'Mar – Jul 2025',
      org: 'DT Global Europe',
      place: 'Madrid, Spain',
      title: 'Framework Contract Unit Intern',
      points: [
        'Supported proposal development and compliance documentation for 20+ European Commission-funded engagements worth over €500M.',
        'Tracked submissions, deadlines and documentation in PMIT.',
        'Coordinated with colleagues and partners in English, Spanish and French.',
      ],
      links: [],
    },
    {
      dates: 'May – Aug 2023',
      org: 'Radix Ecological Sustainability Center',
      place: 'Albany, NY',
      title: 'AmeriCorps VISTA Fellow',
      points: [
        'Collected soil and toxic-dust samples and documented hazardous materials on an urban ecological restoration site.',
        'Helped construct a wetland and restore habitat.',
        'Earned the AmeriCorps VISTA Education Award.',
      ],
      links: [],
    },
    {
      dates: '2014 – present',
      org: 'Retail, hospitality and operations',
      place: 'New York, NY · Saratoga Springs, NY · Northbrook, IL',
      title: 'Manager, assistant manager, shift lead and sales roles',
      points: [
        'Manager, White Trash Mid-Century Modern Antiques (2014 – 2026).',
        'Mover and coordinator, Tri-State County Office Furniture (2024 – 2026).',
        'Assistant Manager, Georgia\'s at Woodlawn Commons (2023 – 2024); Shift Lead, Roti Mediterranean Grill (2021 – 2022).',
        'Merchandising and sales, Quality Mending Co. / New York Eyerish Co. (2026 – present); showroom sales, France and Son (2020 – 2021).',
      ],
      links: [],
    },
  ],

  /* ---------- PROJECTS (the first one is shown large) ---------- */
  projects: [
    {
      label: 'Senior capstone · ES 374–375 · Fall 2025 – Spring 2026',
      title: 'What a Waste: restaurant food waste audits in Saratoga Springs',
      text: 'A mixed-methods case study with Elle Harrison and Madison Situ. We audited pre- and post-consumer food waste and solid waste at three restaurants of different sizes (Comfort Kitchen, Sushi Thai Garden and Olde Bryan Inn), interviewed the owners, checked practices against New York State requirements, and gave each site costed reduction and diversion recommendations.',
      facts: [['3', 'restaurants audited'], ['3,000+ lbs', 'solid waste documented'], ['1,200+ lbs', 'organic waste documented']],
      tags: ['Waste audits', 'Interviews', 'NYS compliance', 'Sustainability consulting'],
      photo: 'photos/greens.jpg',
      links: [
        ['Read the paper', 'https://docs.google.com/document/d/1X3AWjvJ64dwliITzKk9k2AtA4KMJ1Iz9hek1Ob7ggKg/edit'],
        ['Final presentation', 'https://drive.google.com/file/d/1rCEdyQbaIY7tcMGGnlgUEVRCVPYWxa7o/view'],
      ],
    },
    {
      label: 'Environmental Advocates of New York · Spring 2026',
      title: 'Excess Food Act vs. the Food Donation and Food Scraps Recycling Law',
      text: 'A policy memo comparing proposed bill A5639/S4180 with existing ECL Article 27, Title 22, to decide whether the bill adds enough to earn NYFWAN and EANY support. Includes statutory citations and a 23-source bibliography, written for a coalition of about 50 organizations.',
      facts: [],
      tags: ['Legislative analysis', 'Policy writing'],
      photo: '',
      links: [['Read the memo', 'https://docs.google.com/document/d/1Zz0BDeSFIV1-7nAS0q_g8lvHYBYIdKOl_tRFQVxCwIw/edit']],
    },
    {
      label: 'Environmental Justice · ES 223 · Fall 2025',
      title: 'Environmental justice on and around Rikers Island',
      text: 'An Environmental Justice Atlas entry on the 413-acre jail complex built on an uncapped landfill, the health burdens on people held there and on nearby communities such as Hunts Point, and the legal path to closure by August 31, 2027. Includes on-site fieldwork and original photography.',
      facts: [],
      tags: ['Environmental justice', 'Fieldwork', 'NYC local law'],
      photo: '',
      links: [['EJ Atlas entry', 'https://docs.google.com/document/d/1Nhl0RyA_7S937XHzC4yyZEP1PckX9Vj_-fOuZxErGX4/edit']],
    },
    {
      label: 'Urban Planning · ES 352 · Fall 2025',
      title: 'Envisioning a Just Rikers',
      text: 'A GIS analysis of Rikers Island\'s zoning, geography and socio-environmental patterns, with a review of the borough-based jails plan and the Renewable Rikers laws. It ends in a redevelopment proposal centered on community engagement and sustainable energy.',
      facts: [],
      tags: ['GIS', 'Zoning', 'Land use planning'],
      photo: '',
      links: [],
    },
    {
      label: 'Field Studies in Environmental Science · ES 105 · Spring 2026',
      title: 'A temporal analysis of Loughberry Lake and watershed health',
      text: 'Measured pH, alkalinity, temperature and thermocline structure in Saratoga Springs\' main drinking water source. Delineated its watersheds with StreamStats, Model My Watershed and GIS, compared the results with historical studies, and found the lake is becoming eutrophic.',
      facts: [],
      tags: ['Water quality', 'StreamStats', 'Watershed delineation'],
      photo: '',
      links: [['Read the report', 'https://docs.google.com/document/d/1v-Ws6GWEhJSH3i4zS_aYZnLpVH1A37ML9QZb7FdPt5Y/edit']],
    },
    {
      label: 'Environmental Education · ES 305 · Fall 2023',
      title: 'Bringing the Garden Inside: a guide to a food-secure home',
      text: 'An original environmental education curriculum, written with Nicole Richardson, on household food production and food security. I taught it to youth in Radix Ecological Sustainability Center\'s Summer Youth Employment Program.',
      facts: [],
      tags: ['Curriculum design', 'Teaching', 'Food security'],
      photo: 'photos/greenhouse.jpg',
      links: [
        ['Curriculum packet', 'https://docs.google.com/document/d/1kPr2aQzQvJhhWpKwnRmA9vZPxcSqdNa0jkRmWFb_XzE/edit'],
        ['PDF version', 'https://drive.google.com/file/d/1FJw3eV2PTmboCLIFEFB1KL74LRpzngZM/view'],
      ],
    },
    {
      label: 'Independent project · December 2026',
      title: 'Bisbee Eco Village: tiny home designs and business plan',
      text: 'A plan for a small off-grid eco village in Bisbee, Arizona, on a $20,000 starting budget: five low-cost building designs, county permitting, rainwater and composting systems, revenue scenarios and a phased roadmap toward a bilingual environmental education center.',
      facts: [],
      tags: ['Business planning', 'Sustainable design', 'Permitting'],
      photo: '',
      links: [
        ['Business plan', 'https://docs.google.com/document/d/1uVO3_WPPqBgaBIfwGfji72cNcw3cf41q2TUiFOiyQzA/edit'],
        ['16 ft A-frame blueprints', 'https://drive.google.com/file/d/1JKAZAoEC9ZA97GL5Q2TffM2vDu6v-E6c/view'],
      ],
    },
  ],

  /* ---------- PHOTOGRAPHY GALLERY ---------- */
  photos: [
    { src: 'photos/beehives.jpg', caption: 'Hives against an old brick wall.' },
    { src: 'photos/garden-path.jpg', caption: 'A community garden in late winter.' },
    { src: 'photos/greenhouse.jpg', caption: 'Inside a hand-built greenhouse.' },
    { src: 'photos/chickens.jpg', caption: 'Food scraps feeding an urban flock.' },
    { src: 'photos/greens.jpg', caption: 'Greens in a raised bed.' },
    { src: 'photos/clover.jpg', caption: 'Wood sorrel in fresh compost.' },
  ],

  /* ---------- MORE WRITING ---------- */
  writing: [
    { title: 'Reading synthesis: Hidden Hotspots of Biodiversity', note: 'Synthesis · 2026', url: 'https://docs.google.com/document/d/1zkW2zM0b4GuaCTdhMt5oeneyZNDio_cR7K7O0uim3sQ/edit' },
    { title: 'Healing Grounds synthesis', note: 'Synthesis · 2026', url: 'https://docs.google.com/document/d/1ShzEyTdSZu-P7Yuwvxnn-97KSCIgH62PoUlnMfoT5lU/edit' },
    { title: 'Princess Mononoke final reflection', note: 'Course reflection · May 2026', url: 'https://docs.google.com/document/d/1RnHbCT3XiCrd4UCWWjRkzmVck-lGHce2jZJGjVQ1Cfg/edit' },
    { title: 'Political Ecology project', note: 'Political Ecology · Fall 2023', url: 'https://drive.google.com/file/d/12oVaqQv6_NePrLCkFHeAxO_Tfv1CRwnd/view' },
  ],

  /* ---------- EDUCATION ---------- */
  education: [
    { school: 'Skidmore College', place: 'Saratoga Springs, NY', detail: 'B.A. Environmental Studies and Spanish (double major), August 2026' },
    { school: 'Universidad Complutense de Madrid', place: 'Madrid, Spain', detail: 'Skidmore in Spain: full academic year taught in Spanish, 2024–2025' },
  ],

  /* ---------- SKILLS ---------- */
  skills: [
    'Mixed-methods research and waste audits',
    'Field sampling and water quality analysis',
    'Statutory and regulatory analysis',
    'ArcGIS, Google Earth Pro, StreamStats, Model My Watershed',
    'NYS Legislative Retrieval System, PMIT, Microsoft 365, Canva',
  ],

  /* ---------- LANGUAGES ----------
     level: the label shown. bar: how full the bar is, from 0 to 100. */
  languages: [
    { name: 'English', level: 'Native', bar: 100 },
    { name: 'Spanish', level: 'C1', bar: 85 },
    { name: 'Mandarin', level: 'A2', bar: 30 },
    { name: 'French', level: 'A1', bar: 15 },
  ],

  certifications: [
    'AmeriCorps VISTA Education Award',
    'Project WILD / Aquatic WILD K–12 educator',
    'Food Handler\'s Certification',
  ],
};
