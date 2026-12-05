
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  protected readonly whatsappUrl =
    'https://wa.me/5500000000000?text=Ol%C3%A1%2C%20Nat%C3%A1lia!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.';
}
