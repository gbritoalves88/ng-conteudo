import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactComponent } from '../../components/contact/contact';
import { SERVICES, Service } from '../../data/services';

@Component({
  selector: 'app-service-page',
  standalone: true,
  imports: [RouterLink, ContactComponent],
  templateUrl: './service.html',
  styleUrl: './service.scss'
})
export class ServicePage {
  /** Vem do "data" da rota. */
  readonly service = input.required<Service>();

  protected readonly others = computed(() =>
    SERVICES.filter(other => other.slug !== this.service().slug)
  );
}
