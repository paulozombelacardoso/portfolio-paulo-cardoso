// Fonte central dos dados profissionais de Paulo Cardoso — Full-Stack Software Developer
import type { Lang } from "./i18n";
import {
  profileEn,
  stackCategoriesEn,
  projectsEn,
  experiencesEn,
  educationListEn,
  certificatesListEn
} from "./data.en";

export interface Profile {
  name: string;
  title: string;
  lead: string;
  rotatingLeads?: string[];
  shortBio: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  githubUrl: string;
  linkedin: string;
  leetcode: string;
  codeforces: string;
  photo: string;
  cvFile: string;
  cvDownload: string;
}

export const profile: Profile = {
  name: "Paulo Cardoso",
  title: "Full-Stack Software Developer",
  lead: "Transformo problemas reais em produtos digitais completos, da interface à infraestrutura em produção.",
  rotatingLeads: [],
  shortBio:
    "Desenvolvo websites, aplicações web e sistemas internos para empresas em Angola, e estudo Engenharia de Software na 42 Luanda.",
  location: "Luanda, Angola",
  email: "paulozombelacardoso@gmail.com",
  phone: "+244 943 126 619",
  github: "paulozombelacardoso",
  githubUrl: "https://github.com/paulozombelacardoso",
  linkedin: "https://www.linkedin.com/in/paulo-cardoso-99772835b/",
  leetcode: "https://leetcode.com/u/PaulCard123/",
  codeforces: "https://codeforces.com/profile/Sunjinwoo42",
  photo: "photo.webp",
  cvFile: "cv/Paulo_Cardoso_CV.pdf",
  cvDownload: "Paulo_Cardoso_CV.pdf"
};

export interface StackCategory {
  name: string;
  iconName: string;
  description: string;
  items: string[];
}

