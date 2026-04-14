import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private scrollService = inject(ScrollService);
  year = new Date().getFullYear();

  navLinks = ['Home','About','Projects','Services','Contact'];

  navigate(section: string): void {
    this.scrollService.scrollToSection(section.toLowerCase());
  }
}
