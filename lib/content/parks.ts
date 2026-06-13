import type { Topic } from "@/types/content";

export const parkTopics: Topic[] = [
  {
    id: "park-nairobi",
    liveType: "national-park",
    title: "Nairobi National Park",
    subtitle: "Wildlife at the doorstep of a capital city",
    location: { country: "Kenya", region: "Nairobi", coordinates: [-1.3733, 36.8569] },
    imageKeywords: ["Nairobi National Park", "lion Nairobi skyline", "rhino Kenya", "giraffe savannah Kenya"],
    segmentCount: 5,
    description:
      "Cover the park's unique location minutes from Nairobi's skyline, its history as Kenya's first national park (est. 1946), the black rhino sanctuary, lion and cheetah populations, the annual wildebeest migration into the park, walking trails, the Nairobi Safari Walk, the Animal Orphanage, conservation pressure from urban expansion, and visitor tips.",
  },
  {
    id: "park-serengeti",
    liveType: "national-park",
    title: "Serengeti National Park",
    subtitle: "Home of the Great Migration",
    location: { country: "Tanzania", region: "Mara Region", coordinates: [-2.3333, 34.8333] },
    imageKeywords: ["Serengeti plains", "wildebeest migration", "Serengeti lions", "Serengeti sunset balloon"],
    segmentCount: 6,
    description:
      "Cover the vast endless plains, the Great Migration of over 1.5 million wildebeest and 250,000 zebra, the Big Five, Maasai cultural connections, the ecosystem's grassland formation from volcanic ash, predator-prey dynamics, hot air balloon safaris, conservation challenges from poaching and climate change, and UNESCO World Heritage status.",
  },
  {
    id: "park-kruger",
    liveType: "national-park",
    title: "Kruger National Park",
    subtitle: "South Africa's flagship wildlife reserve",
    location: { country: "South Africa", region: "Limpopo/Mpumalanga", coordinates: [-23.9884, 31.5547] },
    imageKeywords: ["Kruger National Park", "African leopard", "elephant herd Kruger", "Kruger sunrise"],
    segmentCount: 5,
    description:
      "Cover the park's massive size (almost 2 million hectares), its history dating to 1898, the Big Five, anti-poaching ranger operations protecting rhinos, self-drive safari culture, diverse biomes from mopane woodland to riverine forest, the Kruger-to-Canyons biosphere reserve, and community partnerships with neighboring villages.",
  },
  {
    id: "park-okavango",
    liveType: "national-park",
    title: "Okavango Delta",
    subtitle: "The desert that floods with life",
    location: { country: "Botswana", region: "North-West District", coordinates: [-19.2833, 22.95] },
    imageKeywords: ["Okavango Delta aerial", "okavango elephants water", "mokoro canoe delta", "okavango birds"],
    segmentCount: 5,
    description:
      "Cover the unique inland delta phenomenon where the Okavango River fans out into the Kalahari Desert, the annual flood pulse from Angola's highlands, mokoro canoe safaris, dense elephant and hippo populations, predator islands during flood season, papyrus channels, birdlife including African fish eagles, and its UNESCO World Heritage status.",
  },
  {
    id: "park-bwindi",
    liveType: "national-park",
    title: "Bwindi Impenetrable Forest",
    subtitle: "Sanctuary of the mountain gorilla",
    location: { country: "Uganda", region: "South-Western Uganda", coordinates: [-1.0558, 29.6572] },
    imageKeywords: ["mountain gorilla Bwindi", "Bwindi forest canopy", "gorilla trekking Uganda", "Uganda rainforest"],
    segmentCount: 4,
    description:
      "Cover the ancient rainforest dating back over 25,000 years, its role as home to roughly half the world's remaining mountain gorillas, gorilla trekking and habituation programs, the forest's incredible biodiversity including hundreds of bird and butterfly species, community revenue-sharing conservation models, and threats from habitat pressure.",
  },
  {
    id: "park-etosha",
    liveType: "national-park",
    title: "Etosha National Park",
    subtitle: "Life around a vast salt pan",
    location: { country: "Namibia", region: "Oshikoto/Kunene", coordinates: [-18.8167, 16.3333] },
    imageKeywords: ["Etosha salt pan", "Etosha waterhole elephants", "Namibia desert wildlife", "Etosha black rhino"],
    segmentCount: 4,
    description:
      "Cover the enormous Etosha Pan visible from space, how waterholes concentrate wildlife for dramatic viewing, the park's role in black rhino conservation, ghostly white elephants dusted in pan minerals, adaptations of desert-adapted species, and night photography at floodlit waterholes.",
  },
  {
    id: "park-virunga",
    liveType: "national-park",
    title: "Virunga National Park",
    subtitle: "Africa's oldest and most biodiverse park",
    location: { country: "Democratic Republic of Congo", region: "North Kivu", coordinates: [-1.0, 29.35] },
    imageKeywords: ["Virunga volcano", "Virunga gorillas", "Nyiragongo lava lake", "Congo rainforest wildlife"],
    segmentCount: 4,
    description:
      "Cover Virunga's status as Africa's first national park (1925), its extraordinary range of habitats from glaciers to savannah to lava lakes, Mount Nyiragongo's active lava lake, mountain gorilla and okapi populations, the courageous ranger corps protecting the park amid regional conflict, and ongoing conservation and ecotourism recovery efforts.",
  },
  {
    id: "park-masai-mara",
    liveType: "national-park",
    title: "Maasai Mara National Reserve",
    subtitle: "Kenya's golden savannah",
    location: { country: "Kenya", region: "Narok County", coordinates: [-1.5, 35.1] },
    imageKeywords: ["Maasai Mara safari", "Mara river crossing", "lion pride Mara", "Maasai Mara hot air balloon"],
    segmentCount: 5,
    description:
      "Cover the reserve as the northern extension of the Serengeti ecosystem, dramatic Mara River crossings during the migration with crocodiles and predators, dense lion pride populations, Maasai community conservancies bordering the reserve, balloon safaris over golden grasslands, and the reserve's importance to Kenya's tourism economy.",
  },
  {
    id: "park-chobe",
    liveType: "national-park",
    title: "Chobe National Park",
    subtitle: "Land of giant elephant herds",
    location: { country: "Botswana", region: "Chobe District", coordinates: [-18.6, 24.9] },
    imageKeywords: ["Chobe elephants river", "Chobe river boat safari", "Botswana elephant herd", "Chobe sunset"],
    segmentCount: 4,
    description:
      "Cover Chobe's reputation for having one of Africa's largest elephant concentrations, river boat safaris along the Chobe River, dry-season congregations of buffalo, elephant and predators along the water, the park's diverse habitats from floodplains to teak forest, and Botswana's high-value low-impact tourism conservation model.",
  },
  {
    id: "park-ngorongoro",
    liveType: "national-park",
    title: "Ngorongoro Crater",
    subtitle: "The world's largest inactive volcanic caldera",
    location: { country: "Tanzania", region: "Arusha Region", coordinates: [-3.2, 35.5] },
    imageKeywords: ["Ngorongoro crater aerial", "Ngorongoro lions", "Ngorongoro flamingos", "Maasai Ngorongoro"],
    segmentCount: 4,
    description:
      "Cover the formation of the crater from a collapsed volcano roughly 2.5 million years ago, its self-contained ecosystem hosting around 25,000 large animals year-round, dense lion and one of the last populations of black rhino, Lake Magadi's flamingo flocks, Maasai pastoralist communities living within the conservation area, and its dual UNESCO listing for nature and culture.",
  },
];
