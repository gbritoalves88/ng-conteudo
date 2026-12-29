
import { Component } from '@angular/core';

interface Service {
  number: string;
  category: string;
  icon?: string;
  title: string;
  question?: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables?: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesComponent {
  protected readonly services: Service[] = [
    {
      number: '01',
      category: 'Cobertura de eventos',
      title: 'Storymaker',
      question:
        'Vai participar de um evento e quer mostrar tudo o que está acontecendo em tempo real nas suas redes sociais?',
      description:
        'Nós acompanhamos você, sua marca ou seu evento, registrando os melhores momentos e publicando stories em tempo real. Depois, você ainda recebe um vídeo com os destaques da experiência.',
      image: 'assets/imagens/servicos/storymaker.jpg',
      imageAlt: 'Pessoa filmando um evento com o celular'
    },
    {
      number: '02',
      category: 'Produção audiovisual',
      title: 'Vídeos Estratégicos',
      description:
        'Uma produção completa para registrar seu evento e contar a história da sua marca.',
      image: 'assets/imagens/servicos/videos-estrategicos.jpg',
      imageAlt: 'Dentista gravando um vídeo com o celular no tripé',
      deliverables: [
        '5h30 de captação',
        'Documento com todo o planejamento das gravações',
        '1 vídeo geral do evento simples',
        '1 vídeo sobre a marca',
        '1 vídeo com entrevistas'
      ]
    },
    {
      number: '03',
      category: 'Estratégia e comunicação',
      title: 'Social Media',
      description:
        'Planejamento e produção de conteúdo estratégico para suas redes sociais.',
      image: 'assets/imagens/servicos/social-media.jpg',
      imageAlt: 'Notebook com calendário de publicações e celular com um perfil de rede social',
      deliverables: [
        'Planejamento de conteúdo',
        'Criação de roteiro',
        'Captação e edição dos vídeos',
        'Calendário de publicações'
      ]
    },
    {
      number: '04',
      category: 'Criação e produção',
      icon: '🎬',
      title: 'Criação de Conteúdo Estratégico',
      question:
        'Você tem vídeos, mas não sabe como transformá-los em um conteúdo que chame a atenção para divulgar o seu evento ou marca?',
      description:
        'Nós criamos o roteiro, desenvolvemos a narrativa e editamos seus materiais para produzir vídeos estratégicos que ajudem a divulgar sua marca, seus produtos, serviços ou eventos.',
      image: 'assets/imagens/servicos/criacao-de-conteudo.jpg',
      imageAlt: 'Caderno com o planejamento de um conteúdo ao lado de um notebook'
    },
    {
      number: '05',
      category: 'Pós-produção',
      icon: '✂️',
      title: 'Edição de Vídeos',
      question:
        'Você já gravou seus vídeos, mas precisa de alguém para editar?',
      description:
        'Envie suas gravações e diga como deseja o resultado. Nós cuidamos da edição e entregamos seus vídeos prontos para publicar.',
      image: 'assets/imagens/servicos/edicao-de-videos.jpg',
      imageAlt: 'Notebook com um programa de edição de vídeo aberto'
    }
  ];
}
