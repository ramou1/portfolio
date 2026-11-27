import type { Copy } from "@/i18n/copy";
import { Project } from "@/models/Project";

const c = (pt: string, en: string): Copy => ({ pt, en });

export const projects: Project[] = [
  {
    id: "scuderia-varga",
    title: c("Scuderia Varga", "Scuderia Varga"),
    images: ["/images/projects/scuderia01.png"],
    altText: c(
      "Site da Scuderia Varga, centro automotivo premium do Grupo VS",
      "Scuderia Varga website, a premium automotive center from Grupo VS"
    ),
    category: "web",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description: c(
      "Site institucional da Scuderia Varga, centro automotivo premium do Grupo VS, com mais de 25 anos no Vale do Paraíba. Apresenta serviços, marcas como BMW, Mercedes-Benz, Porsche e Volvo, diferenciais e as unidades de São José dos Campos e Caraguatatuba.",
      "Institutional website for Scuderia Varga, a premium automotive center from Grupo VS with more than 25 years in Vale do Paraíba. It presents services, brands such as BMW, Mercedes-Benz, Porsche and Volvo, differentiators and the São José dos Campos and Caraguatatuba locations."
    ),
    externalLink: "https://scuderiavarga.com.br",
    repoLink: "https://github.com/ramou1/scuderia-varga",
    ariaLabel: c("Visitar o site da Scuderia Varga", "Visit the Scuderia Varga website"),
    showSlide: false,
  },
  {
    id: "lavanderia-cop30",
    title: c("Lavanderia COP30", "Lavanderia COP30"),
    images: ["/images/projects/lavanderia01.png"],
    altText: c(
      "Site da Lavanderia COP 30, lavanderia self-service no Grand Sky Urbanova",
      "Lavanderia COP 30 website, a self-service laundry at Grand Sky Urbanova"
    ),
    category: "web",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description: c(
      "Site institucional da Lavanderia COP 30, lavanderia self-service no térreo do Grand Sky Urbanova, em São José dos Campos. Reúne serviços de lavagem e secagem, máquinas P, G e GG, produtos, mapa e contato por WhatsApp.",
      "Institutional website for Lavanderia COP 30, a self-service laundry on the ground floor of Grand Sky Urbanova in São José dos Campos. It covers washing and drying, P, G and GG machines, products, a map and WhatsApp contact."
    ),
    externalLink: "https://lavanderiacop30.com.br",
    repoLink: "https://github.com/ramou1/lavanderiacop30",
    ariaLabel: c("Visitar o site da Lavanderia COP 30", "Visit the Lavanderia COP 30 website"),
    showSlide: false,
  },
  {
    id: "commish",
    title: c("Commish", "Commish"),
    images: ["/images/projects/commish01.png"],
    altText: c(
      "Página inicial do Commish, plataforma de gestão e antecipação de comissões",
      "Commish homepage, a commission management and advance platform"
    ),
    category: "web",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Shadcn"],
    description: c(
      "Commish é uma plataforma B2B2C de gestão e antecipação de comissões para vendedores, empresas e fundos no Brasil e na América Latina. A interface reúne planos, dashboard e o fluxo para acompanhar recebimentos.",
      "Commish is a B2B2C platform for managing and advancing commissions for sellers, companies and funds in Brazil and Latin America. The interface brings together plans, a dashboard and the flow for tracking payouts."
    ),
    externalLink: "https://commish-project.vercel.app",
    repoLink: "https://github.com/ramou1/commish",
    ariaLabel: c("Visitar a plataforma do Commish", "Visit the Commish platform"),
    showSlide: false,
  },
  {
    id: "impar",
    title: c("Impar Climatização", "Impar Climatização"),
    images: ["/images/projects/impar01.png"],
    altText: c(
      "Site da Impar Climatização e Sistemas, com projetos de climatização, ventilação e exaustão",
      "Impar Climatização e Sistemas website, with air-conditioning, ventilation and exhaust projects"
    ),
    category: "web",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    description: c(
      "Site institucional da Impar Climatização e Sistemas, em São José, Santa Catarina. Apresenta instalações de ar-condicionado central, ventilação, exaustão, obras realizadas e canais de contato.",
      "Institutional website for Impar Climatização e Sistemas, in São José, Santa Catarina. It presents central air-conditioning, ventilation and exhaust installations, completed projects and contact channels."
    ),
    externalLink: "https://imparsistemas.com",
    repoLink: "https://github.com/ramou1/impar-site",
    ariaLabel: c("Visitar o site da Impar", "Visit the Impar website"),
    showSlide: false,
  },
  {
    id: "task-track",
    title: c("TaskTrack", "TaskTrack"),
    images: ["/images/projects/tasktrack01.png", "/images/projects/tasktrack02.png", "/images/projects/tasktrack03.png"],
    altText: c(
      "Tela de entrada do TaskTrack, sistema de tarefas da equipe",
      "TaskTrack sign-in screen, a team task system"
    ),
    category: "web",
    tools: ["Angular", "TypeScript", "Nebular", "RxJS"],
    description: c(
      "TaskTrack é um sistema web em Angular 18 para organizar quadros, usuários e tarefas. A interface usa Nebular, com tema claro e escuro, lista e visão em colunas, filtros e modais. Os dados são simulados, então o fluxo completo funciona sem backend.",
      "TaskTrack is an Angular 18 web system for organizing boards, users and tasks. The interface uses Nebular, with light and dark themes, a list and a column view, filters and modals. Data is mocked, so the full flow works without a backend."
    ),
    externalLink: "https://task-track-angular.vercel.app",
    repoLink: "https://github.com/ramou1/task-track-angular",
    ariaLabel: c("Visitar o TaskTrack", "Visit TaskTrack"),
    showSlide: false,
  },
  {
    id: "song-review",
    title: c("Song Review", "Song Review"),
    images: ["/images/projects/songreview01.png", "/images/projects/songreview02.png", "/images/projects/songreview03.png"],
    altText: c(
      "Tela inicial do Song Review, app para avaliar álbuns e músicas",
      "Song Review home screen, an app for rating albums and songs"
    ),
    category: "mobile",
    tools: ["Flutter", "Dart"],
    description: c(
      "App em Flutter para avaliar e compartilhar álbuns e músicas, com atenção às faixas que não viraram single. O catálogo de demonstração vem da iTunes Search API, com capas oficiais, notas e prévia de compartilhamento.",
      "Flutter app for rating and sharing albums and songs, with attention to tracks that never became singles. The demo catalog comes from the iTunes Search API, with official artwork, ratings and a share preview."
    ),
    externalLink: null,
    repoLink: "https://github.com/ramou1/song-review",
    ariaLabel: c("Ver o repositório do Song Review", "View the Song Review repository"),
    showSlide: false,
  },
  {
    id: "nutribot",
    title: c("NutriBot", "NutriBot"),
    images: ["/images/projects/nutribot01.mov", "/images/projects/nutribot02.png", "/images/projects/nutribot03.png", "/images/projects/nutribot04.png"],
    altText: c(
      "Interface do NutriBot mostrando os assistentes NutriBot e ChefBot para recomendações nutricionais e de restaurantes",
      "NutriBot interface showing the NutriBot and ChefBot assistants for nutrition and restaurant recommendations"
    ),
    category: "web",
    tools: ["Next.js", "OpenAI", "TypeScript", "Tailwind CSS"],
    description: c(
      "NutriBot é uma plataforma que oferece dois assistentes inteligentes (NutriBot e ChefBot), desenvolvida durante o hackathon da empresa Brendi. O NutriBot auxilia clientes a encontrarem opções alimentares adequadas às suas necessidades específicas, enquanto o ChefBot ajuda usuários a encontrarem restaurantes e pratos que atendam às suas necessidades alimentares.",
      "NutriBot is a platform with two intelligent assistants, NutriBot and ChefBot, built during Brendi's hackathon. NutriBot helps people find food options that fit their needs, while ChefBot helps them find restaurants and dishes that match their diet."
    ),
    externalLink: "https://nutribot0.vercel.app",
    repoLink: "https://github.com/ramou1/nutribot",
    ariaLabel: c("Visitar o site do NutriBot", "Visit the NutriBot website"),
    showSlide: false,
  },
  {
    id: "dj-laud",
    title: c("DJ Laud", "DJ Laud"),
    images: ["/images/projects/laud01.mp4"],
    altText: c(
      "Site do DJ Laud de Hardtechno, Hardstyle e Trance, mostrando informações sobre próximos shows.",
      "DJ Laud website for Hardtechno, Hardstyle and Trance, with information about upcoming shows."
    ),
    slideImage: "/images/slide02.png",
    category: "web",
    tools: ["Wix", "HTML", "CSS", "Javascript"],
    description: c(
      "Site para o DJ Laud, apresentando informações sobre próximos eventos, vídeos de shows e redes sociais.",
      "Website for DJ Laud, with upcoming events, show videos and social links."
    ),
    externalLink: "https://laud.live",
    ariaLabel: c("Visitar o site da Laud Live", "Visit the Laud Live website"),
    showSlide: true,
  },
  {
    id: "terapeuta-bele",
    title: c("Terapeuta Bele", "Terapeuta Bele"),
    images: ["/images/portfolio01.png"],
    altText: c(
      "Site da Terapeuta Bele, mostrando informações sobre terapias e agendamentos",
      "Terapeuta Bele website, with information about therapies and bookings"
    ),
    slideImage: "/images/slide01.png",
    category: "web",
    tools: ["Wix", "HTML", "CSS", "Javascript"],
    description: c(
      "Site profissional para a terapeuta Bele, com informações sobre serviços, blog e agendamento de consultas.",
      "Professional website for therapist Bele, with services, a blog and appointment booking."
    ),
    externalLink: "https://terapeutabele.com.br",
    ariaLabel: c("Visitar o site da Terapeuta Bele", "Visit the Terapeuta Bele website"),
    showSlide: true,
  },
  {
    id: "rca",
    title: c("RCA Contabilidade", "RCA Contabilidade"),
    images: ["/images/projects/rca01.png"],
    altText: c(
      "Site da RCA Contabilidade, mostrando informações sobre serviços contábeis",
      "RCA Contabilidade website, with information about accounting services"
    ),
    category: "web",
    tools: ["Wix", "HTML", "CSS", "Javascript"],
    description: c(
      "Site para a empresa de contabilidade RCA Contabilidade, apresentando serviços, blog e informações de contato.",
      "Website for RCA Contabilidade, presenting services, a blog and contact information."
    ),
    externalLink: "https://rcacontabilidade.com",
    ariaLabel: c("Visitar o site da RCA", "Visit the RCA website"),
    showSlide: false,
  },
  {
    id: "miraggio-villa-branca",
    title: c("Miraggio Villa Branca", "Miraggio Villa Branca"),
    images: ["/images/projects/miraggio.mp4"],
    altText: c(
      "Landing page do Miraggio Villa Branca, mostrando informações sobre o local.",
      "Miraggio Villa Branca landing page, with information about the development."
    ),
    category: "web",
    tools: ["Wordpress", "Elementor", "HTML", "CSS", "Javascript"],
    description: c(
      "Landing page para o empreendimento Miraggio Villa Branca da construtora Marcondes Cesar na cidade de Jacareí, apresentando formulário de contato, informações relevantes sobre a localização e infraestrutura.",
      "Landing page for Miraggio Villa Branca, a Marcondes Cesar development in Jacareí, with a contact form and information about the location and infrastructure."
    ),
    externalLink: "https://miraggio.marcondescesar.com.br",
    ariaLabel: c("Visitar o landing do Miraggio", "Visit the Miraggio landing page"),
    showSlide: false,
  },
  {
    id: "hostelzim",
    title: c("Hostely", "Hostely"),
    images: ["/images/projects/hostely01.png", "/images/projects/hostely02.png", "/images/projects/hostely03.png"],
    altText: c(
      "Página inicial do Hostely, plataforma para gerenciar uma rede de hostels",
      "Hostely homepage, a platform for managing a hostel network"
    ),
    category: "web",
    tools: ["React", "Chakra UI", "Chart.js", "Framer Motion"],
    description: c(
      "Hostely é uma plataforma web para administrar de um hostel a uma rede inteira. O painel acompanha ocupação e reservas, e permite cadastrar quartos, hóspedes, armários e aluguéis, com português e inglês e tema claro ou escuro. Os dados ficam no navegador, para demonstração.",
      "Hostely is a web platform for running one hostel or a whole network. The dashboard tracks occupancy and bookings, and it lets you register rooms, guests, lockers and rentals, in Portuguese and English, with a light or dark theme. Data stays in the browser for the demo."
    ),
    externalLink: null,
    repoLink: "https://github.com/ramou1/hostel-system",
    ariaLabel: c("Ver o repositório do Hostely", "View the Hostely repository"),
    showSlide: true,
  },
  {
    id: "music-chords",
    title: c("Music Chords", "Music Chords"),
    images: ["/images/portfolio03.png"],
    altText: c(
      "Interface do aplicativo Music Chords mostrando uma lista de acordes e formulário de criação de acorde",
      "Music Chords app interface showing a chord list and a form to create a chord"
    ),
    category: "mobile",
    tools: ["Ionic", "Typescript"],
    description: c(
      "Aplicativo para salvar acordes de músicas.",
      "App for saving song chords."
    ),
    externalLink: null,
    repoLink: "https://github.com/ramou1/music-chords-app",
    ariaLabel: c("Ver detalhes do Music Chords", "View Music Chords details"),
    showSlide: false,
  },
  {
    id: "purificatta2",
    title: c("Purificatta", "Purificatta"),
    images: ["/images/portfolio07.png"],
    altText: c(
      "Interface do aplicativo Purificatta exibindo gerenciamento de assinaturas de purificadores de água",
      "Purificatta app interface showing water-purifier subscription management"
    ),
    category: "mobile",
    tools: ["Ionic", "Typescript", "SASS", "Firebase"],
    description: c(
      "Aplicativo para clientes da Purificatta, permitindo gerenciamento de planos e acompanhamento de serviços.",
      "App for Purificatta customers, for managing plans and following services."
    ),
    externalLink: "https://play.google.com/store/apps/details?id=br.com.purificatta.app",
    ariaLabel: c("Ver detalhes do Purificatta", "View Purificatta details"),
    showSlide: false,
  },
  {
    id: "purificatta-adesao2",
    title: c("Purificatta Adesão", "Purificatta Sign-up"),
    images: ["/images/portfolio08.png"],
    altText: c(
      "Interface do aplicativo Purificatta Adesão exibindo opções de assinatura para purificadores de água",
      "Purificatta sign-up app interface showing subscription options for water purifiers"
    ),
    category: "mobile",
    tools: ["Ionic", "Typescript", "SASS", "Firebase"],
    description: c(
      "Aplicativo para adesão e gerenciamento de planos da Purificatta, facilitando a assinatura e suporte.",
      "App for joining and managing Purificatta plans, making subscription and support easier."
    ),
    externalLink: "https://play.google.com/store/apps/details?id=br.com.purificatta.adesao",
    ariaLabel: c("Ver detalhes do Purificatta Adesão", "View Purificatta Sign-up details"),
    showSlide: false,
  },
];

