import { Routes } from '@angular/router';
import { SERVICES } from './data/services';
import { HomePage } from './pages/home/home';
import { ServicePage } from './pages/service/service';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage, title: 'NG Conteúdo | Conteúdo que conecta' },
  ...SERVICES.map(service => ({
    path: `servicos/${service.slug}`,
    component: ServicePage,
    title: `${service.title} | NG Conteúdo`,
    data: { service }
  })),
  { path: '**', redirectTo: '' }
];
