import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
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

  private readonly sanitizer = inject(DomSanitizer);

  /** Player do Instagram; o endereço vem só do services.ts. */
  protected readonly reelEmbed = computed(() => {
    const reel = this.service().reel;
    return reel && this.sanitizer.bypassSecurityTrustResourceUrl(`${reel}embed/`);
  });

  protected readonly others = computed(() =>
    SERVICES.filter(other => other.slug !== this.service().slug)
  );
}
