
import { Component } from '@angular/core';

interface Service {
  number: string;
  category: string;
  icon?: string;
  title: string;
  /** Final do título, destacado em laranja. */
  titleAccent: string;
  question: string;
  description: string;
  image: string;
  imageAlt: string;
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
      titleAccent: 'maker',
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
      titleAccent: 'Estratégicos',
      question:
        'Quer produzir vídeos para divulgar sua empresa, seus produtos, seus eventos ou serviços?',
      description:
        'Nós cuidamos de tudo! Criamos os roteiros, fazemos as gravações e entregamos os vídeos editados e prontos para você publicar nas suas redes sociais.',
      image: 'assets/imagens/servicos/videos-estrategicos.jpg',
      imageAlt: 'Dentista gravando um vídeo com o celular no tripé'
    },
    {
      number: '03',
      category: 'Estratégia e comunicação',
      icon: '',
      title: 'Social Media',
      titleAccent: 'Media',
      question:
        'Sua empresa precisa estar nas redes sociais, mas você não tem tempo para cuidar de tudo?',
      description:
        'Nós planejamos, criamos e produzimos os conteúdos do seu Instagram, pensando em estratégias para sua marca alcançar mais pessoas e conquistar novos clientes.',
      image: 'assets/imagens/servicos/social-media.jpg',
      imageAlt: 'Notebook com calendário de publicações e celular com um perfil de rede social'
    },
    {
      number: '04',
      category: 'Criação e produção',
      icon: '',
      title: 'Criação de Conteúdo Estratégico',
      titleAccent: 'Estratégico',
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
      icon: '',
      title: 'Edição de Vídeos',
      titleAccent: 'Vídeos',
      question:
        'Você já gravou seus vídeos, mas precisa de alguém para editar?',
      description:
        'Envie suas gravações e diga como deseja o resultado. Nós cuidamos da edição e entregamos seus vídeos prontos para publicar.',
      image: 'assets/imagens/servicos/edicao-de-videos.jpg',
      imageAlt: 'Notebook com um programa de edição de vídeo aberto'
    }
  ];
}
