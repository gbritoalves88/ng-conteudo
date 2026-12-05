
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesComponent {
  protected readonly services = [
    {
      number: '01',
      category: 'Produção audiovisual',
      title: 'Pacote Vídeos',
      description:
        'Uma produção completa para registrar seu evento e contar a história da sua marca.',
      image:
        'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Câmera profissional durante uma gravação',
      deliverables: [
        '5h30 de captação',
        'Documento com todo o planejamento das gravações',
        '1 vídeo geral do evento simples',
        '1 vídeo sobre a marca',
        '1 vídeo com entrevistas'
      ]
    },
    {
      number: '02',
      category: 'Estratégia e comunicação',
      title: 'Social Media',
      description:
        'Planejamento e produção de conteúdo estratégico para suas redes sociais.',
      image:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Celular utilizado para criação de conteúdo digital',
      deliverables: [
        'Planejamento de conteúdo',
        'Criação de roteiro',
        'Captação e edição dos vídeos',
        'Calendário de publicações'
      ]
    },
    {
      number: '03',
      category: 'Pós-produção',
      title: 'Edição de Vídeos',
      description:
        'Transformamos suas gravações em vídeos dinâmicos, envolventes e prontos para publicar.',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Notebook utilizado em processo de edição',
      deliverables: [
        'Edição profissional',
        'Cortes e ajustes de ritmo',
        'Trilhas, textos e legendas',
        'Entrega pronta para publicação'
      ]
    },
    {
      number: '04',
      category: 'Cobertura de eventos',
      title: 'Storymaker',
      description:
        'Registros e publicações de stories em tempo real, com os melhores momentos do seu evento.',
      image:
        'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Público registrando um evento com celulares',
      deliverables: [
        'Cobertura do evento',
        'Stories em tempo real',
        'Vídeo com os destaques'
      ]
    },
    {
      number: '05',
      category: 'Criação e produção',
      title: 'Criação de Conteúdo',
      description:
        'Desenvolvimento completo de conteúdo em vídeo, da ideia à publicação.',
      image:
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85',
      imageAlt: 'Caderno com anotações e planejamento de ideias',
      deliverables: [
        'Criação de roteiro e narrativa',
        'Produção e edição',
        'Conteúdo personalizado para sua marca'
      ]
    }
  ];
}
