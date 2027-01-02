export interface Service {
  number: string;
  category: string;
  icon?: string;
  /** Endereço da página: /servicos/<slug>. */
  slug: string;
  title: string;
  /** Final do título, destacado em laranja. */
  titleAccent: string;
  question: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Reel do Instagram que aparece no lugar da foto, na página do serviço. */
  reel?: string;
  /** Números do reel, logo abaixo dele. Copiados à mão dos Insights; não se atualizam sozinhos. */
  reelStats?: { source: string; items: { value: string; label: string }[] };
  /** Título da lista abaixo (começo e final em laranja); sem ele, "Este serviço é para você que". */
  idealForTitle?: [string, string];
  /** Lista "Este serviço é para você que", na página do serviço. */
  idealFor: string[];
  /** Etapas de "Como funciona", na página do serviço. */
  steps: { title: string; text?: string }[];
  /** Mostra as etapas como lista simples, sem números (bom para listas longas). */
  stepsAsList?: boolean;
  /** Parágrafos de "Qual é o diferencial desse serviço?". */
  differential?: string[];
  /** Lista "Informações importantes". */
  notes?: string[];
  /** Chamada final da página, no lugar da chamada padrão do contato. */
  closing?: { title: string; text?: string; button: string };
}

export const SERVICES: Service[] = [
  {
    number: '01',
    category: 'Cobertura de eventos',
    slug: 'storymaker',
    title: 'Storymaker',
    titleAccent: 'maker',
    question:
      'Vai participar de um evento e quer mostrar tudo o que está acontecendo em tempo real nas suas redes sociais?',
    description:
      'Nós acompanhamos você, sua marca ou seu evento, registrando os melhores momentos e publicando stories em tempo real. Depois, você ainda recebe um vídeo com os destaques da experiência.',
    image: 'assets/imagens/servicos/storymaker.jpg',
    imageAlt: 'Pessoa filmando um evento com o celular',
    idealFor: [
      'Vai a um evento e quer mostrar tudo sem ficar só no celular.',
      'Está organizando um evento e quer que ele também aconteça nas redes sociais.',
      'Quer guardar os melhores momentos em um vídeo de destaques.'
    ],
    steps: [
      {
        title: 'Você conta sobre o evento',
        text: 'Conversamos sobre a programação e sobre o que não pode ficar de fora.'
      },
      {
        title: 'Nós acompanhamos tudo',
        text: 'Registramos os melhores momentos e publicamos os stories em tempo real.'
      },
      {
        title: 'Você recebe os destaques',
        text: 'Depois do evento, entregamos um vídeo com o melhor da experiência.'
      }
    ]
  },
  {
    number: '02',
    category: 'Produção audiovisual',
    slug: 'videos-estrategicos',
    title: 'Vídeos Estratégicos',
    titleAccent: 'Estratégicos',
    question:
      'Quer produzir vídeos para divulgar sua empresa, seus produtos, seus eventos ou serviços?',
    description:
      'Nós cuidamos de tudo! Criamos os roteiros, fazemos as gravações e entregamos os vídeos editados e prontos para você publicar nas suas redes sociais.',
    image: 'assets/imagens/servicos/videos-estrategicos.jpg',
    imageAlt: 'Dentista gravando um vídeo com o celular no tripé',
    idealFor: [
      'Quer divulgar sua empresa, um produto, um serviço ou um evento.',
      'Prefere deixar o roteiro, a gravação e a edição com uma só equipe.',
      'Quer receber vídeos prontos para publicar nas suas redes sociais.'
    ],
    steps: [
      {
        title: 'Criamos o roteiro',
        text: 'Entendemos o que você quer divulgar e transformamos a ideia em roteiro.'
      },
      {
        title: 'Fazemos a gravação',
        text: 'Cuidamos das filmagens seguindo o que foi planejado.'
      },
      {
        title: 'Entregamos pronto',
        text: 'Editamos os vídeos e enviamos prontos para você publicar.'
      }
    ]
  },
  {
    number: '03',
    category: 'Estratégia e comunicação',
    icon: '',
    slug: 'social-media',
    title: 'Social Media',
    titleAccent: 'Media',
    question:
      'Sua empresa precisa estar nas redes sociais, mas você não tem tempo para cuidar de tudo?',
    description:
      'Nós planejamos, criamos e produzimos os conteúdos do seu Instagram, pensando em estratégias para sua marca alcançar mais pessoas e conquistar novos clientes.',
    image: 'assets/imagens/servicos/social-media.jpg',
    imageAlt: 'Notebook com calendário de publicações e celular com um perfil de rede social',
    reel: 'https://www.instagram.com/reel/DgLNSAmh3xl/',
    reelStats: {
      source: 'Insights do Instagram, janeiro de 2027',
      items: [
        { value: '83.726', label: 'visualizações' },
        { value: '63.397', label: 'visualizadores' },
        { value: '2,8 mil', label: 'curtidas' },
        { value: '811', label: 'salvamentos' },
        { value: '751', label: 'compartilhamentos' }
      ]
    },
    idealForTitle: ['Para quem é', 'esse serviço?'],
    idealFor: [
      'Empresas que desejam fortalecer sua presença nas redes sociais.',
      'Empreendedores que não têm tempo para produzir seus próprios conteúdos.',
      'Marcas que desejam aumentar sua visibilidade e atrair novos clientes.',
      'Profissionais que desejam construir autoridade em sua área de atuação.',
      'Negócios que buscam uma comunicação mais profissional, estratégica e consistente.'
    ],
    stepsAsList: true,
    steps: [
      { title: 'Entendimento da sua marca, necessidades e objetivos.' },
      { title: 'Estudo de mercado, público-alvo e concorrentes.' },
      { title: 'Desenvolvimento do planejamento estratégico mensal.' },
      { title: 'Criação do calendário de publicações.' },
      { title: 'Desenvolvimento de ideias e roteiros para vídeos.' },
      { title: 'Aprovação dos conteúdos pelo cliente.' },
      { title: 'Captação de fotos e vídeos.' },
      { title: 'Edição de vídeos.' },
      { title: 'Criação de posts e carrosséis.' },
      { title: 'Desenvolvimento de legendas estratégicas.' },
      { title: 'Programação e publicação dos conteúdos.' },
      { title: 'Análise de métricas e resultados.' },
      { title: 'Ajustes estratégicos para melhorar o desempenho dos conteúdos.' }
    ],
    differential: [
      'Não criamos conteúdos apenas para manter suas redes sociais atualizadas. Cada publicação tem um propósito e é pensada estrategicamente para conectar sua marca ao público certo.',
      'Unimos planejamento, criatividade, produção audiovisual e análise de resultados para desenvolver conteúdos alinhados aos objetivos do seu negócio.'
    ],
    notes: [
      'O serviço é contratado mensalmente.',
      'O planejamento é personalizado para cada cliente.',
      'A quantidade de conteúdos varia de acordo com o pacote contratado.',
      'Os conteúdos são desenvolvidos respeitando a identidade e o posicionamento da sua marca.'
    ],
    closing: {
      title: 'Enquanto você cuida do seu negócio, nós cuidamos da sua presença digital.',
      button: 'Solicite seu orçamento'
    }
  },
  {
    number: '04',
    category: 'Criação e produção',
    icon: '',
    slug: 'criacao-de-conteudo-estrategico',
    title: 'Criação de Conteúdo Estratégico',
    titleAccent: 'Estratégico',
    question:
      'Você tem vídeos, mas não sabe como transformá-los em um conteúdo que chame a atenção para divulgar o seu evento ou marca?',
    description:
      'Nós criamos o roteiro, desenvolvemos a narrativa e editamos seus materiais para produzir vídeos estratégicos que ajudem a divulgar sua marca, seus produtos, serviços ou eventos.',
    image: 'assets/imagens/servicos/criacao-de-conteudo.jpg',
    imageAlt: 'Caderno com o planejamento de um conteúdo ao lado de um notebook',
    reel: 'https://www.instagram.com/reel/DYmt3-OhKUb/',
    idealForTitle: ['Para quem é', 'esse serviço?'],
    idealFor: [
      'Organizadores de eventos que desejam divulgar suas próximas edições.',
      'Marcas que querem divulgar seus produtos ou lançamentos.',
      'Empresas que desejam apresentar seus serviços.',
      'Profissionais que precisam divulgar cursos, palestras ou projetos.',
      'Pessoas que já possuem materiais gravados, mas precisam de ajuda para transformá-los em conteúdos estratégicos.'
    ],
    steps: [
      { title: 'Entendemos seu objetivo' },
      { title: 'Análise dos materiais' },
      { title: 'Criação do roteiro estratégico' },
      { title: 'Aprovação do roteiro' },
      { title: 'Edição do vídeo' },
      { title: 'Entrega' }
    ],
    differential: [
      'Mais do que editar um vídeo, pensamos em o que comunicar, como comunicar e para quem comunicar.',
      'Cada conteúdo é desenvolvido de acordo com o seu objetivo, seja aumentar a visibilidade, gerar engajamento, atrair clientes ou incentivar vendas.'
    ],
    notes: [
      'O serviço é realizado de forma remota.',
      'As fotos e os vídeos são fornecidos pelo cliente.',
      'Não inclui captação presencial de imagens.',
      'Cada conteúdo é desenvolvido de forma personalizada.'
    ],
    closing: {
      title: 'Já tem os materiais?',
      text: 'Nós temos a estratégia para transformá-los em conteúdo!',
      button: 'Solicite seu orçamento'
    }
  },
  {
    number: '05',
    category: 'Pós-produção',
    icon: '',
    slug: 'edicao-de-videos',
    title: 'Edição de Vídeos',
    titleAccent: 'Vídeos',
    question:
      'Você já gravou seus vídeos, mas precisa de alguém para editar?',
    description:
      'Envie suas gravações e diga como deseja o resultado. Nós cuidamos da edição e entregamos seus vídeos prontos para publicar.',
    image: 'assets/imagens/servicos/edicao-de-videos.jpg',
    imageAlt: 'Notebook com um programa de edição de vídeo aberto',
    reel: 'https://www.instagram.com/reel/DhghTksSUgk/',
    idealForTitle: ['Para quem é', 'esse serviço?'],
    idealFor: [
      'Criadores de conteúdo que gravam seus próprios vídeos.',
      'Empresas que já possuem materiais gravados.',
      'Influenciadores digitais que precisam de suporte na edição.',
      'Profissionais que produzem conteúdos para suas redes sociais.',
      'Pessoas que desejam economizar tempo e ter vídeos com acabamento profissional.'
    ],
    stepsAsList: true,
    steps: [
      { title: 'Entendimento das necessidades e preferências do cliente.' },
      { title: 'Recebimento dos materiais gravados.' },
      { title: 'Alinhamento das referências e orientações para edição.' },
      { title: 'Seleção e organização das imagens.' },
      { title: 'Cortes, transições e ajustes de imagem e áudio.' },
      { title: 'Inserção de legendas, trilhas sonoras e elementos visuais.' },
      { title: 'Finalização e entrega do vídeo.' }
    ],
    differential: [
      'Cada edição é personalizada de acordo com suas preferências, referências e identidade visual.',
      'Nosso objetivo é valorizar suas gravações, tornando seus vídeos mais dinâmicos, atrativos e profissionais.'
    ],
    notes: [
      'O serviço é realizado de forma remota.',
      'Os materiais e as orientações são fornecidos pelo cliente.',
      'Não inclui captação de imagens, planejamento estratégico ou criação de roteiros.',
      'O serviço pode ser contratado de forma avulsa ou em pacotes de vídeos.'
    ],
    closing: {
      title: 'Você grava, nós editamos!',
      text: 'Mais praticidade para sua rotina e qualidade para seus conteúdos.',
      button: 'Solicite seu orçamento'
    }
  }
];
