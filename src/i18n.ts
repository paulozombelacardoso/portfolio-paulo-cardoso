export type Lang = "pt" | "en";

export interface Translations {
  nav: {
    home: string;
    about: string;
    stack: string;
    projects: string;
    experience: string;
    education: string;
    contact: string;
  };
  hero: {
    badge: string;
    viewProjects: string;
    contact: string;
    downloadCv: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    text: string;
    meta1Title: string;
    meta1Desc: string;
    meta2Title: string;
    meta2Desc: string;
    meta3Title: string;
    meta3Desc: string;
  };
  stack: {
    kicker: string;
    title: string;
    desc: string;
  };
  projects: {
    kicker: string;
    title: string;
    desc: string;
    contribution: string;
    inDevelopment: string;
    visit: string;
    visitRestricted: string;
    detailsAndVideo: string;
    motionTitle: string;
    motionDesc: string;
    motionCaption: string;
    otherTitle: string;
    otherDesc: string;
    plannedFeatures: string;
    viewDetails: string;
    code: string;
    videoDemo: string;
    overview: string;
    problem: string;
    architecture: string;
    features: string;
    tech: string;
    learnings: string;
    viewGithub: string;
    close: string;
  };
  experience: {
    kicker: string;
    title: string;
    desc: string;
    galleryHeading: string;
    clickToEnlarge: string;
    certHeading: string;
    overview: string;
    responsibilities: string;
    skills: string;
    close: string;
    viewDetailsGallery: (count: number) => string;
    viewDetailsComplete: string;
    photosBadge: (current: number, total: number) => string;
    viewAllPhotos: string;
    photoUnitSingle: string;
    photoUnitPlural: string;
  };
  education: {
    kicker: string;
    title: string;
    momentsTitle: string;
    moments: Record<
      "edson" | "hackathon" | "coders" | "diploma" | "diploma2" | "ceremony" | "imel" | "imelAlt" | "angotic",
      string
    >;
    certsHeading: string;
    confirmed: string;
    viewDoc: string;
    openOriginal: string;
    download: string;
    close: string;
  };
  contact: {
    kicker: string;
    title: string;
    desc: string;
    directTitle: string;
    directSub: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    profilesTitle: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    nameError: string;
    emailError: string;
    messageError: string;
    emailSubject: (name: string) => string;
    emailBodyFrom: (name: string, email: string) => string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
  notFound: {
    title: string;
    text: string;
    home: string;
    contact: string;
  };
}

export const translations: Record<Lang, Translations> = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      stack: "Competências",
      projects: "Projectos",
      experience: "Experiência",
      education: "Formação",
      contact: "Contacto"
    },
    hero: {
      badge: "Full-Stack Software Developer • 42 Luanda",
      viewProjects: "Ver projectos",
      contact: "Contactar",
      downloadCv: "Descarregar CV"
    },
    about: {
      kicker: "Trajectória",
      title: "Sobre mim",
      lead:
        "Desenvolvo aplicações web completas: desenho a interface, construo a API, modelo os dados e ponho o produto em produção.",
      text:
        "Na Kupala Solution crio produtos digitais para empresas. Na D.S.M.VAZ dou suporte à infraestrutura e ajudo a digitalizar processos internos. Estudo Engenharia de Software na 42 Luanda e formei-me em Informática de Gestão no IMEL, o que me ajuda a ligar o código às necessidades do negócio.",
      meta1Title: "Produto e interface",
      meta1Desc: "Websites e aplicações responsivas em React e Next.js, com atenção à navegação e à comunicação visual.",
      meta2Title: "APIs e dados",
      meta2Desc: "APIs REST em Node.js e NestJS, autenticação e bases de dados relacionais.",
      meta3Title: "Infraestrutura e IA",
      meta3Desc: "Linux, Docker, redes e suporte a empresas, com integração de APIs de IA quando resolvem o problema."
    },
    stack: {
      kicker: "Competências",
      title: "Competências técnicas",
      desc:
        "Tecnologias que aplico nos projectos e no trabalho apresentados nesta página."
    },
    projects: {
      kicker: "Trabalho Real",
      title: "Projectos em destaque",
      desc:
        "Produtos e sistemas criados para marcas e empresas reais.",
      contribution: "O que fiz",
      inDevelopment: "Em desenvolvimento. Versão online com acesso reservado.",
      visit: "Visitar website",
      visitRestricted: "Abrir (acesso reservado)",
      detailsAndVideo: "Detalhes e vídeo",
      motionTitle: "Motion design",
      motionDesc: "Vídeos que criei para apresentar e promover os produtos.",
      motionCaption: "Vídeo de apresentação",
      otherTitle: "Outros projectos",
      otherDesc: "Projectos da 42 Luanda, do IMEL e de hackathons.",
      plannedFeatures: "Funcionalidades previstas",
      viewDetails: "Ver detalhes",
      code: "Código",
      videoDemo: "Demonstração em Vídeo",
      overview: "Visão Geral",
      problem: "Problema & Objectivo",
      architecture: "Arquitectura & Decisões Técnicas",
      features: "Funcionalidades Implementadas",
      tech: "Tecnologias Utilizadas",
      learnings: "Principais Aprendizagens",
      viewGithub: "Ver Repositório no GitHub",
      close: "Fechar"
    },
    experience: {
      kicker: "Carreira & Inovação",
      title: "Experiência profissional",
      desc:
        "Desenvolvimento full-stack, suporte tecnológico a empresas e duas equipas vencedoras em inovação com IA.",
      galleryHeading: "Registo Fotográfico",
      clickToEnlarge: "Clique numa foto para ampliar",
      certHeading: "Certificado Oficial da Conquista",
      overview: "Resumo da Actuação",
      responsibilities: "Responsabilidades & Realizações Técnicas",
      skills: "Competências Aplicadas",
      close: "Fechar",
      viewDetailsGallery: (count) =>
        `Ver detalhes e galeria (${count} ${count === 1 ? "foto" : "fotos"})`,
      viewDetailsComplete: "Ver detalhes completos",
      photosBadge: (current, total) => `${current}/${total} fotos`,
      viewAllPhotos: "Ver todas as fotos",
      photoUnitSingle: "foto",
      photoUnitPlural: "fotos"
    },
    education: {
      kicker: "Educação Contínua",
      title: "Formação e certificados",
      momentsTitle: "Momentos",
      moments: {
        edson: "Com Edson Barreto, Director do Gabinete de Quadros do Presidente da República, na 42 Luanda",
        hackathon: "Com os participantes do Hackathon de Turismo Sustentável",
        coders: "Com os amigos da 42 Luanda, Coders04",
        diploma: "Com o diploma de Técnico Médio em Informática de Gestão",
        diploma2: "Entrega de diplomas do IMEL",
        ceremony: "Cerimónia de entrega de diplomas",
        imel: "IMEL, Instituto Médio de Economia de Luanda",
        imelAlt: "No IMEL, em Luanda",
        angotic: "No Angola ICT Forum"
      },
      certsHeading: "Certificados e documentos",
      confirmed: "Confirmado",
      viewDoc: "Ver documento",
      openOriginal: "Abrir documento original",
      download: "Descarregar",
      close: "Fechar"
    },
    contact: {
      kicker: "Comunicação",
      title: "Contacto",
      desc:
        "Tem um projecto em mente ou procura um Full-Stack Developer para a sua equipa? Estou disponível para colaborar.",
      directTitle: "Canais Directos",
      directSub: "Respondo rapidamente através de qualquer uma das vias abaixo:",
      emailLabel: "Email Principal",
      phoneLabel: "Telefone / WhatsApp",
      locationLabel: "Localização",
      profilesTitle: "Perfis em Plataformas Técnicas",
      formTitle: "Envie uma Mensagem",
      formSub: "Abre o seu cliente de email com a mensagem pronta a enviar.",
      nameLabel: "Nome",
      namePlaceholder: "O seu nome ou empresa",
      emailPlaceholder: "seu.email@exemplo.com",
      messageLabel: "Mensagem",
      messagePlaceholder: "Descreva a sua proposta, projecto ou questão...",
      submitBtn: "Enviar Mensagem por Email",
      nameError: "Por favor, indique o seu nome.",
      emailError: "Por favor, indique um email válido.",
      messageError: "A mensagem deve conter pelo menos 10 caracteres.",
      emailSubject: (name) => `Contacto de ${name} via Portefólio`,
      emailBodyFrom: (name, email) => `De: ${name} (${email})`
    },
    footer: {
      rights: "Todos os direitos reservados.",
      backToTop: "Voltar ao topo"
    },
    notFound: {
      title: "Página não encontrada",
      text: "O endereço pode estar errado ou a página já não existe.",
      home: "Voltar ao início",
      contact: "Contactar"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      stack: "Skills",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      contact: "Contact"
    },
    hero: {
      badge: "Full-Stack Software Developer • 42 Luanda",
      viewProjects: "View projects",
      contact: "Contact me",
      downloadCv: "Download CV"
    },
    about: {
      kicker: "Background",
      title: "About me",
      lead:
        "I build complete web applications: I design the interface, build the API, model the data and take the product to production.",
      text:
        "At Kupala Solution I create digital products for companies. At D.S.M.VAZ I support the infrastructure and help digitise internal processes. I study Software Engineering at 42 Luanda and trained in Management Informatics at IMEL, which helps me connect code to business needs.",
      meta1Title: "Product and interface",
      meta1Desc: "Responsive websites and applications in React and Next.js, with care for navigation and visual communication.",
      meta2Title: "APIs and data",
      meta2Desc: "REST APIs in Node.js and NestJS, authentication and relational databases.",
      meta3Title: "Infrastructure and AI",
      meta3Desc: "Linux, Docker, networking and company IT support, with AI APIs when they solve the problem."
    },
    stack: {
      kicker: "Skills",
      title: "Technical skills",
      desc:
        "Technologies I apply in the projects and work shown on this page."
    },
    projects: {
      kicker: "Real-world Work",
      title: "Featured projects",
      desc:
        "Products and systems created for real brands and companies.",
      contribution: "What I did",
      inDevelopment: "In development. Online version with restricted access.",
      visit: "Visit website",
      visitRestricted: "Open (restricted access)",
      detailsAndVideo: "Details and video",
      motionTitle: "Motion design",
      motionDesc: "Videos I created to present and promote the products.",
      motionCaption: "Presentation video",
      otherTitle: "Other projects",
      otherDesc: "Projects from 42 Luanda, IMEL and hackathons.",
      plannedFeatures: "Planned features",
      viewDetails: "View details",
      code: "Code",
      videoDemo: "Video Demo",
      overview: "Overview",
      problem: "Problem & Goal",
      architecture: "Architecture & Technical Decisions",
      features: "Key Features",
      tech: "Technologies Used",
      learnings: "Key Learnings",
      viewGithub: "View GitHub Repository",
      close: "Close"
    },
    experience: {
      kicker: "Career & Innovation",
      title: "Professional experience",
      desc:
        "Full-stack development, company IT support and two winning teams in AI innovation.",
      galleryHeading: "Photo Gallery",
      clickToEnlarge: "Click on a photo to enlarge",
      certHeading: "Official Certificate of Achievement",
      overview: "Role Summary",
      responsibilities: "Responsibilities & Technical Achievements",
      skills: "Applied Skills",
      close: "Close",
      viewDetailsGallery: (count) =>
        `View details and gallery (${count} ${count === 1 ? "photo" : "photos"})`,
      viewDetailsComplete: "View full details",
      photosBadge: (current, total) => `${current}/${total} photos`,
      viewAllPhotos: "View all photos",
      photoUnitSingle: "photo",
      photoUnitPlural: "photos"
    },
    education: {
      kicker: "Lifelong Learning",
      title: "Education & certificates",
      momentsTitle: "Moments",
      moments: {
        edson: "With Edson Barreto, Director of the Angolan President's Office for Personnel (Gabinete de Quadros), at 42 Luanda",
        hackathon: "With participants in the Sustainable Tourism Hackathon",
        coders: "With friends from 42 Luanda, Coders04",
        diploma: "With my diploma in Management Informatics",
        diploma2: "IMEL graduation day",
        ceremony: "Graduation ceremony",
        imel: "IMEL, Instituto Médio de Economia de Luanda",
        imelAlt: "At IMEL, in Luanda",
        angotic: "At the Angola ICT Forum"
      },
      certsHeading: "Certificates and documents",
      confirmed: "Verified",
      viewDoc: "View document",
      openOriginal: "Open original document",
      download: "Download",
      close: "Close"
    },
    contact: {
      kicker: "Communication",
      title: "Contact",
      desc:
        "Have a project in mind or looking for a Full-Stack Developer for your team? I'm available to collaborate.",
      directTitle: "Direct Channels",
      directSub: "I respond quickly through any of the channels below:",
      emailLabel: "Primary Email",
      phoneLabel: "Phone / WhatsApp",
      locationLabel: "Location",
      profilesTitle: "Profiles on Technical Platforms",
      formTitle: "Send a Message",
      formSub: "Opens your email client with the message ready to send.",
      nameLabel: "Name",
      namePlaceholder: "Your name or company",
      emailPlaceholder: "your.email@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Describe your proposal, project, or inquiry...",
      submitBtn: "Send Message via Email",
      nameError: "Please provide your name.",
      emailError: "Please provide a valid email address.",
      messageError: "The message must contain at least 10 characters.",
      emailSubject: (name) => `Inquiry from ${name} via Portfolio`,
      emailBodyFrom: (name, email) => `From: ${name} (${email})`
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top"
    },
    notFound: {
      title: "Page not found",
      text: "The address may be wrong, or the page no longer exists.",
      home: "Back to home",
      contact: "Contact me"
    }
  }
};
