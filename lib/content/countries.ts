import type { Topic } from "@/types/content";

export const countryTopics: Topic[] = [
  {
    id: "country-kenya",
    liveType: "country",
    title: "Kenya Wildlife Tour",
    subtitle: "Cradle of the safari",
    location: { country: "Kenya", coordinates: [0.0236, 37.9062] },
    imageKeywords: ["Kenya safari landscape", "Maasai Mara wildlife", "Kenya coast Mombasa", "Mount Kenya"],
    segmentCount: 5,
    description:
      "Cover Kenya's diverse landscapes from the Maasai Mara to Mount Kenya to the Indian Ocean coast, its pioneering role in modern safari tourism, key parks (Amboseli, Tsavo, Samburu), the Maasai and Samburu cultural heritage, conservation programs like community conservancies, and Kenya's biodiversity hotspots.",
  },
  {
    id: "country-tanzania",
    liveType: "country",
    title: "Tanzania Wildlife Tour",
    subtitle: "Land of Serengeti and Kilimanjaro",
    location: { country: "Tanzania", coordinates: [-6.369, 34.8888] },
    imageKeywords: ["Tanzania Serengeti", "Kilimanjaro snow", "Zanzibar beach", "Tanzania wildlife safari"],
    segmentCount: 5,
    description:
      "Cover Tanzania's flagship parks (Serengeti, Ngorongoro, Tarangire, Selous/Nyerere), Mount Kilimanjaro as Africa's highest peak, the spice island of Zanzibar and its marine ecosystems, the Great Migration's seasonal movement through Tanzania, and conservation areas covering nearly a third of the country's land.",
  },
  {
    id: "country-south-africa",
    liveType: "country",
    title: "South Africa Wildlife Tour",
    subtitle: "From Kruger to the Cape",
    location: { country: "South Africa", coordinates: [-30.5595, 22.9375] },
    imageKeywords: ["Kruger wildlife", "Cape Town Table Mountain", "South Africa penguins", "South Africa whale"],
    segmentCount: 5,
    description:
      "Cover South Africa's biodiversity from Kruger's Big Five to the Cape Floristic Region's unique fynbos, whale watching off Hermanus, African penguin colonies near Cape Town, private game reserves and rewilding projects, and the country's leadership in rhino conservation.",
  },
  {
    id: "country-botswana",
    liveType: "country",
    title: "Botswana Wildlife Tour",
    subtitle: "A model for conservation tourism",
    location: { country: "Botswana", coordinates: [-22.3285, 24.6849] },
    imageKeywords: ["Botswana Okavango wildlife", "Botswana elephants", "Kalahari Botswana", "Botswana safari camp"],
    segmentCount: 4,
    description:
      "Cover Botswana's high-value, low-impact tourism model, the Okavango Delta and Chobe's elephant herds, the Central Kalahari Game Reserve, the country's strong anti-poaching record and large elephant population (the largest in Africa), and community-based natural resource management programs.",
  },
  {
    id: "country-namibia",
    liveType: "country",
    title: "Namibia Wildlife Tour",
    subtitle: "Deserts, dunes, and conservancies",
    location: { country: "Namibia", coordinates: [-22.9576, 18.4904] },
    imageKeywords: ["Namibia desert wildlife", "Sossusvlei dunes", "Namibia desert lion", "Namibia conservancy"],
    segmentCount: 4,
    description:
      "Cover Namibia's pioneering communal conservancy program covering vast areas of land, the towering dunes of Sossusvlei, desert-adapted elephants and lions, Etosha's waterhole wildlife viewing, and the world's largest free-roaming cheetah population.",
  },
  {
    id: "country-uganda",
    liveType: "country",
    title: "Uganda Wildlife Tour",
    subtitle: "The Pearl of Africa",
    location: { country: "Uganda", coordinates: [1.3733, 32.2903] },
    imageKeywords: ["Uganda gorilla trekking", "Uganda Nile falls", "Queen Elizabeth Park Uganda", "Uganda rainforest birds"],
    segmentCount: 4,
    description:
      "Cover Uganda's incredible biodiversity packed into a small area, mountain gorilla and chimpanzee trekking, the source of the Nile and Murchison Falls, Queen Elizabeth National Park's tree-climbing lions, and the country's status as a top birding destination with over 1,000 species.",
  },
  {
    id: "country-rwanda",
    liveType: "country",
    title: "Rwanda Wildlife Tour",
    subtitle: "Land of a thousand hills and gorillas",
    location: { country: "Rwanda", coordinates: [-1.9403, 29.8739] },
    imageKeywords: ["Rwanda gorilla Volcanoes", "Rwanda Akagera wildlife", "Rwanda landscape hills", "Rwanda Nyungwe forest"],
    segmentCount: 4,
    description:
      "Cover Rwanda's remarkable conservation turnaround, Volcanoes National Park's gorilla population, the reintroduction of lions and rhinos to Akagera National Park, Nyungwe Forest's chimpanzees and canopy walkway, and Rwanda's model of conservation-driven tourism revenue sharing with communities.",
  },
  {
    id: "country-zambia",
    liveType: "country",
    title: "Zambia Wildlife Tour",
    subtitle: "The real Africa",
    location: { country: "Zambia", coordinates: [-13.1339, 27.8493] },
    imageKeywords: ["Victoria Falls Zambia", "South Luangwa wildlife", "Zambia walking safari", "Zambia leopard"],
    segmentCount: 4,
    description:
      "Cover Victoria Falls as one of the natural wonders of the world, South Luangwa National Park as the birthplace of the walking safari, the Zambezi River ecosystem, leopard densities among the highest in Africa, and Zambia's growing community conservation initiatives.",
  },
];
