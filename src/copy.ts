export const languages = ['en', 'pt-BR', 'es'] as const
/** Where each language is written. The build (prerender.ts) makes one page for each. */
export const paths: Record<Language, string> = { en: '/', 'pt-BR': '/pt/', es: '/es/' }
export const languageAt = (path: string): Language => languages.find((language) => language !== 'en' && `${path}/`.startsWith(paths[language])) ?? 'en'
export const themes = ['light', 'dark'] as const

export type Language = (typeof languages)[number]
export type Theme = (typeof themes)[number]

export type Capability = { title: string; text: string; tag: string }
export type Step = { title: string; text: string }
export type Stat = { value: number; label: string }
export type ProjectId = 'capo' | 'halden' | 'bem' | 'licita' | 'halora'
export type Project = {
  id: ProjectId
  status: string
  name: string
  tagline: string
  headline: [string, string]
  description: string
  highlights: [string, string, string]
  visit: string
  source?: string
  /** What the scene shows, for who does not see it. */
  scene: string
}

export type Copy = {
  pageTitle: string
  metaDescription: string
  skipLink: string
  homeLabel: string
  primaryNavigation: string
  menu: { label: string; open: string; close: string }
  footerNavigation: string
  languageLabel: string
  languageTitles: Record<Language, string>
  switchTheme: Record<Theme, string>
  nav: { capabilities: string; approach: string; work: string; contact: string }
  heroKicker: string
  heroTitle: [string, string]
  heroPositioning: string
  startConversation: string
  howWeWork: string
  orbitTitle: string
  orbitDescription: string
  orbitLabels: [string, string, string]
  stats: [Stat, Stat, Stat]
  statsLabel: string
  capabilitiesKicker: string
  capabilitiesTitle: string
  capabilitiesIntro: string
  capabilities: [Capability, Capability, Capability, Capability]
  approachKicker: string
  approachTitle: string
  approachIntro: string
  approach: [Step, Step, Step]
  workKicker: string
  workTitle: string
  workIntro: string
  projects: [Project, Project, Project, Project, Project]
  halden: { sessions: string; live: string; rows: [string, string][]; done: string; needs: string; question: string; yes: string; no: string }
  halora: { title: string; primary: string; secondary: string; tags: [string, string]; brand: string; light: string; dark: string }
  contactKicker: string
  contactTitle: string
  contactDescription: string
  visitGithub: string
  privacy: string
  terms: string
  footerNote: string
  builtWith: string
}