export const stackCategories: StackCategory[] = [
  {
    name: "Frontend",
    iconName: "Layout",
    description: "Interfaces responsivas e integração com APIs",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS"
    ]
  },
  {
    name: "Backend",
    iconName: "Server",
    description: "APIs, autenticação e arquitectura de software",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "APIs REST",
      "JWT",
      "OAuth2"
    ]
  },
  {
    name: "Bases de dados",
    iconName: "Database",
    description: "Modelação e gestão de dados",
    items: [
      "PostgreSQL",
      "MariaDB",
      "MongoDB",
      "SQL",
      "Prisma ORM",
      "TypeORM"
    ]
  },
  {
    name: "DevOps e infraestrutura",
    iconName: "Terminal",
    description: "Ambientes, redes e administração de sistemas",
    items: [
      "Linux",
      "Docker",
      "Docker Compose",
      "Nginx",
      "Bash",
      "Git e GitHub",
      "Windows Server",
      "Redes"
    ]
  },
  {
    name: "Outras tecnologias",
    iconName: "Sparkles",
    description: "IA aplicada, programação de sistemas e comunicação visual",
    items: [
      "APIs Gemini e Anthropic",
      "Pesquisa semântica",
      "C",
      "C++",
      "C#",
      "Motion design"
    ]
  }
];

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  status?: "in_development" | "completed" | "archived";
  featured?: boolean;
  summary: string;
  coverImage?: string;
  videoUrl?: string;
  galleryImages?: string[];
  problem: string;
  contribution?: string[];
  architecture: string;
  features: string[];
  tech: string[];
  learnings: string;
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: "emoi",
    name: "EMO.I",
    subtitle: "Catálogo online de produtos tecnológicos",
    category: "Produto web",
    status: "completed",
    featured: true,
    summary: "Website-catálogo de uma marca angolana de tecnologia: categorias, pesquisa, promoções e encomenda directa pelo WhatsApp.",
    coverImage: "projects/emoi.webp",
    videoUrl: "motion/emoi.mp4",
    galleryImages: [
      "projects/emoi.webp",
      "projects/emoi-mobile.webp"
    ],
    problem: "A EMO.I precisava de uma montra online onde os clientes pudessem explorar o catálogo e chegar rapidamente ao contacto com a equipa, sem carrinho nem pagamentos online.",
    contribution: [
      "Desenvolvimento da interface e da navegação, para computador e telemóvel",
      "Estruturação do catálogo por categorias, destaques e promoções",
      "Integração da encomenda por WhatsApp, com produto, preço e link já preenchidos",
      "Motion design do vídeo de apresentação da marca"
    ],
    architecture: "Aplicação Next.js com imagens de produtos servidas a partir do Supabase, área administrativa e publicação na Vercel.",
    features: [
      "Catálogo com categorias: Gaming, Casa Inteligente, Impressão 3D e Ferramentas",
      "Pesquisa de produtos, promoções e produtos em destaque",
      "Pedido de encomendas internacionais explicado em quatro passos",
      "Secções de parceiros, momentos e dicas de tecnologia"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Vercel"
    ],
    learnings: "",
    demo: "https://www.emoinovador.com/"
  },
  {
    id: "mambos",
    name: "Mambos de Saúde",
    subtitle: "Catálogo de materiais e equipamentos de saúde",
    category: "Produto web",
    status: "completed",
    featured: true,
    summary: "Website-catálogo de materiais médicos, equipamentos hospitalares, fisioterapia e medicina dentária, com encomenda por WhatsApp.",
    coverImage: "projects/mambos.webp",
    videoUrl: "motion/mambos.mp4",
    galleryImages: [
      "projects/mambos.webp",
      "projects/mambos-mobile.webp"
    ],
    problem: "Um negócio de saúde que vendia online precisava de apresentar os produtos de forma organizada e de simplificar o pedido para clientes, profissionais, estudantes e instituições.",
    contribution: [
      "Desenvolvimento do website e da interface responsiva",
      "Organização dos produtos por especialidade e por promoção",
      "Fluxo de encomenda em três passos, concluído no WhatsApp",
      "Motion design do vídeo vertical de promoção"
    ],
    architecture: "Aplicação Next.js com Tailwind CSS, área administrativa e publicação na Vercel.",
    features: [
      "Catálogo com filtros por categoria e pesquisa",
      "Produtos com preço, promoção ou preço sob consulta",
      "Mensagem de encomenda já escrita, com produto e preço",
      "Secções de parceiros, dicas de saúde e contactos"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Vercel"
    ],
    learnings: "",
    demo: "https://www.mambosdesaude.com/"
  },
  {
    id: "kupala",
    name: "Kupala Solution",
    subtitle: "Website institucional e captação de clientes",
    category: "Produto web",
    status: "completed",
    featured: true,
    summary: "Website da Kupala Solution: apresenta os serviços, mostra o trabalho feito e transforma visitas em pedidos de orçamento.",
    coverImage: "projects/kupala.webp",
    videoUrl: "motion/kupala.mp4",
    galleryImages: [
      "projects/kupala.webp",
      "projects/kupala-mobile.webp"
    ],
    problem: "A Kupala precisava de apresentar os serviços com clareza, aplicar a nova identidade visual e receber pedidos de orçamento bem estruturados.",
    contribution: [
      "Desenvolvimento full-stack do website, da interface à publicação",
      "Aplicação da identidade visual da marca em toda a página",
      "Formulário validado que envia o pedido directamente para o WhatsApp",
      "Motion design do vídeo institucional"
    ],
    architecture: "Website de página única em Next.js e TypeScript, com componentes React, estilos em Tailwind CSS e publicação na Vercel.",
    features: [
      "Seis serviços com detalhe do que está incluído",
      "Casos de projecto com necessidade, solução e tecnologias",
      "Formulário de orçamento validado",
      "Layout adaptado a telemóvel, tablet e computador"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vercel"
    ],
    learnings: "",
    demo: "https://kupala-solution.vercel.app/"
  },
  {
    id: "dsmvaz-attendance",
    name: "DMS VAZ Attendance",
    subtitle: "Controlo de presenças com QR Code",
    category: "Sistema interno",
    status: "in_development",
    featured: true,
    summary: "Sistema web para digitalizar o registo de presenças dos Recursos Humanos da D.S.M.VAZ, até aqui feito em papel.",
    coverImage: "projects/dsmvaz.webp",
    galleryImages: [
      "projects/dsmvaz.webp",
      "projects/dsmvaz-mobile.webp"
    ],
    problem: "O registo de presenças em papel dificulta a consulta do histórico, a validação das entradas e saídas e a preparação de relatórios.",
    contribution: [
      "Em curso: substituição do registo em papel por registo digital",
      "Planeamento da solução com QR Codes individuais e painel administrativo",
      "Desenvolvimento da aplicação web"
    ],
    architecture: "Aplicação Next.js com validação dos registos no servidor, códigos QR revogáveis e permissões aplicadas ao nível da base de dados.",
    features: [
      "Registo de entradas e saídas por QR Code",
      "Histórico auditado",
      "Relatórios em PDF e Excel",
      "Acesso reservado a utilizadores autorizados"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "QR Code"
    ],
    learnings: "",
    demo: "https://dsmvaz.vercel.app/"
  },
  {
    id: "dms-print",
    name: "DMS Print",
    subtitle: "Impressão centralizada para a empresa",
    category: "Sistema interno",
    status: "in_development",
    featured: true,
    summary: "Solução para enviar documentos para impressão a partir do browser, pensada para reduzir a dependência da configuração de cada computador.",
    coverImage: "projects/dmsprint.webp",
    galleryImages: [
      "projects/dmsprint.webp",
      "projects/dmsprint-mobile.webp"
    ],
    problem: "A impressão partilhada em Windows gerava problemas recorrentes de comunicação e de instalação de drivers nos computadores da D.S.M.VAZ.",
    contribution: [
      "Diagnóstico dos problemas de impressão em rede",
      "Proposta de arquitectura para uma solução de impressão centralizada",
      "Desenvolvimento da aplicação web de envio de documentos"
    ],
    architecture: "Interface web em Next.js com contas criadas pelo administrador. A arquitectura de impressão centralizada está em desenvolvimento.",
    features: [
      "Envio de documentos para impressão a partir do browser",
      "Contas geridas pelo administrador"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS"
    ],
    learnings: "",
    demo: "https://dms-print-web.vercel.app/"
  },
  {
    id: "pharmia",
    name: "PharmIA",
    subtitle: "Pesquisa farmacêutica com IA",
    category: "Full-stack & IA",
    status: "completed",
    featured: true,
    summary: "Aplicação full-stack que encontra produtos farmacêuticos a partir de sintomas descritos em linguagem natural.",
    coverImage: "projects/pharmia.webp",
    problem: "Pesquisar por palavras-chave falha quando a pessoa descreve o que sente, e não o nome do produto. A aplicação interpreta a intenção, sem substituir a avaliação de um profissional de saúde.",
    contribution: [
      "Interface em React com integração da API",
      "API REST em Express, organizada em MVC",
      "Pesquisa semântica com embeddings e similaridade de cosseno",
      "Autenticação com JWT e verificação por email"
    ],
    architecture: "Frontend React e API Express em MVC. As descrições são convertidas em embeddings com o Google Gemini, comparadas por similaridade de cosseno com os produtos no MongoDB, e a resposta é devolvida em JSON estruturado.",
    features: [
      "Interpretação de sintomas em linguagem comum",
      "Sugestão dos cinco produtos mais próximos",
      "Respostas estruturadas em JSON geradas pelo Gemini",
      "Registo de utilizadores com código de verificação por email"
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini",
      "JWT"
    ],
    learnings: "Trabalhar com embeddings, obter respostas estruturadas de modelos generativos e separar responsabilidades entre camadas.",
    github: "https://github.com/paulozombelacardoso/PharmIA"
  },
  {
    id: "discover-angola",
    name: "Discover Angola",
    subtitle: "Plataforma de Turismo Inteligente & IA",
    category: "Full Stack & IA",
    status: "completed",
    featured: false,
    summary:
      "Plataforma tecnológica para promoção do turismo sustentável e descoberta de destinos em Angola, integrando pesquisa assistida por Inteligência Artificial e reservas de guias locais.",
    coverImage: "Discover_Angola/Discover_Angola.jpg",
    videoUrl: "Discover_Angola/Discover_Angola.mp4",
    problem:
      "Dificuldade dos viajantes na identificação de experiências autênticas, rotas turísticas seguras e guias locais credenciados em Angola, associada à dispersão da informação turística.",
    architecture:
      "Arquitectura web modular com integração de APIs de Inteligência Artificial para recomendações contextuais personalizadas com base no perfil e interesses do visitante.",
    features: [
      "Catálogo interactivo de destinos, províncias e experiências culturais em Angola",
      "Pesquisa assistida por Inteligência Artificial para sugestões personalizadas",
      "Conexão com guias turísticos locais verificados",
      "Interface responsiva moderna e navegação rápida por filtros temáticos"
    ],
    tech: ["TypeScript", "React", "Node.js", "APIs de IA", "REST API", "Tailwind CSS"],
    learnings:
      "Desenho de soluções tecnológicas orientadas a impacto social, integração de modelos de IA na experiência do utilizador e tratamento de recursos multimédia para alta velocidade de carregamento."
  },
  {
    id: "inception",
    name: "Inception",
    subtitle: "Infraestrutura Conteinerizada (42 Luanda)",
    category: "DevOps & Infra",
    status: "completed",
    featured: false,
    summary:
      "Infraestrutura de múltiplos serviços orquestrada com Docker Compose, composta por Nginx com TLS seguro, WordPress e MariaDB em ambiente Linux rigoroso.",
    coverImage: "inception/Inception-poster.webp",
    videoUrl: "inception/Inception.webm",
    problem:
      "Garantir a orquestração reprodutível, segura e isolada de uma pilha de serviços web em ambiente Linux, respeitando o padrão da 42 de criar imagens personalizadas sem recurso a contentores pré-prontos do Docker Hub.",
    architecture:
      "Dockerfiles dedicados baseados em Debian/Alpine para cada serviço, rede interna bridge fechada, volumes persistentes montados no host e variáveis de ambiente confidenciais protegidas.",
    features: [
      "Servidor Nginx configurado com protocolo TLS v1.2/v1.3 e terminação SSL",
      "Serviço WordPress optimizado executando em php-fpm dedicado",
      "Base de dados MariaDB com persistência em volumes dedicados",
      "Isolamento rigoroso de redes e arranque automatizado por scripts Bash (entrypoint)"
    ],
    tech: ["Docker", "Docker Compose", "Linux", "Nginx", "MariaDB", "WordPress", "Bash"],
    learnings:
      "Administração aprofundada de sistemas Linux, desenho de redes de contentores, gestão de certificados TLS e princípios essenciais de Infraestrutura como Código (IaC).",
    github: "https://github.com/paulozombelacardoso/Inception"
  },
  {
    id: "proteja-imel",
    name: "PROTEJA — Gestão de Seguros",
    subtitle: "Projecto Académico de Fim de Curso (IMEL)",
    category: "Sistemas & Gestão",
    status: "completed",
    featured: false,
    summary:
      "Sistema de informação para emissão de apólices, acompanhamento de segurados e controlo de sinistros, desenvolvido e defendido com sucesso perante o júri técnico do IMEL.",
    coverImage: "IMEL/ProjectoFimCurso_Proteja.jpg",
    galleryImages: ["IMEL/ProjectoFimCurso_Proteja.jpg", "IMEL/imel-fachada.webp"],
    problem:
      "Necessidade de modernizar e automatizar os fluxos operacionais de mediação e gestão de apólices e sinistros, substituindo processos manuais propensos a incoerências.",
    architecture:
      "Modelação relacional de bases de dados seguindo regras de normalização estritas, cálculo parametrizado de prémios e interface orientada à operação administrativa diária.",
    features: [
      "Registo e emissão estruturada de apólices de seguro",
      "Gestão do ciclo de vida de sinistros e indemnizações",
      "Modelação de dados relacional e relatórios de processo",
      "Defendido na Prova de Aptidão Profissional do IMEL, classificada com 18 valores"
    ],
    tech: ["Bases de Dados Relacionais", "Modelação de Dados", "SQL", "Sistemas de Informação", "Análise de Processos"],
    learnings:
      "Tradução de requisitos de negócio e enquadramento regulatório em modelos de software eficientes, combinando competências de gestão com engenharia de sistemas."
  },
  {
    id: "minishell",
    name: "Minishell",
    subtitle: "Shell Unix POSIX em C (42 Luanda)",
    category: "Sistemas & C/C++",
    status: "completed",
    featured: false,
    summary:
      "Implementação em C de uma shell Unix com suporte à execução de binários, pipelines encadeados, redireccionamentos de I/O e gestão de sinais POSIX.",
    coverImage: "Minishell/MINISHELL-poster.webp",
    videoUrl: "Minishell/MINISHELL.mp4",
    problem:
      "Compreender detalhadamente o funcionamento interno de um interpretador de comandos POSIX: ciclo de vida de processos, gestão de sinais e parsing sintáctico sem bibliotecas de alto nível.",
    architecture:
      "Pipeline dividido em analisador léxico (tokenizador), parser sintáctico gerador de comandos, executor multiprocesso (fork, execve, waitpid) e gestão de file descriptors (pipe, dup2).",
    features: [
      "Execução de comandos de sistema via PATH e comandos internos built-in (cd, echo, pwd, export, unset, env, exit)",
      "Pipelines encadeados (|) com gestão concorrente de descritores de ficheiro",
      "Redireccionamentos de entrada/saída (<, >, >>) e heredoc (<<)",
      "Tratamento resiliente de sinais (SIGINT, SIGQUIT) e prevenção de processos zombie"
    ],
    tech: ["C", "Unix / POSIX", "Gestão de Processos", "File Descriptors", "Signals", "Makefile"],
    learnings:
      "Programação concorrente de baixo nível em sistemas POSIX, prevenção de fugas de memória (memory leaks) e manipulação precisa de descritores de ficheiros."
  },
  {
    id: "ft_irc",
    name: "ft_irc",
    subtitle: "Servidor IRC RFC 1459 em C++ (42 Luanda)",
    category: "Sistemas & C/C++",
    status: "completed",
    featured: false,
    summary:
      "Servidor de chat em tempo real concebido segundo as especificações RFC 1459/2812 do protocolo IRC, com multiplexagem não-bloqueante via syscall poll().",
    coverImage: "ft_irc/arquitectura.webp",
    problem:
      "Gerir dezenas de clientes em simultâneo através de sockets de rede de forma totalmente assíncrona, assegurando que o servidor nunca bloqueia ao esperar por dados de um utilizador.",
    architecture:
      "Loop de eventos centralizado baseado em multiplexagem de I/O (poll()), com modelo orientado a objectos em C++98 composto por entidades Server, Client, Channel e CommandHandler.",
    features: [
      "Autenticação por palavra-passe e registo de Nickname/Username",
      "Criação de canais públicos e privados com modos específicos (+i, +t, +k, +o, +l)",
      "Mensagens privadas, canais de difusão e comandos de moderação (KICK, INVITE, MODE)",
      "Multiplexagem não-bloqueante para múltiplos clientes concorrentes"
    ],
    tech: ["C++98", "Sockets TCP/IP", "Multiplexing (poll)", "Protocolo IRC", "Redes"],
    learnings:
      "Comunicação em rede TCP/IP de baixo nível, fragmentação de pacotes de rede e implementação estrita de protocolos standard de comunicação."
  },
  {
    id: "cub3d",
    name: "Cub3D",
    subtitle: "Motor Gráfico Raycasting em C (42 Luanda)",
    category: "Sistemas & C/C++",
    status: "completed",
    featured: false,
    summary:
      "Motor gráfico tridimensional interactivo em tempo real em C baseado no algoritmo de raycasting, inspirado no clássico jogo Wolfenstein 3D.",
    coverImage: "Cub3D/cub3D-poster.webp",
    videoUrl: "Cub3D/cub3D.mp4",
    problem:
      "Projectar e renderizar um ambiente tridimensional interactivo a partir de uma matriz bidimensional de mapa em tempo real com alta taxa de fotogramas por segundo.",
    architecture:
      "Algoritmo DDA (Digital Differential Analysis) para intersecção de raios com paredes, mapeamento de texturas verticais por amostragem e cálculo de vectores de câmara.",
    features: [
      "Renderização em tempo real com algoritmo DDA de raycasting",
      "Mapeamento de texturas XPM e cores configuráveis de tecto e chão",
      "Parser e validador estrito de mapas (.cub)",
      "Movimentação do jogador em primeira pessoa com detecção de colisões"
    ],
    tech: ["C", "Raycasting", "MiniLibX", "Álgebra Linear", "Gestão de Memória"],
    learnings:
      "Matemática aplicada a computação gráfica, optimização de buffers de píxeis e gestão rigorosa de memória em C."
  }
];

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyLogo?: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tech: string[];
  photos?: string[];
  certificateFile?: string;
  certificateLabel?: string;
}

