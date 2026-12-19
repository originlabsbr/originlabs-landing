export const languages = ['en', 'pt-BR', 'es'] as const
export const themes = ['light', 'dark'] as const

export type Language = (typeof languages)[number]
export type Theme = (typeof themes)[number]

export type Capability = { title: string; text: string; tag: string }
export type Step = { title: string; text: string }
export type Stat = { value: number; label: string }
export type Project = {
  status: string
  name: string
  tagline: string
  description: string
  highlights: [string, string, string]
  visit: string
  source?: string
  panelTitle: string
  checks: string[]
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
  projects: [Project, Project, Project]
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
    projects: [
      {
        status: 'Live',
        name: 'Capô Aberto',
        tagline: 'Vehicle history reports built to make used-car decisions clearer.',
        description: 'Enter a license plate and get one readable report on what the vehicle carries before you buy it. Each item shows its source and the date it was checked.',
        highlights: ['First preview free, no sign-up', 'Secure payment with Pix', 'Report on screen and by email'],
        visit: 'Visit Capô Aberto',
        panelTitle: 'What the report covers',
        checks: ['Identification', 'Fines and debts', 'Vehicle tax and licensing', 'Restrictions and liens', 'Theft and robbery records', 'Factory recalls', 'Registration data'],
      },
      {
        status: 'Live',
        name: 'Halora',
        tagline: 'The Origin Labs open design system.',
        description: 'Design tokens, CSS components and accessible behaviors for any stack, with light and dark themes. It is used across the Origin Labs and Mateus Elias sites, including this one.',
        highlights: ['Open source under the MIT license', 'No runtime dependencies', 'WCAG AA contrast checked on every build'],
        visit: 'Explore Halora',
        source: 'View on GitHub',
        panelTitle: 'What ships in Halora',
        checks: ['Design tokens', 'CSS components', 'Accessible behaviors', 'Light and dark themes', 'Tailwind preset', 'Documentation site', 'MIT license'],
      },
      {
        status: 'Live',
        name: 'Bem-casado',
        tagline: 'A private photo and video wall for each wedding.',
        description: 'Guests scan the QR card on their table and send photos and videos in original quality from the browser, with no app and no account, then watch everyone\'s on a live wall. Couples customize the site, moderate it and download everything at the end.',
        highlights: ['No app or account for guests', 'Access only through revocable QR invites', 'One server hosts many weddings'],
        visit: 'Visit Bem-casado',
        panelTitle: 'What each wedding gets',
        checks: ['Live photo and video wall', 'Original quality uploads', 'Guest messages and likes', 'Six themes and four typefaces', 'Printable QR cards', 'Moderation', 'Download as ZIP'],
      },
    ],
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
    projects: [
      {
        status: 'No ar',
        name: 'Capô Aberto',
        tagline: 'Relatórios de histórico veicular criados para tornar mais claras as decisões sobre carros usados.',
        description: 'Informe a placa e receba um relatório legível sobre o que o veículo carrega antes de você comprar. Cada item mostra a fonte e a data da consulta.',
        highlights: ['Primeira prévia grátis, sem cadastro', 'Pagamento seguro via Pix', 'Relatório na tela e no e-mail'],
        visit: 'Visite o Capô Aberto',
        panelTitle: 'O que o relatório cobre',
        checks: ['Identificação', 'Multas e débitos', 'IPVA e licenciamento', 'Restrições e gravames', 'Roubo e furto', 'Recall de fábrica', 'Dados cadastrais'],
      },
      {
        status: 'No ar',
        name: 'Halora',
        tagline: 'O design system aberto da Origin Labs.',
        description: 'Tokens de design, componentes CSS e comportamentos acessíveis para qualquer stack, com temas claro e escuro. É usado nos sites da Origin Labs e de Mateus Elias, inclusive neste.',
        highlights: ['Código aberto sob a licença MIT', 'Sem dependências em tempo de execução', 'Contraste WCAG AA verificado a cada build'],
        visit: 'Conheça o Halora',
        source: 'Ver no GitHub',
        panelTitle: 'O que o Halora entrega',
        checks: ['Tokens de design', 'Componentes CSS', 'Comportamentos acessíveis', 'Temas claro e escuro', 'Preset do Tailwind', 'Site de documentação', 'Licença MIT'],
      },
      {
        status: 'No ar',
        name: 'Bem-casado',
        tagline: 'Um mural privado de fotos e vídeos para cada casamento.',
        description: 'Os convidados escaneiam o cartão QR da mesa e enviam fotos e vídeos em qualidade original pelo navegador, sem app e sem conta, e acompanham tudo num mural ao vivo. Os noivos personalizam o site, moderam e baixam tudo no final.',
        highlights: ['Sem app nem conta para os convidados', 'Acesso só por convites QR revogáveis', 'Um servidor para muitos casamentos'],
        visit: 'Visite o Bem-casado',
        panelTitle: 'O que cada casamento recebe',
        checks: ['Mural de fotos e vídeos ao vivo', 'Envio em qualidade original', 'Recados e curtidas', 'Seis temas e quatro fontes', 'Cartões QR para imprimir', 'Moderação', 'Download em ZIP'],
      },
    ],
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
    projects: [
      {
        status: 'En línea',
        name: 'Capô Aberto',
        tagline: 'Informes de historial vehicular creados para aclarar las decisiones sobre automóviles usados.',
        description: 'Ingresa la placa y recibe un informe legible sobre lo que el vehículo carga antes de comprarlo. Cada dato muestra su fuente y la fecha de consulta.',
        highlights: ['Primera vista previa gratis, sin registro', 'Pago seguro con Pix', 'Informe en pantalla y por correo'],
        visit: 'Visita Capô Aberto',
        panelTitle: 'Qué cubre el informe',
        checks: ['Identificación', 'Multas y deudas', 'Impuesto y licencia', 'Restricciones y gravámenes', 'Robo y hurto', 'Recall de fábrica', 'Datos de registro'],
      },
      {
        status: 'En línea',
        name: 'Halora',
        tagline: 'El sistema de diseño abierto de Origin Labs.',
        description: 'Tokens de diseño, componentes CSS y comportamientos accesibles para cualquier stack, con temas claro y oscuro. Se usa en los sitios de Origin Labs y de Mateus Elias, incluido este.',
        highlights: ['Código abierto con licencia MIT', 'Sin dependencias en tiempo de ejecución', 'Contraste WCAG AA verificado en cada build'],
        visit: 'Explora Halora',
        source: 'Ver en GitHub',
        panelTitle: 'Qué incluye Halora',
        checks: ['Tokens de diseño', 'Componentes CSS', 'Comportamientos accesibles', 'Temas claro y oscuro', 'Preset de Tailwind', 'Sitio de documentación', 'Licencia MIT'],
      },
      {
        status: 'En línea',
        name: 'Bem-casado',
        tagline: 'Un muro privado de fotos y videos para cada boda.',
        description: 'Los invitados escanean la tarjeta QR de su mesa y envían fotos y videos en calidad original desde el navegador, sin app y sin cuenta, y los ven todos en un muro en vivo. Los novios personalizan el sitio, lo moderan y descargan todo al final.',
        highlights: ['Sin app ni cuenta para los invitados', 'Acceso solo con invitaciones QR revocables', 'Un servidor para muchas bodas'],
        visit: 'Visita Bem-casado',
        panelTitle: 'Lo que recibe cada boda',
        checks: ['Muro de fotos y videos en vivo', 'Subidas en calidad original', 'Mensajes y me gusta', 'Seis temas y cuatro tipografías', 'Tarjetas QR para imprimir', 'Moderación', 'Descarga en ZIP'],
      },
    ],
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
