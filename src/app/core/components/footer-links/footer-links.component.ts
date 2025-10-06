import { Component } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-footer-links',
  imports: [MatIcon, MatIconButton],
  templateUrl: './footer-links.component.html',
  styleUrl: './footer-links.component.scss',
})
export class FooterLinksComponent {
  navigateToCorrectLink(type: 'linkedin' | 'github' | 'sourceCode'): void {
    const urls = {
      linkedin: 'https://www.linkedin.com/in/vishnuprabu-v-a30202269',
      github: 'https://github.com/dashboard',
      sourceCode: 'https://github.com/Vishnuprabu-1/vishnuprabu.github.io',
    };

    window.open(urls[type], '_blank');
  }
}