export const experiences: Experience[] = [
  {
    id: "kupala",
    role: "Full-Stack Developer (Freelancer)",
    company: "Kupala Solution",
    companyLogo: "kupala/kupala-perfil-verde.png",
    period: "06/2024 – Presente",
    location: "Luanda, Angola",
    summary: "Desenvolvimento de websites, aplicações web e sistemas de gestão para empresas e pequenos negócios, da interface à publicação.",
    bullets: [
      "Interfaces responsivas em React, Next.js e Tailwind CSS para produtos já publicados, como a EMO.I, a Mambos de Saúde e o website da Kupala.",
      "APIs REST em NestJS e TypeScript, integradas com o frontend.",
      "Autenticação com JWT e OAuth2, validação de dados e protecção contra CSRF.",
      "Modelação de bases de dados PostgreSQL com Prisma ORM.",
      "Aplicações em contentores Docker, publicação e configuração de ambientes de produção.",
      "Motion design para apresentar os produtos desenvolvidos."
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Docker"
    ],
    photos: [
      "projects/kupala.webp",
      "projects/emoi.webp",
      "projects/mambos.webp"
    ]
  },
  {
    id: "dsmvaz",
    role: "IT Support / IT Consultant",
    company: "D.S.M.VAZ (DMS VAZ)",
    companyLogo: "projects/dsmvaz-logo.webp",
    period: "Actual",
    location: "Luanda, Angola",
    summary: "Apoio e melhoria da infraestrutura tecnológica e dos processos internos de uma empresa de trânsito e despacho.",
    bullets: [
      "Infraestrutura: levantamento e documentação da rede, diagnóstico de conectividade e análise de utilizadores, permissões e pastas partilhadas em Windows Server.",
      "Suporte: configuração e resolução de problemas em computadores Windows dos colaboradores.",
      "Impressão: configuração de impressoras partilhadas em rede e resolução de falhas de comunicação e de drivers.",
      "Serviços corporativos: diagnóstico do domínio e do email institucional, com análise de DNS e alojamento, e apoio na recuperação dos serviços.",
      "Em desenvolvimento: sistema web de controlo de presenças com QR Code, para substituir o registo em papel dos Recursos Humanos.",
      "Em desenvolvimento: DMS Print, solução de impressão centralizada, a partir de uma proposta de arquitectura própria."
    ],
    tech: [
      "Windows Server",
      "Redes",
      "DNS",
      "Suporte Técnico",
      "Next.js",
      "Análise de Sistemas"
    ],
    photos: [
      "projects/dsmvaz.webp",
      "projects/dmsprint.webp"
    ]
  },
  {
    id: "hackathon-tourism",
    role: "Membro de Equipa Vencedora",
    company: "AI for Sustainable Tourism Hackathon",
    period: "2026",
    location: "PNUD & Ministério do Turismo de Angola",
    summary:
      "Integração da equipa vencedora que concebeu uma solução tecnológica baseada em Inteligência Artificial para promover o turismo sustentável e a economia local em Angola.",
    bullets: [
      "Participação na concepção técnica e na prototipagem da solução de turismo inteligente.",
      "Contribuição para o desenho da arquitectura de software e funcionalidades de Inteligência Artificial orientadas à experiência dos visitantes.",
      "Participação na análise de dados de turismo para gerar recomendações a viajantes e decisores.",
      "Apresentação da solução perante júri especializado, obtendo o prémio de equipa vencedora."
    ],
    tech: ["Inteligência Artificial", "Arquitectura de Software", "Análise de Dados", "Prototipagem Ágil"],
    photos: [
      "hackton_Turismo/fts/1.jpg",
      "hackton_Turismo/fts/2.jpg",
      "hackton_Turismo/fts/3.jpg",
      "hackton_Turismo/fts/4.jpg",
      "hackton_Turismo/fts/5.jpg"
    ],
    certificateFile: "certificates/1785149446894.jpg",
    certificateLabel: "Certificado de Participação com Êxito — Hackathon de Turismo Sustentável"
  },
  {
    id: "tigra-cubs",
    role: "Membro de Equipa Vencedora",
    company: "Tigra Cubs — Bootcamp de Inovação em IA",
    period: "07/2026",
    location: "Luanda, Angola",
    summary:
      "Participação numa equipa vencedora num bootcamp de inovação intensivo, desenvolvendo uma solução suportada por IA seleccionada para programa de incubação.",
    bullets: [
      "Análise técnica de problemas e modelação da proposta de valor suportada por Inteligência Artificial.",
      "Contribuição directa para a definição da arquitectura técnica da solução e pipeline tecnológico.",
      "Apresentação do projecto perante banca examinadora, resultando na selecção da proposta para programa de incubação empresarial.",
      "Aplicação de metodologias ágeis de desenvolvimento de produto em equipa multidisciplinar."
    ],
    tech: ["Inteligência Artificial", "Inovação", "Arquitectura Técnica", "Incubação"],
    photos: [
      "hackton_Tigra/1.webp",
      "hackton_Tigra/2.webp",
      "hackton_Tigra/3.webp",
      "hackton_Tigra/4.webp"
    ],
    certificateFile: "certificates/TigraCubs.jpg",
    certificateLabel: "Certificado Tigra Cubs 2026 — Começa em Ti"
  }
];

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  description: string;
  bullets: string[];
}

