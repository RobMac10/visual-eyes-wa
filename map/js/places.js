/* Trail points for Visual Eyes WA. Facts and links come from the book outline
   and, for chapters 1–2, the Working Notes “For the companion app” list.
   Nothing here is invented. */
window.VEWA = window.VEWA || {};

VEWA.PARTS = [
  { title: "Part One: The Sound, 1826–1831", ids: ["1", "2"] },
  { title: "Part Two: The Swan River Colony, 1829–1843", ids: ["3", "4", "5", "6", "7"] },
  { title: "Part Three: Convicts, Pastures and Pearls, 1850–1890", ids: ["8", "9", "10", "11", "12", "13", "14", "14b", "15"] },
  { title: "Part Four: Gold, Water and Wheat, 1892–1910s", ids: ["16", "17", "18"] },
  { title: "Part Five: The Great War and the Years Between, 1914–1932", ids: ["19", "20", "21", "22"] },
  { title: "Part Six: The Second World War to Today, 1943–2026", ids: ["23", "24", "25"] }
];

VEWA.POINTS = [
  {
    id: "1",
    chapter: 1,
    marker: "1",
    title: "Christmas Day 1826: The Amity Arrives",
    listTitle: "The Amity Arrives",
    art: "Brig Amity replica",
    maker: "Stan Austin and a small team of carpenters",
    place: "Princess Royal Drive, Albany",
    made: "Built 1975; opened 1976",
    years: "Dec 1826 to Jan 1827",
    lat: -35.029167,
    lon: 117.879722,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    image: {
      src: "img/amity-replica.jpg",
      caption: "The full-size copy of the Amity, beside the harbour in Albany.",
      credit: "Photograph: DaHuzyBru, January 2025. Wikimedia Commons, CC BY-SA 4.0."
    },
    links: [
      { label: "The Brig Amity (Albany visitor guide)", url: "https://www.albanywesternaustralia.com.au/areas/albany/brigamity" },
      { label: "Brig Amity, Western Australian Museum", url: "https://visit.museum.wa.gov.au/greatsouthern/brig-amity" },
      { label: "New management of the Brig Amity replica, Western Australian Museum", url: "https://visit.museum.wa.gov.au/learn/news-stories/new-management-brig-amity-replica" },
      { label: "Lockyer’s journal (typed copy)", url: "https://library.dbca.wa.gov.au/static/FullTextFiles/208445.pdf" }
    ]
  },
  {
    id: "2",
    chapter: 2,
    marker: "2",
    title: "The Soldiers and the Convicts, 1827–1831",
    listTitle: "The Soldiers and the Convicts",
    art: "150th Anniversary of Raising of British Flag (memorial stone)",
    maker: "Not recorded",
    place: "Foundation Park, Parade Street, Albany",
    made: "Unveiled 21 Jan 1977",
    years: "1827 to Mar 1831",
    lat: -35.026542,
    lon: 117.879548,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    image: {
      src: "img/nind-1828.jpg",
      caption: "Frederick Town on 7 February 1828, a watercolour attributed to Isaac Scott Nind.",
      credit: "State Library of New South Wales, V5B/Alba/2. Public domain."
    },
    links: [
      { label: "150th anniversary of raising of the British flag (Monument Australia)", url: "https://www.monumentaustralia.org/themes/landscape/settlement/display/120403-150th-anniversary-of-raising-of-british-flag" },
      { label: "Foundation Park (inHerit, place 26904)", url: "https://inherit.dplh.wa.gov.au/public/inventory/details/a6319054-e64d-4849-a723-1f56f1b7a476" },
      { label: "Wakefield’s returns, 1827 (Historical Records of Australia, National Library of Australia)", url: "https://nla.gov.au/nla.obj-545715278" },
      { label: "Oyster Harbour fish traps (inHerit, place 00083)", url: "https://inherit.dplh.wa.gov.au/public/inventory/details/8f46b8f3-0c50-4988-96a6-b737dce99a65" },
      { label: "University of Notre Dame Australia, Digitising King George’s Sound", url: "https://researchonline.nd.edu.au/kgs_wa/" },
      { label: "Commandant letters", url: "https://researchonline.nd.edu.au/kgs_commandant_letters/" },
      { label: "Crown prisoners (1830 lists)", url: "https://researchonline.nd.edu.au/kgs_crown_prisoners/" }
    ]
  },
  {
    id: "3",
    chapter: 3,
    marker: "3",
    title: "Fremantle and the Flag, 1829",
    listTitle: "Fremantle and the Flag",
    art: "Captain Charles Fremantle statue",
    maker: "Roderick Browton",
    place: "Stirling Highway, North Fremantle",
    made: "2003",
    years: "Apr to Jun 1829",
    lat: -32.021658,
    lon: 115.753501,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Memorials, plaques, sculptures and statues (City of Fremantle)", url: "https://www.fremantle.wa.gov.au/wp-content/uploads/2025/06/Memorials-plaques-sculptures-and-statues.pdf" },
      { label: "Captain Charles Fremantle (Monument Australia)", url: "https://www.monumentaustralia.org/themes/people/exploration/display/60900-captain-charles-fremantle" },
      { label: "Historical Records of Australia, Series III, vol. 6 (National Library of Australia)", url: "https://nla.gov.au/nla.obj-545715278" }
    ]
  },
  {
    id: "4",
    chapter: 4,
    marker: "4",
    title: "Founding Perth, 1829",
    listTitle: "Founding Perth",
    art: "Centenary of the City of Perth plaque",
    maker: "Not recorded",
    place: "Barrack and Hay Streets, Perth Town Hall",
    made: "Unveiled 12 Aug 1929",
    years: "Jun to Sep 1829",
    lat: -31.954759,
    lon: 115.860301,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Centenary of the City of Perth (Monument Australia)", url: "https://www.monumentaustralia.org/themes/landscape/settlement/display/102242-centenary-of-the-city-of-perth-" },
      { label: "Historical Records of Australia, Series III, vol. 6 (National Library of Australia)", url: "https://nla.gov.au/nla.obj-545715278" }
    ]
  },
  {
    id: "5",
    chapter: 5,
    marker: "5",
    title: "Peel’s Settlement at Clarence, 1829–1830",
    listTitle: "Peel’s Settlement at Clarence",
    art: "Clarence Settlement Memorial",
    maker: "Not recorded",
    place: "Nyerrbup Circle, Munster",
    made: "Dedicated 1 Jun 2002",
    years: "Dec 1829 to 1830",
    lat: -32.125249,
    lon: 115.760787,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Clarence Settlement Memorial (Monument Australia)", url: "https://www.monumentaustralia.org/themes/landscape/settlement/display/60296-clarence-settlement-memorial" }
    ]
  },
  {
    id: "6",
    chapter: 6,
    marker: "6",
    title: "York and the Avon Valley, 1830–1831",
    listTitle: "York and the Avon Valley",
    art: "First Sighting of Avon Valley by Europeans (plaque)",
    maker: "Not recorded",
    place: "Spencers Brook–York Road, York",
    made: "Placed 7 Aug 2000",
    years: "1830 to 1831",
    lat: -31.773611,
    lon: 116.713056,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "First sighting of Avon Valley by Europeans (Monument Australia)", url: "https://www.monumentaustralia.org/themes/landscape/exploration/display/61282-first-sighting-of-avon-valley-by-europeans" }
    ]
  },
  {
    id: "7",
    chapter: 7,
    marker: "7",
    title: "Australind, 1841–1843",
    listTitle: "Australind",
    art: "Australind Land Settlement monument",
    maker: "Not recorded",
    place: "Old Coast Road, Australind",
    made: "Dedicated 3 Dec 1938",
    years: "1841 to 1843",
    lat: -33.273415,
    lon: 115.715015,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Australind Land Settlement (Monument Australia)", url: "https://www.monumentaustralia.org/themes/landscape/settlement/display/60055-australind-land-settlement" }
    ]
  },
  {
    id: "8",
    chapter: 8,
    marker: "8",
    title: "Convicts Come to the Colony, 1850–1868",
    listTitle: "Convicts Come to the Colony",
    art: "Convict Ramp Interpretive Sculpture (14 m convict silhouette)",
    maker: "Designed by Axiom; made in Corten steel",
    place: "Fairbairn Street ramp, Fremantle Prison",
    made: "Installed Dec 2018",
    years: "1850 to 1868",
    lat: -32.0550794,
    lon: 115.7527066,
    approximate: true,
    approxNote: "The pin is at Fremantle Prison, Fairbairn Street, not the exact sculpture.",
    links: [
      { label: "Convict Ramp Interpretive Sculpture (Axiom)", url: "https://axiom.com.au/work/convict-ramp-interpretive-sculpture" },
      { label: "Life-size convict sculpture, media statement, Government of Western Australia, 20 December 2018", url: "https://www.wa.gov.au/government/media-statements/McGowan%20Labor%20Government/Life-size-convict-sculpture-reflects-Fremantle%27s-past-20181220" }
    ]
  },
  {
    id: "9",
    chapter: 9,
    marker: "9",
    title: "Geraldton and the Midwest, 1850–1860s",
    listTitle: "Geraldton and the Midwest",
    art: "Mahomet’s Mural",
    maker: "Phil Doncon",
    place: "McAleer Drive, Mahomet’s Flats, Geraldton",
    made: "2020",
    years: "1850 to 1860s",
    lat: -28.7884994,
    lon: 114.6128152,
    approximate: true,
    approxNote: "The pin is on McAleer Drive, not the mural wall.",
    links: [
      { label: "Public art walk trail brochure (City of Greater Geraldton Art Gallery)", url: "https://artgallery.cgg.wa.gov.au/profiles/artgallery/assets/clientdata/public_art_walk_trail_map_brochure_2026.pdf" }
    ]
  },
  {
    id: "10",
    chapter: 10,
    marker: "10",
    title: "Timber at Bunbury, 1858–1890s",
    listTitle: "Timber at Bunbury",
    art: "Timber Workers mural",
    maker: "Jerome Davenport (Ketones6000), with mrchrista_myl",
    place: "24 Victoria Street, Bunbury (car park)",
    made: "Feb 2019",
    years: "1858 to 1890s",
    lat: -33.3191713,
    lon: 115.6368638,
    approximate: true,
    approxNote: "The pin is on Victoria Street, not number 24.",
    links: [
      { label: "Timber Workers mural (Colourful World)", url: "https://sami-colourfulworld.blogspot.com/2021/06/monday-mural-timber-workers-ii.html" },
      { label: "Charles Little Hastie (Streets of Bunbury)", url: "https://www.streetsofbunbury.com/charles-little-hastie" }
    ]
  },
  {
    id: "11",
    chapter: 11,
    marker: "11",
    title: "Esperance and the Dempsters, 1863",
    listTitle: "Esperance and the Dempsters",
    art: "William, Edward, James and Andrew Dempster sculpture",
    maker: "P. Gelencser",
    place: "The Esplanade, Esperance",
    made: "1988",
    years: "1863 to 1890s",
    lat: -33.869167,
    lon: 121.892778,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "William, Edward, James and Andrew Dempster (Monument Australia)", url: "https://www.monumentaustralia.org/themes/people/settlement/display/60450-william%2C-edward%2C-james-and-andrew-dempster" }
    ]
  },
  {
    id: "12",
    chapter: 12,
    marker: "12",
    title: "Roebourne and the North West, 1863",
    listTitle: "Roebourne and the North West",
    art: "William Shakespeare Hall memorial screen (wrought iron)",
    maker: "Designed by G. Herbert Parry; made by Wilfred Priestner",
    place: "Hampton Street, Roebourne",
    made: "Dedicated 24 May 1931",
    years: "1863 to 1895",
    lat: -20.774722,
    lon: 117.143889,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "William Shakespeare Hall (Monument Australia)", url: "https://www.monumentaustralia.org/themes/people/settlement/display/107342-william-shakespeare-hall" }
    ]
  },
  {
    id: "13",
    chapter: 13,
    marker: "13",
    title: "Pearls at Broome, 1880s to the 1950s",
    listTitle: "Pearls at Broome",
    art: "Hard Hat Diver",
    maker: "Joan Walsh-Smith and Charles Smith (Smith Sculptors); bronze",
    place: "Carnarvon Street, Chinatown, Broome",
    made: "Unveiled 27 Aug 1999",
    years: "about 1880 to 1950s",
    lat: -17.954369,
    lon: 122.243317,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Hard Hat Diver (Monument Australia)", url: "https://www.monumentaustralia.org/themes/technology/industry/display/60165-hard-hat-diver" },
      { label: "Bronze statue of hard hat pearl diver unveiled in Broome, media statement, 27 August 1999", url: "https://www.wa.gov.au/government/media-statements/Court%20Coalition%20Government/Bronze-statue-of-hard-hat-pearl-diver-unveiled-in-Broome-19990827" }
    ]
  },
  {
    id: "14",
    chapter: 14,
    marker: "14",
    title: "Collie: Coal and Wellington Dam, 1883–2021",
    listTitle: "Collie: Jones Family mural",
    art: "Jones Family mural",
    maker: "Donald Cook",
    place: "Corner Steere Street North and Forrest Street, Collie",
    made: "2020",
    years: "1883 to 2021",
    lat: -33.3576718,
    lon: 116.1501034,
    approximate: true,
    approxNote: "The pin is on Forrest Street, not the corner of Steere Street North.",
    sameChapter: "This chapter has two stops. The next pin is Reflections at Wellington Dam.",
    links: [
      { label: "Jones Family mural (Collie Mural Trail)", url: "https://www.colliemuraltrail.com/murals-1/donald-cook-jones-family" }
    ]
  },
  {
    id: "14b",
    chapter: 14,
    marker: "14b",
    title: "Collie: Coal and Wellington Dam, 1883–2021",
    listTitle: "Collie: Reflections, Wellington Dam",
    art: "Reflections",
    maker: "Guido van Helten",
    place: "Wellington Dam wall, Wellington Dam Rd, Worsley, near Collie",
    made: "Painted 2020–21; officially unveiled 19 Feb 2021",
    years: "1883 to 2021",
    lat: -33.4019402,
    lon: 115.9794299,
    approximate: false,
    sameChapter: "This is the second stop in the Collie chapter. The other pin is the Jones Family mural in town.",
    links: [
      { label: "Reflections, Wellington Dam (Guido van Helten)", url: "https://guidovanhelten.com/projects/wellingtondam-wa" },
      { label: "Reflections (Collie Mural Trail)", url: "https://www.colliemuraltrail.com/murals-1/guido-van-helten-reflections" },
      { label: "World’s largest dam mural unveiled near Collie (ABC News, 20 February 2021)", url: "https://www.abc.net.au/news/2021-02-20/worlds-largest-dam-mural-unveiled-near-collie/13169742" },
      { label: "Wellington Dam mural photographs (State Library of Western Australia)", url: "https://slwa.wa.gov.au/collections/collections/photographs/wellington-dam-mural" }
    ]
  },
  {
    id: "15",
    chapter: 15,
    marker: "15",
    title: "Gold and Cattle in the Kimberley, 1885",
    listTitle: "Gold and Cattle in the Kimberley",
    art: "Russian Jack statue",
    maker: "C. P. Somers; bronze",
    place: "Memorial Park, Great Northern Highway, Halls Creek",
    made: "Unveiled 11 Aug 1979",
    years: "1885 to 1904",
    lat: -18.225033,
    lon: 127.666928,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Russian Jack (Monument Australia)", url: "https://www.monumentaustralia.org/themes/people/settlement/display/60572-russian-jack" }
    ]
  },
  {
    id: "16",
    chapter: 16,
    marker: "16",
    title: "Kalgoorlie and the Rush of 1892–93",
    listTitle: "Kalgoorlie and the Rush of 1892–93",
    art: "Paddy Hannan statue and fountain",
    maker: "Original by John McLeod (1929); replica erected 12 Feb 1981",
    place: "Wilson and Hannan Streets, Kalgoorlie",
    made: "Original 1929; replica 1981",
    years: "1892 to 1893",
    lat: -30.748889,
    lon: 121.470278,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Paddy Hannan (Monument Australia)", url: "https://www.monumentaustralia.org/themes/people/industry/display/60641-paddy-hannan" }
    ]
  },
  {
    id: "17",
    chapter: 17,
    marker: "17",
    title: "Water for the Goldfields, 1896–1903",
    listTitle: "Water for the Goldfields",
    art: "C. Y. O’Connor Memorial",
    maker: "Pietro Giacomo Porcelli; bronze",
    place: "1 Cliff Street, Victoria Square, Fremantle",
    made: "Unveiled 23 Jun 1911",
    years: "1896 to 1903",
    lat: -32.053889,
    lon: 115.741667,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "C. Y. O’Connor Memorial (WA Public Art Inventory)", url: "https://www.wapublicartinventory.com/inventory/cyoconnormemorial" }
    ]
  },
  {
    id: "18",
    chapter: 18,
    marker: "18",
    title: "The Wheatbelt: Horses, Railways and Wheat, 1897–1910s",
    listTitle: "The Wheatbelt: Horses, Railways and Wheat",
    art: "Bronze Horse At Work",
    maker: "Robert Hitchcock; bronze",
    place: "Pioneer Park, Great Eastern Highway, Merredin",
    made: "Unveiled 10 Nov 2001",
    years: "1897 to 1910s",
    lat: -31.483194,
    lon: 118.279325,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Bronze Horse At Work (Monument Australia)", url: "https://www.monumentaustralia.org/themes/culture/animals/display/98983-bronze-horse-at-work-" }
    ]
  },
  {
    id: "19",
    chapter: 19,
    marker: "19",
    title: "Albany, 1914: The Ships Leave",
    listTitle: "Albany, 1914: The Ships Leave",
    art: "Desert Mounted Corps Memorial",
    maker: "Original by C. Web Gilbert, Paul Montford and Sir Bertram Mackennal; recast copy",
    place: "Mount Clarence, Apex Drive, Albany",
    made: "Original 1932; copy unveiled 11 Oct 1964",
    years: "1914 to 1918, and the memorial’s journey to 1964",
    lat: -35.0251347,
    lon: 117.8951900,
    approximate: true,
    approxNote: "The pin is at the named memorial on OpenStreetMap.",
    links: [
      { label: "Desert Mounted Corps Memorial (inHerit)", url: "https://inherit.dplh.wa.gov.au/Public/Inventory/Details/0ff3c78d-446e-44dd-89d2-45dd81a698cd" }
    ]
  },
  {
    id: "20",
    chapter: 20,
    marker: "20",
    title: "Coolup, 1915–1918: The Baker Boys and Sister Ethel McKay",
    listTitle: "Coolup, 1915–1918",
    art: "Coolup Anzac Memorial Mural",
    maker: "Jacob ‘Shakey’ Butler; aerosol, black and white, about 16 m by 5 m",
    place: "Coolup Community Hall, Murray Street, Coolup",
    made: "Apr 2023",
    years: "1915 to 1918, wall painted 2023",
    lat: -32.7395105,
    lon: 115.8768921,
    approximate: true,
    approxNote: "The pin is on Murray Street, not the hall door.",
    links: [
      { label: "Coolup Anzac history memorialised (Farm Weekly)", url: "https://www.farmweekly.com.au/story/8174868/coolup-anzac-history-memorialised/" },
      { label: "New Coolup mural depicts stories of local Anzac legends (Mandurah Mail)", url: "https://www.mandurahmail.com.au/story/8161602/new-coolup-mural-depicts-stories-of-local-anzac-legends/" }
    ]
  },
  {
    id: "21",
    chapter: 21,
    marker: "21",
    title: "Harvey’s Water, 1916–1932",
    listTitle: "Harvey’s Water",
    art: "Harvey Mainstreet Murals",
    maker: "Anthea Ward; acrylic with some mosaic",
    place: "Uduc Road, Harvey",
    made: "2010",
    years: "1916 to 1932",
    lat: -33.0790566,
    lon: 115.8880419,
    approximate: true,
    approxNote: "The pin is on Uduc Road, not a mural wall.",
    links: [
      { label: "Harvey Mainstreet Murals (Harvey Region)", url: "https://harveyregion.com.au/blog/operator/harvey-mainstreet-murals/" }
    ]
  },
  {
    id: "22",
    chapter: 22,
    marker: "22",
    title: "Group Settlers, 1921–1930s",
    listTitle: "Group Settlers",
    art: "Group Settlement Murals (The Old Settlement)",
    maker: "Jacob ‘Shakey’ Butler; aerosol and brush",
    place: "The Old Settlement, 69 Bussell Highway, Margaret River",
    made: "Unveiled Oct 2021",
    years: "1921 to 1930s",
    lat: -33.9511543,
    lon: 115.0738069,
    approximate: true,
    approxNote: "The pin is on Bussell Highway, not number 69.",
    links: [
      { label: "A salute to hard times at Margaret River’s Old Settlement (Augusta-Margaret River Times)", url: "https://www.amrtimes.com.au/news/augusta-margaret-river-times/a-salute-to-hard-times-at-margaret-rivers-old-settlement-ng-b882010917z" },
      { label: "Group Settlement mural (WA Public Art Inventory)", url: "https://www.wapublicartinventory.com/inventory/art-inventory-group-settlement-shakey" },
      { label: "Margaret River and Districts Historical Society", url: "https://mrdhs.com.au" }
    ]
  },
  {
    id: "23",
    chapter: 23,
    marker: "23",
    title: "Marrinup, 1943–1946: The No. 16 POW Camp",
    listTitle: "Marrinup: The No. 16 POW Camp",
    art: "Interpretive signs, Marrinup No. 16 POW Camp",
    maker: "Department of Environment and Conservation (now DBCA)",
    place: "Grey Road, Marrinup, 4 km north-west of Dwellingup",
    made: "Early 21st century (exact year not recorded)",
    years: "Aug 1943 to Sep 1946",
    lat: -32.69387279,
    lon: 116.02692246,
    approximate: true,
    approxNote: "The pin is on the camp trail, not a single sign.",
    links: [
      { label: "Marrinup No. 16 POW Camp (inHerit, place 03103)", url: "https://inherit.dplh.wa.gov.au/public/inventory/printsinglerecord/a8a772cd-f390-420a-9e04-3e5730701cf7" },
      { label: "Marrinup POW Camp Trail (Trails WA)", url: "https://trailswa.com.au/trails/trail/marrinup-pow-camp-trail" },
      { label: "Marrinup POW Camp (Dwellingup)", url: "https://dwellingup.destinationmurray.com.au/culture-history/our-stories/marrinup-pow-camp/" },
      { label: "Marrinup bushwalking trails (Dwellingup)", url: "https://dwellingup.destinationmurray.com.au/explore-our-region/marrinup/bushwalking-trails/" },
      { label: "Official photograph of prisoners at the camp, 29 July 1944 (Australian War Memorial)", url: "https://www.awm.gov.au/collection/C349057" },
      { label: "Wartime internee, alien and POW records held in Perth (National Archives of Australia)", url: "https://www.naa.gov.au/help-your-research/fact-sheets/wartime-internee-alien-and-pow-records-held-perth" }
    ]
  },
  {
    id: "24",
    chapter: 24,
    marker: "24",
    title: "New Arrivals: Post-War Migrants, 1945 to the 1960s",
    listTitle: "New Arrivals: Post-War Migrants",
    art: "Welcome Walls",
    maker: "WA Museum (individual makers not named)",
    place: "Victoria Quay, Fremantle (and Albany)",
    made: "Names added 2004 to 2010",
    years: "1945 to 1960s",
    lat: -32.0547317,
    lon: 115.7392077,
    approximate: true,
    approxNote: "The pin is at the Western Australian Maritime Museum, not the walls themselves. The Albany Welcome Walls are at the Museum of the Great Southern, near chapters 1 and 2, and are not given their own pin.",
    links: [
      { label: "Welcome Walls, Western Australian Museum", url: "https://visit.museum.wa.gov.au/maritime/welcome-walls" }
    ]
  },
  {
    id: "25",
    chapter: 25,
    marker: "25",
    title: "Dampier and the Iron-Ore Towns, 1960s–1979",
    listTitle: "Dampier and the Iron-Ore Towns",
    art: "Red Dog Statue",
    maker: "Meri Forrest; bronze",
    place: "Central Avenue, Dampier",
    made: "1980",
    years: "1960s to 1979",
    lat: -20.664156,
    lon: 116.717517,
    approximate: true,
    approxNote: "Monument Australia marks this GPS as approximate.",
    links: [
      { label: "Red Dog (Monument Australia)", url: "https://www.monumentaustralia.org/themes/culture/animals/display/60364-red-dog" },
      { label: "Red Dog statue (WA Public Art Inventory)", url: "https://www.wapublicartinventory.com/inventory/reddogstatue" }
    ]
  }
];