export const participations: Project[] = [
  {
    id: "fica-na-regua",
    title: c("Fica na Régua", "Fica na Régua"),
    images: ["/images/projects/fica-na-regua01.mp4"],
    altText: c(
      "Interface do projeto Fica na Régua mostrando um campo de busca e uma lista de barbearias mais próximas.",
      "Fica na Régua interface showing a search field and a list of nearby barbershops."
    ),
    slideImage: "/images/projects/slider-ficanaregua.png",
    category: "web",
    tools: ["React", "NextJS", "Tailwind", "Typescript"],
    description: c(
      "Sistema de busca de barbearias e agendamento de horários, desenvolvido em equipe de três pessoas. Todo o frontend foi desenvolvido por mim, utilizando React v19.0.0, NextJS v15.2.1, Tailwind v4 e Typescript. O sistema permite que o usuário busque barbearias próximas a sua localização e agende horários.",
      "Barbershop search and booking system, built with a team of three. I developed the whole frontend with React 19, Next.js 15, Tailwind 4 and TypeScript. People can find barbershops near their location and book a time."
    ),
    externalLink: "https://ficanaregua.vercel.app",
    ariaLabel: c("Ver detalhes do Fica na Régua", "View Fica na Régua details"),
    showSlide: true,
  },
  {
    id: "meelnutri",
    title: c("MeelNutri", "MeelNutri"),
    images: ["/images/projects/meelnutri01.jpg"],
    altText: c(
      "Interface do aplicativo MeelNutri mostrando planos alimentares e acompanhamento nutricional",
      "MeelNutri app interface showing meal plans and nutrition tracking"
    ),
    category: "mobile",
    tools: ["Ionic", "Typescript", "SASS", "Firebase"],
    description: c(
      "Aplicativo para acompanhamento nutricional, criação de planos alimentares e monitoramento de refeições.",
      "App for nutrition tracking, meal-plan creation and monitoring meals."
    ),
    externalLink: "https://play.google.com/store/apps/details?id=br.com.meelnutri",
    ariaLabel: c("Ver detalhes do MeelNutri", "View MeelNutri details"),
    showSlide: false,
  },
  {
    id: "funcorsan",
    title: c("Funcorsan", "Funcorsan"),
    images: ["/images/portfolio05.png"],
    altText: c(
      "Interface do aplicativo Funcorsan exibindo serviços e informações para associados",
      "Funcorsan app interface showing services and information for members"
    ),
    category: "mobile",
    tools: ["Ionic", "Angular", "Typescript", "SASS", "Firebase"],
    description: c(
      "Aplicativo para associados da Funcorsan, oferecendo acesso a serviços, documentos e informações.",
      "App for Funcorsan members, with access to services, documents and information."
    ),
    externalLink: "https://play.google.com/store/apps/details?id=br.com.funcorsan",
    ariaLabel: c("Ver detalhes do Funcorsan", "View Funcorsan details"),
    showSlide: false,
  },
  {
    id: "laudelina2",
    title: c("Laudelina", "Laudelina"),
    images: ["/images/portfolio06.png"],
    altText: c(
      "Interface do aplicativo Laudelina exibindo informações e suporte para trabalhadoras domésticas",
      "Laudelina app interface showing information and support for domestic workers"
    ),
    category: "mobile",
    tools: ["Ionic", "Typescript", "SASS", "Firebase"],
    description: c(
      "Aplicativo voltado para trabalhadoras domésticas, oferecendo informações sobre direitos, cálculos de salários e rescisões, benefícios, pesquisa de órgãos e sindicatos da cidade e conexão com outras empregadas domésticas nas proximidades.",
      "App for domestic workers, with information about rights, salary and severance calculations, benefits, local agencies and unions, and a way to connect with other workers nearby."
    ),
    externalLink: "https://play.google.com/store/apps/details?id=br.org.laudelina",
    ariaLabel: c("Ver detalhes do Laudelina", "View Laudelina details"),
    showSlide: false,
  },
];

