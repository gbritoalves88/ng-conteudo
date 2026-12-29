import { Component } from '@angular/core';
import { AboutComponent } from '../../components/about/about';
import { ContactComponent } from '../../components/contact/contact';
import { HeroComponent } from '../../components/hero/hero';
import { PortfolioComponent } from '../../components/portfolio/portfolio';
import { ServicesComponent } from '../../components/services/services';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, AboutComponent, ServicesComponent, PortfolioComponent, ContactComponent],
  template: '<app-hero /><app-about /><app-services /><app-portfolio /><app-contact />'
})
export class HomePage {}
