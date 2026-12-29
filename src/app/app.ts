import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NavigationStart, Router, RouterOutlet, Scroll } from '@angular/router';
import { FooterComponent } from './components/footer/footer';
import { HeaderComponent } from './components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor() {
    const router = inject(Router);
    const root = document.documentElement;
    const path = (url: string) => url.split(/[?#]/)[0];

    // Mesmo respiro do scroll-padding-top em styles.scss.
    inject(ViewportScroller).setOffset([0, 90]);

    // A rolagem suave vale dentro da página; ao trocar de página, ela abre já no lugar certo.
    router.events.subscribe(event => {
      if (event instanceof NavigationStart && path(event.url) !== path(router.url)) {
        root.style.scrollBehavior = 'auto';
      } else if (event instanceof Scroll) {
        setTimeout(() => (root.style.scrollBehavior = ''));
      }
    });
  }
}