export const arts: Project[] = [
  {
    id: "lands",
    title: c("Tipos de Terrenos", "Land types"),
    images: ["/images/projects/terrenos01.png", "/images/projects/terrenos02.png", "/images/projects/terrenos03.png", "/images/projects/terrenos04.png", "/images/projects/terrenos05.png"],
    altText: c("Tipos de terrenos para jogos", "Game land types"),
    category: "design",
    tools: ["Animate", "Photoshop"],
    description: c(
      "Estudo sobre diferentes terrenos para jogos criados no Adobe Animate e Adobe Photoshop, para o curso de Programação de Jogos Digitais.",
      "Study of different game terrains created in Adobe Animate and Adobe Photoshop for the Digital Game Programming course."
    ),
    externalLink: "https://www.behance.net/gallery/61701671/TerrenosLands",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
  {
    id: "design-personagens",
    title: c("Design de Personagens", "Character design"),
    images: ["/images/projects/personagens01.png", "/images/projects/personagens02.png", "/images/projects/personagens03.png", "/images/projects/personagens04.png", "/images/projects/personagens05.png", "/images/projects/personagens06.png", "/images/projects/personagens07.png", "/images/projects/personagens08.png"],
    altText: c("Design de personagens infantis", "Character design for a children's project"),
    category: "design",
    tools: ["Illustrator", "Photoshop"],
    description: c(
      "Desenhos vetorizados de monstrinhos infantis utilizados no meu trabalho de graduação do curso de Programação de Jogos Digitais.",
      "Vector drawings of children's monsters used in my graduation project for the Digital Game Programming course."
    ),
    externalLink: "https://www.behance.net/gallery/47743513/Design-de-Personagens",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
  {
    id: "catalogo",
    title: c("Catálogo de Animais", "Animal catalogue"),
    images: ["/images/projects/animais01.png", "/images/projects/animais02.png", "/images/projects/animais03.png", "/images/projects/animais04.png"],
    altText: c("Catálogo ilustrado de animais", "Illustrated animal catalogue"),
    category: "design",
    tools: ["Illustrator", "Photoshop"],
    description: c(
      "Coleção de ilustrações de animais acompanhadas por lettering artístico.",
      "Collection of animal illustrations paired with artistic lettering."
    ),
    externalLink: "https://www.behance.net/gallery/121457211/animals-catalogue",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
  {
    id: "jogo-da-memoria",
    title: c("Jogo da Memória - Frutas", "Memory game - Fruit"),
    images: ["/images/projects/jogo-memoria.png"],
    altText: c("Ícones de frutas para um jogo da memória", "Fruit icons for a memory game"),
    category: "design",
    tools: ["Illustrator", "Photoshop"],
    description: c(
      "Ícones de frutas criados no Photoshop e Illustrator para um jogo da memória infantil desenvolvido no curso de Programação de Jogos Digitais, em 2013.",
      "Fruit icons created in Photoshop and Illustrator for a children's memory game made in the Digital Game Programming course in 2013."
    ),
    externalLink: "https://www.behance.net/gallery/50276623/Jogo-da-Memoria-Frutas",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
  {
    id: "vetorizacao",
    title: c("Vetorização de Desenhos", "Drawing vectorization"),
    images: ["/images/projects/vetorizacao01.png", "/images/projects/vetorizacao02.png", "/images/projects/vetorizacao03.png"],
    altText: c("Desenhos vetorizados de personagens", "Vectorized character drawings"),
    category: "design",
    tools: ["Illustrator", "Photoshop"],
    description: c(
      "Desenhos vetorizados de personagens feitos a partir de desenhos à mão de alguns amigos e também alguns desenhos meus.",
      "Vector character drawings made from friends' sketches and some of my own drawings."
    ),
    externalLink: "https://www.behance.net/gallery/98439717/Vetorizacao-de-Desenhos",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
  {
    id: "desenvolveu-tech",
    title: c("Redes Sociais - desenvolveuTECH", "Social media - desenvolveuTECH"),
    images: ["/images/projects/desenvolveu01.png", "/images/projects/desenvolveu02.png", "/images/projects/desenvolveu03.png"],
    altText: c("Artes para as redes da desenvolveuTECH", "Social artwork for desenvolveuTECH"),
    category: "design",
    tools: ["Illustrator", "Photoshop"],
    description: c(
      "Artes desenvolvidas para as redes sociais da empresa desenvolveuTECH.",
      "Artwork made for desenvolveuTECH's social media."
    ),
    externalLink: "https://www.behance.net/gallery/101824099/Artes-Redes-Sociais-desenvolveu-TECH",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
  {
    id: "m-de-moveis",
    title: c("Redes Sociais - M de Móveis", "Social media - M de Móveis"),
    images: ["/images/projects/m-de-moveis01.png", "/images/projects/m-de-moveis02.png", "/images/projects/m-de-moveis03.png"],
    altText: c("Artes para as redes da M de Móveis", "Social artwork for M de Móveis"),
    category: "design",
    tools: ["Illustrator", "Photoshop"],
    description: c(
      "Artes desenvolvidas para as redes sociais da empresa M de Móveis.",
      "Artwork made for M de Móveis' social media."
    ),
    externalLink: "https://www.behance.net/gallery/101826925/Artes-Redes-Sociais-M-de-Moveis",
    ariaLabel: c("Ver detalhes", "View details"),
    showSlide: false,
  },
];

const findProject = (id: string) => {
  const project = projects.find((item) => item.id === id);
  if (!project) {
    throw new Error(`Project not found: ${id}`);
  }
  return project;
};

export const featuredProjects: Project[] = [
  findProject("scuderia-varga"),
  findProject("lavanderia-cop30"),
  findProject("impar"),
  findProject("nutribot"),
  findProject("dj-laud"),
  participations[0],
];
