import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';

interface PortfolioItem {
  service: string;
  /** Imagem de exemplo; quando houver vídeo, vira a capa dele. */
  image: string;
  imageAlt: string;
  /** Caminho do vídeo, ex.: 'assets/videos/portfolio/storymaker.mp4'. */
  video?: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
  host: { '(window:resize)': 'updateArrows()' }
})
export class PortfolioComponent {
  // Para trocar uma imagem por vídeo, coloque o arquivo em
  // src/assets/videos/portfolio/ e preencha o campo "video" do item.
  protected readonly items: PortfolioItem[] = [
    {
      service: 'Storymaker',
      image: 'assets/imagens/servicos/storymaker.jpg',
      imageAlt: 'Pessoa filmando um evento com o celular'
    },
    {
      service: 'Vídeos Estratégicos',
      image: 'assets/imagens/servicos/videos-estrategicos.jpg',
      imageAlt: 'Dentista gravando um vídeo com o celular no tripé'
    },
    {
      service: 'Social Media',
      image: 'assets/imagens/servicos/social-media.jpg',
      imageAlt: 'Notebook com calendário de publicações e celular com um perfil de rede social'
    },
    {
      service: 'Criação de Conteúdo Estratégico',
      image: 'assets/imagens/servicos/criacao-de-conteudo.jpg',
      imageAlt: 'Caderno com o planejamento de um conteúdo ao lado de um notebook'
    },
    {
      service: 'Edição de Vídeos',
      image: 'assets/imagens/servicos/edicao-de-videos.jpg',
      imageAlt: 'Notebook com um programa de edição de vídeo aberto'
    }
  ];

  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(false);

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    afterNextRender(() => this.updateArrows());
  }

  protected updateArrows(): void {
    const track = this.track().nativeElement;
    this.atStart.set(track.scrollLeft <= 2);
    this.atEnd.set(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
  }

  protected move(direction: 1 | -1): void {
    const track = this.track().nativeElement;
    const [first, second] = Array.from(track.children) as HTMLElement[];
    const step = second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    track.scrollBy({ left: direction * step });
  }

  /** Ao iniciar um vídeo, pausa os outros. */
  protected pauseOthers(event: Event): void {
    this.track()
      .nativeElement.querySelectorAll('video')
      .forEach(video => {
        if (video !== event.target) {
          video.pause();
        }
      });
  }
}