export const educationList: EducationItem[] = [
  {
    school: "42 Luanda",
    degree: "Engenharia de Software",
    period: "06/2025 – Em curso",
    description:
      "Formação prática intensiva orientada a projectos do mundo real e aprendizagem colaborativa entre pares (peer-to-peer).",
    bullets: [
      "Algoritmos, estruturas de dados e programação de baixo nível em C e C++",
      "Sistemas operativos Unix/Linux, concorrência, processos e redes",
      "Arquitectura de software e infraestrutura em contentores com Docker",
      "Autonomia técnica, depuração metódica e resolução de problemas complexos"
    ]
  },
  {
    school: "Instituto Médio de Economia de Luanda (IMEL)",
    degree: "Técnico Médio em Informática de Gestão",
    period: "Concluído em 2024",
    description:
      "Formação técnica que conjuga tecnologias de informação, gestão empresarial e organização de processos de negócio.",
    bullets: [
      "Bases de dados relacionais e modelação de sistemas de informação",
      "Redes de computadores, infraestrutura e administração de sistemas",
      "Programação aplicada à gestão e automatização de processos empresariais",
      "Prova de Aptidão Profissional classificada com 18 valores"
    ]
  }
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  file: string;
  isImage?: boolean;
  thumbnail?: string;
}

