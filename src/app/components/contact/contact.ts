
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  /** Chamada própria de uma página; sem ela, vale a chamada padrão do site. */
  readonly closing = input<{ title: string; text?: string; button: string }>();

  protected readonly whatsappUrl =
    'https://wa.me/5511945665946?text=Ol%C3%A1%2C%20Nat%C3%A1lia!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.';
}
