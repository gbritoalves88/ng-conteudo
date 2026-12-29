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
  /** Lista "Este serviço é para você que", na página do serviço. */
  idealFor: string[];
  /** Etapas de "Como funciona", na página do serviço. */
  steps: { title: string; text: string }[];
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
    idealFor: [
      'Sabe que precisa estar nas redes sociais, mas não tem tempo para cuidar de tudo.',
      'Quer um Instagram com planejamento, e não com posts de última hora.',
      'Quer alcançar mais pessoas e conquistar novos clientes.'
    ],
    steps: [
      {
        title: 'Conhecemos a sua marca',
        text: 'Conversamos sobre o seu negócio, o seu público e os seus objetivos.'
      },
      {
        title: 'Planejamos os conteúdos',
        text: 'Definimos a estratégia e os temas que fazem sentido para o seu Instagram.'
      },
      {
        title: 'Criamos e produzimos',
        text: 'Transformamos o planejamento em conteúdos para o seu perfil.'
      }
    ]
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
    idealFor: [
      'Já tem vídeos guardados, mas não sabe como aproveitá-los.',
      'Quer chamar a atenção para a sua marca ou para o seu evento.',
      'Precisa de um roteiro que dê sentido ao material que já existe.'
    ],
    steps: [
      {
        title: 'Você envia seus materiais',
        text: 'Vemos o que você já tem e entendemos o que quer divulgar.'
      },
      {
        title: 'Criamos a narrativa',
        text: 'Escrevemos o roteiro e definimos como contar essa história.'
      },
      {
        title: 'Editamos o conteúdo',
        text: 'Transformamos seus materiais em vídeos estratégicos para a sua divulgação.'
      }
    ]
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
    idealFor: [
      'Já gravou seus vídeos e precisa de alguém para editar.',
      'Sabe o resultado que quer, mas não tem tempo ou não domina a edição.',
      'Quer receber o vídeo pronto, só para publicar.'
    ],
    steps: [
      {
        title: 'Você envia as gravações',
        text: 'Mande os vídeos que você já gravou.'
      },
      {
        title: 'Diga como quer o resultado',
        text: 'Conte o estilo que imagina e, se tiver, mostre referências.'
      },
      {
        title: 'Receba pronto',
        text: 'Cuidamos da edição e entregamos seus vídeos prontos para publicar.'
      }
    ]
  }
];