export const translations: Record<Language, Copy> = {
  en: {
    pageTitle: 'Origin Labs | Brazilian software house',
    metaDescription: 'Origin Labs is a Brazilian software house building useful digital products and durable systems.',
    skipLink: 'Skip to content',
    homeLabel: 'Origin Labs home',
    primaryNavigation: 'Primary navigation',
    menu: { label: 'Menu', open: 'Open menu', close: 'Close menu' },
    footerNavigation: 'Footer navigation',
    languageLabel: 'Language',
    languageTitles: { en: 'Switch language to English', 'pt-BR': 'Switch language to Brazilian Portuguese', es: 'Switch language to Spanish' },
    switchTheme: { light: 'Switch to light theme', dark: 'Switch to dark theme' },
    nav: { capabilities: 'Capabilities', approach: 'Approach', work: 'Work', contact: 'Contact' },
    heroKicker: 'Same curiosity. Bigger possibilities.',
    heroTitle: ['Build', "what's next."],
    heroPositioning: 'A Brazilian software house building useful digital products and durable systems. Small team, senior engineering, direct communication.',
    startConversation: 'Start a conversation',
    howWeWork: 'How we work',
    orbitTitle: 'Origin Labs orbital system',
    orbitDescription: 'Connected paths orbit a central point, representing ideas becoming durable software systems.',
    orbitLabels: ['Ideas', 'Engineering', 'Real impact'],
    statsLabel: 'Origin Labs at a glance',
    stats: [
      { value: 4, label: 'Areas we build in' },
      { value: 3, label: 'Steps from idea to impact' },
      { value: 3, label: 'Products live: Capô Aberto, Halora and Bem-casado' },
    ],
    capabilitiesKicker: 'What we build',
    capabilitiesTitle: 'Capabilities',
    capabilitiesIntro: 'Four areas where a small senior team can take an idea all the way to something people use.',
    capabilities: [
      { title: 'Product engineering', text: 'Web and mobile products shaped from early decisions through reliable delivery.', tag: 'Web, mobile' },
      { title: 'AI systems', text: 'Focused AI tools built around real workflows, useful context, and measurable outcomes.', tag: 'Workflows, context' },
      { title: 'Platforms and infrastructure', text: 'Cloud foundations and internal platforms designed to stay understandable as they grow.', tag: 'Cloud, internal platforms' },
      { title: 'Data and automation', text: 'Data flows and automations that remove repetitive work and make operations clearer.', tag: 'Data flows, automation' },
    ],
    approachKicker: 'How we work',
    approachTitle: 'From idea to real impact.',
    approachIntro: 'Three habits we keep on every project, from the first call to the latest release.',
    approach: [
      { title: 'Ideas', text: 'We clarify the problem, constraints, and smallest useful outcome before choosing technology.' },
      { title: 'Engineering', text: 'We build in small, testable steps with direct communication and sound technical foundations.' },
      { title: 'Real impact', text: 'We ship, learn from use, and improve what creates practical value.' },
    ],
    workKicker: 'Selected work',
    workTitle: 'Work',
    workIntro: 'Five products, each with a face of its own.',
    projects: [
      {
        id: 'capo',
        status: 'Live',
        name: 'Capô Aberto',
        tagline: 'Vehicle history reports built to make used-car decisions clearer.',
        headline: ['Before you buy,', 'see what the car carries.'],
        description: 'Enter a license plate and get one readable report on fines, liens, theft, auctions and recalls. Each item shows its source and the date it was checked.',
        highlights: ['First preview free, no sign-up', 'Secure payment with Pix', 'Report on screen and by email'],
        visit: 'Visit Capô Aberto',
        scene: 'A Brazilian license plate is typed, and a sample report comes out below it with two points of attention: an active lien and a fine. The data are made up.',
      },
      {
        id: 'halden',
        status: 'Being built',
        name: 'Halden',
        tagline: 'One place to command the coding agents of your own computers.',
        headline: ['Your coding agents,', 'from anywhere.'],
        description: 'They work on your computer, with your projects. You follow them from your phone, and decide when they need you. The server in the middle cannot read your code.',
        highlights: ['Claude Code, Kiro, Antigravity and models on your computer', 'The whole tree of subagents in view', 'Encrypted from end to end'],
        visit: 'Meet Halden',
        scene: 'Several agents work at the same time in a tree. One stops to ask a question, the answer is given from the phone, and the work goes on to its end.',
      },
      {
        id: 'bem',
        status: 'Live',
        name: 'Bem-casado',
        tagline: 'A private photo and video wall for each wedding.',
        headline: ['Every photo of your wedding,', 'in one place.'],
        description: 'Guests scan the QR card on their table and send photos and videos in original quality from the browser, then watch everyone\'s on a live wall. Couples customize the site, moderate it and download everything at the end.',
        highlights: ['No app or account for guests', 'Access only through revocable QR invites', 'Your colors, your letters and QR cards ready to print'],
        visit: 'Visit Bem-casado',
        scene: 'The card of a wedding table with its QR code, and a phone where the photos of the guests arrive on the wall one by one. The couple is made up.',
      },
      {
        id: 'licita',
        status: 'In closed test',
        name: 'Licitação na Mão',
        tagline: 'The open public tenders that serve each company in Brazil.',
        headline: ['Government buys', 'what you sell.'],
        description: 'About 26 thousand tenders are open at the same time in the national portal. Type a word or a company number, see the right ones light up on the map, and open each one to know what they ask, how much and until when.',
        highlights: ['Search open to everyone', 'Tasks in order until the proposal', 'Deadlines in the calendar of your phone'],
        visit: 'Visit Licitação na Mão',
        scene: 'The word software is typed, points of the map of Brazil light up where it is wanted, and three of them say the value, the city and the deadline of a notice. The three notices are made up.',
      },
      {
        id: 'halora',
        status: 'Live',
        name: 'Halora',
        tagline: 'The Origin Labs open design system.',
        headline: ['One attribute,', 'another brand.'],
        description: 'Design tokens, CSS components and accessible behaviors for any stack, with light and dark themes. This page is made with it, and so is this board: change it.',
        highlights: ['Open source under the MIT license', 'No runtime dependencies', 'WCAG AA contrast checked on every build'],
        visit: 'Explore Halora',
        source: 'View on GitHub',
        scene: 'Components of Halora on a board that you can change',
      },
    ],
    halden: {
      sessions: 'Sessions',
      live: 'live',
      rows: [['Retry failed uploads', 'Asks you'], ['Read the queue', 'Working'], ['Check the tests', 'Working'], ['Check the types', 'Working']],
      done: 'Done',
      needs: 'Needs you',
      question: 'Should I save the queue on the device?',
      yes: 'Yes, save it',
      no: 'No',
    },
    halora: { title: 'Light, glass, and motion for the web.', primary: 'Publish', secondary: 'Preview', tags: ['Tokens', 'Components'], brand: 'Brand of the board', light: 'Light', dark: 'Dark' },
    contactKicker: 'Contact',
    contactTitle: 'Have something worth building?',
    contactDescription: 'Start a conversation through the Origin Labs GitHub organization.',
    visitGithub: 'Visit Origin Labs on GitHub',
    privacy: 'Privacy (coming soon)',
    terms: 'Terms (coming soon)',
    footerNote: 'Brazilian software house',
    builtWith: 'Built with Halora',
  },
  'pt-BR': {
    pageTitle: 'Origin Labs | Empresa brasileira de software',
    metaDescription: 'A Origin Labs é uma empresa brasileira de software que cria produtos digitais úteis e sistemas duradouros.',
    skipLink: 'Pular para o conteúdo',
    homeLabel: 'Início da Origin Labs',
    primaryNavigation: 'Navegação principal',
    menu: { label: 'Menu', open: 'Abrir menu', close: 'Fechar menu' },
    footerNavigation: 'Navegação do rodapé',
    languageLabel: 'Idioma',
    languageTitles: { en: 'Mudar idioma para inglês', 'pt-BR': 'Mudar idioma para português do Brasil', es: 'Mudar idioma para espanhol' },
    switchTheme: { light: 'Mudar para o tema claro', dark: 'Mudar para o tema escuro' },
    nav: { capabilities: 'Capacidades', approach: 'Abordagem', work: 'Projetos', contact: 'Contato' },
    heroKicker: 'A mesma curiosidade. Possibilidades maiores.',
    heroTitle: ['Construa', 'o que vem a seguir.'],
    heroPositioning: 'Uma empresa brasileira de software que cria produtos digitais úteis e sistemas duradouros. Time enxuto, engenharia sênior, comunicação direta.',
    startConversation: 'Inicie uma conversa',
    howWeWork: 'Como trabalhamos',
    orbitTitle: 'Sistema orbital da Origin Labs',
    orbitDescription: 'Caminhos conectados orbitam um ponto central, representando ideias que se tornam sistemas de software duradouros.',
    orbitLabels: ['Ideias', 'Engenharia', 'Impacto real'],
    statsLabel: 'Origin Labs em resumo',
    stats: [
      { value: 4, label: 'Áreas em que construímos' },
      { value: 3, label: 'Etapas da ideia ao impacto' },
      { value: 3, label: 'Produtos no ar: Capô Aberto, Halora e Bem-casado' },
    ],
    capabilitiesKicker: 'O que construímos',
    capabilitiesTitle: 'Capacidades',
    capabilitiesIntro: 'Quatro áreas em que um time enxuto e sênior leva uma ideia até algo que as pessoas realmente usam.',
    capabilities: [
      { title: 'Engenharia de produtos', text: 'Produtos web e móveis desenvolvidos desde as primeiras decisões até uma entrega confiável.', tag: 'Web, mobile' },
      { title: 'Sistemas de IA', text: 'Ferramentas de IA focadas em fluxos de trabalho reais, contexto útil e resultados mensuráveis.', tag: 'Fluxos, contexto' },
      { title: 'Plataformas e infraestrutura', text: 'Bases em nuvem e plataformas internas projetadas para permanecer compreensíveis enquanto crescem.', tag: 'Nuvem, plataformas internas' },
      { title: 'Dados e automação', text: 'Fluxos de dados e automações que eliminam trabalho repetitivo e tornam as operações mais claras.', tag: 'Fluxos de dados, automação' },
    ],
    approachKicker: 'Como trabalhamos',
    approachTitle: 'Da ideia ao impacto real.',
    approachIntro: 'Três hábitos que mantemos em todo projeto, da primeira conversa à última versão.',
    approach: [
      { title: 'Ideias', text: 'Esclarecemos o problema, as restrições e o menor resultado útil antes de escolher a tecnologia.' },
      { title: 'Engenharia', text: 'Construímos em etapas pequenas e testáveis, com comunicação direta e bases técnicas sólidas.' },
      { title: 'Impacto real', text: 'Entregamos, aprendemos com o uso e melhoramos o que gera valor prático.' },
    ],
    workKicker: 'Projetos selecionados',
    workTitle: 'Projetos',
    workIntro: 'Cinco produtos, cada um com a sua cara.',
    projects: [
      {
        id: 'capo',
        status: 'No ar',
        name: 'Capô Aberto',
        tagline: 'Relatórios de histórico veicular criados para tornar mais claras as decisões sobre carros usados.',
        headline: ['Antes de comprar,', 'confira o que o veículo carrega.'],
        description: 'Informe a placa e receba um relatório legível sobre multas, gravames, roubo e furto, leilão e recall. Cada item mostra a fonte e a data da consulta.',
        highlights: ['Primeira prévia grátis, sem cadastro', 'Pagamento seguro via Pix', 'Relatório na tela e no e-mail'],
        visit: 'Visite o Capô Aberto',
        scene: 'Uma placa é digitada, e um relatório de exemplo sai logo abaixo com dois pontos de atenção: um gravame ativo e uma multa. Os dados são fictícios.',
      },
      {
        id: 'halden',
        status: 'Em construção',
        name: 'Halden',
        tagline: 'Um só lugar para comandar os agentes de código dos seus computadores.',
        headline: ['Seus agentes de código,', 'de qualquer lugar.'],
        description: 'Eles trabalham no seu computador, com os seus projetos. Você acompanha pelo celular e decide quando precisarem de você. O servidor no meio não consegue ler o seu código.',
        highlights: ['Claude Code, Kiro, Antigravity e modelos no seu computador', 'A árvore inteira de subagentes à vista', 'Cifrado de ponta a ponta'],
        visit: 'Conheça o Halden',
        scene: 'Vários agentes trabalham ao mesmo tempo, em árvore. Um para e faz uma pergunta, a resposta sai do celular, e o trabalho segue até o fim.',
      },
      {
        id: 'bem',
        status: 'No ar',
        name: 'Bem-casado',
        tagline: 'Um mural privado de fotos e vídeos para cada casamento.',
        headline: ['Todas as fotos do seu casamento,', 'num só lugar.'],
        description: 'Os convidados escaneiam o cartão QR da mesa e enviam fotos e vídeos em qualidade original pelo navegador, e acompanham tudo num mural ao vivo. Os noivos personalizam o site, moderam e baixam tudo no final.',
        highlights: ['Sem app nem conta para os convidados', 'Acesso só por convites QR revogáveis', 'Cores, letras e cartões QR prontos para imprimir'],
        visit: 'Visite o Bem-casado',
        scene: 'O cartão da mesa com o seu QR code, e um celular em que as fotos dos convidados chegam ao mural uma por uma. O casal é fictício.',
      },
      {
        id: 'licita',
        status: 'Em teste fechado',
        name: 'Licitação na Mão',
        tagline: 'As licitações abertas que servem para cada empresa.',
        headline: ['O governo compra', 'o que você vende.'],
        description: 'Cerca de 26 mil licitações ficam abertas ao mesmo tempo no portal nacional. Digite uma palavra ou o CNPJ, veja as certas acenderem no mapa e abra cada uma para saber o que pedem, quanto vale e até quando.',
        highlights: ['Busca aberta a todos', 'Tarefas em ordem até a proposta', 'Prazos no calendário do celular'],
        visit: 'Visite o Licitação na Mão',
        scene: 'A palavra software é digitada, pontos do mapa do Brasil acendem onde ela é procurada, e três deles mostram o valor, a cidade e o prazo de uma licitação. As três licitações são fictícias.',
      },
      {
        id: 'halora',
        status: 'No ar',
        name: 'Halora',
        tagline: 'O design system aberto da Origin Labs.',
        headline: ['Um atributo,', 'outra marca.'],
        description: 'Tokens de design, componentes CSS e comportamentos acessíveis para qualquer stack, com temas claro e escuro. Esta página é feita com ele, e este quadro também: mexa nele.',
        highlights: ['Código aberto sob a licença MIT', 'Sem dependências em tempo de execução', 'Contraste WCAG AA verificado a cada build'],
        visit: 'Conheça o Halora',
        source: 'Ver no GitHub',
        scene: 'Componentes do Halora num quadro que você pode mudar',
      },
    ],
    halden: {
      sessions: 'Sessões',
      live: 'ao vivo',
      rows: [['Repetir envios', 'Pergunta a você'], ['Ler a fila', 'Trabalhando'], ['Conferir os testes', 'Trabalhando'], ['Conferir os tipos', 'Trabalhando']],
      done: 'Concluído',
      needs: 'Precisa de você',
      question: 'Devo salvar a fila no aparelho?',
      yes: 'Sim, salve',
      no: 'Não',
    },
    halora: { title: 'Luz, vidro e movimento para a web.', primary: 'Publicar', secondary: 'Prévia', tags: ['Tokens', 'Componentes'], brand: 'Marca do quadro', light: 'Claro', dark: 'Escuro' },
    contactKicker: 'Contato',
    contactTitle: 'Tem algo que vale a pena construir?',
    contactDescription: 'Inicie uma conversa pela organização da Origin Labs no GitHub.',
    visitGithub: 'Visite a Origin Labs no GitHub',
    privacy: 'Privacidade (em breve)',
    terms: 'Termos (em breve)',
    footerNote: 'Empresa brasileira de software',
    builtWith: 'Feito com Halora',
  },
  es: {
    pageTitle: 'Origin Labs | Empresa brasileña de software',
    metaDescription: 'Origin Labs es una empresa brasileña de software que crea productos digitales útiles y sistemas duraderos.',
    skipLink: 'Saltar al contenido',
    homeLabel: 'Inicio de Origin Labs',
    primaryNavigation: 'Navegación principal',
    menu: { label: 'Menú', open: 'Abrir menú', close: 'Cerrar menú' },
    footerNavigation: 'Navegación del pie de página',
    languageLabel: 'Idioma',
    languageTitles: { en: 'Cambiar idioma a inglés', 'pt-BR': 'Cambiar idioma a portugués de Brasil', es: 'Cambiar idioma a español' },
    switchTheme: { light: 'Cambiar al tema claro', dark: 'Cambiar al tema oscuro' },
    nav: { capabilities: 'Capacidades', approach: 'Enfoque', work: 'Proyectos', contact: 'Contacto' },
    heroKicker: 'La misma curiosidad. Mayores posibilidades.',
    heroTitle: ['Construye', 'lo que sigue.'],
    heroPositioning: 'Una empresa brasileña de software que crea productos digitales útiles y sistemas duraderos. Equipo pequeño, ingeniería sénior, comunicación directa.',
    startConversation: 'Inicia una conversación',
    howWeWork: 'Cómo trabajamos',
    orbitTitle: 'Sistema orbital de Origin Labs',
    orbitDescription: 'Caminos conectados orbitan un punto central y representan ideas que se convierten en sistemas de software duraderos.',
    orbitLabels: ['Ideas', 'Ingeniería', 'Impacto real'],
    statsLabel: 'Origin Labs en resumen',
    stats: [
      { value: 4, label: 'Áreas en las que construimos' },
      { value: 3, label: 'Pasos de la idea al impacto' },
      { value: 3, label: 'Productos en línea: Capô Aberto, Halora y Bem-casado' },
    ],
    capabilitiesKicker: 'Lo que construimos',
    capabilitiesTitle: 'Capacidades',
    capabilitiesIntro: 'Cuatro áreas en las que un equipo pequeño y sénior lleva una idea hasta algo que la gente realmente usa.',
    capabilities: [
      { title: 'Ingeniería de productos', text: 'Productos web y móviles desarrollados desde las primeras decisiones hasta una entrega confiable.', tag: 'Web, móvil' },
      { title: 'Sistemas de IA', text: 'Herramientas de IA enfocadas en flujos de trabajo reales, contexto útil y resultados medibles.', tag: 'Flujos, contexto' },
      { title: 'Plataformas e infraestructura', text: 'Bases en la nube y plataformas internas diseñadas para seguir siendo comprensibles mientras crecen.', tag: 'Nube, plataformas internas' },
      { title: 'Datos y automatización', text: 'Flujos de datos y automatizaciones que eliminan trabajo repetitivo y hacen más claras las operaciones.', tag: 'Flujos de datos, automatización' },
    ],
    approachKicker: 'Cómo trabajamos',
    approachTitle: 'De la idea al impacto real.',
    approachIntro: 'Tres hábitos que mantenemos en cada proyecto, desde la primera conversación hasta la última versión.',
    approach: [
      { title: 'Ideas', text: 'Aclaramos el problema, las restricciones y el resultado útil más pequeño antes de elegir la tecnología.' },
      { title: 'Ingeniería', text: 'Construimos en pasos pequeños y verificables, con comunicación directa y bases técnicas sólidas.' },
      { title: 'Impacto real', text: 'Lanzamos, aprendemos del uso y mejoramos lo que genera valor práctico.' },
    ],
    workKicker: 'Proyectos seleccionados',
    workTitle: 'Proyectos',
    workIntro: 'Cinco productos, cada uno con su propia cara.',
    projects: [
      {
        id: 'capo',
        status: 'En línea',
        name: 'Capô Aberto',
        tagline: 'Informes de historial vehicular creados para aclarar las decisiones sobre automóviles usados.',
        headline: ['Antes de comprar,', 'mira lo que carga el vehículo.'],
        description: 'Ingresa la placa y recibe un informe legible sobre multas, gravámenes, robo y hurto, subastas y recall. Cada dato muestra su fuente y la fecha de consulta.',
        highlights: ['Primera vista previa gratis, sin registro', 'Pago seguro con Pix', 'Informe en pantalla y por correo'],
        visit: 'Visita Capô Aberto',
        scene: 'Se escribe una placa brasileña y debajo sale un informe de ejemplo con dos puntos de atención: un gravamen activo y una multa. Los datos son ficticios.',
      },
      {
        id: 'halden',
        status: 'En construcción',
        name: 'Halden',
        tagline: 'Un solo lugar para dirigir los agentes de código de tus computadoras.',
        headline: ['Tus agentes de código,', 'desde cualquier lugar.'],
        description: 'Trabajan en tu computadora, con tus proyectos. Los sigues desde el celular y decides cuando te necesiten. El servidor del medio no puede leer tu código.',
        highlights: ['Claude Code, Kiro, Antigravity y modelos en tu computadora', 'Todo el árbol de subagentes a la vista', 'Cifrado de extremo a extremo'],
        visit: 'Conoce Halden',
        scene: 'Varios agentes trabajan al mismo tiempo, en árbol. Uno se detiene y hace una pregunta, la respuesta sale del celular y el trabajo sigue hasta el final.',
      },
      {
        id: 'bem',
        status: 'En línea',
        name: 'Bem-casado',
        tagline: 'Un muro privado de fotos y videos para cada boda.',
        headline: ['Todas las fotos de tu boda,', 'en un solo lugar.'],
        description: 'Los invitados escanean la tarjeta QR de su mesa y envían fotos y videos en calidad original desde el navegador, y los ven todos en un muro en vivo. Los novios personalizan el sitio, lo moderan y descargan todo al final.',
        highlights: ['Sin app ni cuenta para los invitados', 'Acceso solo con invitaciones QR revocables', 'Colores, letras y tarjetas QR listas para imprimir'],
        visit: 'Visita Bem-casado',
        scene: 'La tarjeta de la mesa con su código QR, y un celular donde las fotos de los invitados llegan al muro una por una. La pareja es ficticia.',
      },
      {
        id: 'licita',
        status: 'En prueba cerrada',
        name: 'Licitação na Mão',
        tagline: 'Las licitaciones abiertas que le sirven a cada empresa en Brasil.',
        headline: ['El gobierno compra', 'lo que tú vendes.'],
        description: 'Unas 26 mil licitaciones están abiertas a la vez en el portal nacional. Escribe una palabra o el CNPJ, mira cómo se encienden las correctas en el mapa y abre cada una para saber qué piden, cuánto vale y hasta cuándo.',
        highlights: ['Búsqueda abierta a todos', 'Tareas en orden hasta la propuesta', 'Plazos en el calendario del teléfono'],
        visit: 'Visita Licitação na Mão',
        scene: 'Se escribe la palabra software, puntos del mapa de Brasil se encienden donde la buscan, y tres de ellos muestran el valor, la ciudad y el plazo de una licitación. Las tres licitaciones son ficticias.',
      },
      {
        id: 'halora',
        status: 'En línea',
        name: 'Halora',
        tagline: 'El sistema de diseño abierto de Origin Labs.',
        headline: ['Un atributo,', 'otra marca.'],
        description: 'Tokens de diseño, componentes CSS y comportamientos accesibles para cualquier stack, con temas claro y oscuro. Esta página está hecha con él, y este tablero también: cámbialo.',
        highlights: ['Código abierto con licencia MIT', 'Sin dependencias en tiempo de ejecución', 'Contraste WCAG AA verificado en cada build'],
        visit: 'Explora Halora',
        source: 'Ver en GitHub',
        scene: 'Componentes de Halora en un tablero que puedes cambiar',
      },
    ],
    // Halden speaks English and Portuguese, so here its screen stays in English, as it would be.
    halden: {
      sessions: 'Sessions',
      live: 'live',
      rows: [['Retry failed uploads', 'Asks you'], ['Read the queue', 'Working'], ['Check the tests', 'Working'], ['Check the types', 'Working']],
      done: 'Done',
      needs: 'Needs you',
      question: 'Should I save the queue on the device?',
      yes: 'Yes, save it',
      no: 'No',
    },
    halora: { title: 'Luz, vidrio y movimiento para la web.', primary: 'Publicar', secondary: 'Vista previa', tags: ['Tokens', 'Componentes'], brand: 'Marca del tablero', light: 'Claro', dark: 'Oscuro' },
    contactKicker: 'Contacto',
    contactTitle: '¿Tienes algo que valga la pena construir?',
    contactDescription: 'Inicia una conversación mediante la organización de Origin Labs en GitHub.',
    visitGithub: 'Visita Origin Labs en GitHub',
    privacy: 'Privacidad (próximamente)',
    terms: 'Términos (próximamente)',
    footerNote: 'Empresa brasileña de software',
    builtWith: 'Hecho con Halora',
  },
}