export const certificatesList: CertificateItem[] = [
  {
    id: "cert-english",
    title: "English for Career Development MOOC",
    issuer: "OPEN MOOCs / U.S. Dept of State & FHI 360",
    date: "04/2026",
    file: "certificates/English.jpg",
    isImage: true,
    thumbnail: "certificates/English.jpg"
  },
  {
    id: "cert-node-ai",
    title: "Node.js com IA Generativa na Prática",
    issuer: "Rocketseat",
    date: "2026",
    file: "certificates/Certificate_Node.js com IA Generativa na prática.pdf",
    thumbnail: "certificates/thumb_node_ai.jpg"
  },
  {
    id: "cert-turismo",
    title: "Hackathon de Turismo Sustentável (Equipa Vencedora)",
    issuer: "Governo de Angola, MinTur, PNUD, 42 Luanda",
    date: "2026",
    file: "certificates/1785149446894.jpg",
    isImage: true,
    thumbnail: "certificates/1785149446894.jpg"
  },
  {
    id: "cert-tigra",
    title: "Tigra Cubs Bootcamp de Inovação em IA",
    issuer: "Refriango / Tigra Cubs",
    date: "07/2026",
    file: "certificates/TigraCubs.jpg",
    isImage: true,
    thumbnail: "certificates/TigraCubs.jpg"
  },
  {
    id: "cert-imel",
    title: "Técnico Médio em Informática de Gestão",
    issuer: "Instituto Médio de Economia de Luanda (IMEL)",
    date: "06/2024",
    file: "certificates/imel-certificado.webp",
    isImage: true,
    thumbnail: "certificates/imel-certificado.webp"
  },
  {
    id: "cert-time",
    title: "Certificado de Gestão de Tempo",
    issuer: "Rocketseat",
    date: "2026",
    file: "certificates/Certificado_Gestão de Tempo.pdf",
    thumbnail: "certificates/thumb_gestao_tempo.jpg"
  },
  {
    id: "cert-42",
    title: "Transcript Académico 42 Luanda",
    issuer: "42 Luanda / Ecole 42",
    date: "Em curso",
    file: "certificates/42_transcript.pdf",
    thumbnail: "certificates/thumb_42_transcript.jpg"
  }
];

export function getProfile(lang: Lang): Profile {
  return lang === "en" ? profileEn : profile;
}

export function getStackCategories(lang: Lang): StackCategory[] {
  return lang === "en" ? stackCategoriesEn : stackCategories;
}

export function getProjects(lang: Lang): Project[] {
  return lang === "en" ? projectsEn : projects;
}

export function getExperiences(lang: Lang): Experience[] {
  return lang === "en" ? experiencesEn : experiences;
}

export function getEducationList(lang: Lang): EducationItem[] {
  return lang === "en" ? educationListEn : educationList;
}

export function getCertificatesList(lang: Lang): CertificateItem[] {
  return lang === "en" ? certificatesListEn : certificatesList;
}

