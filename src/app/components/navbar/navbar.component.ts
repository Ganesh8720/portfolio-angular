import { Component, inject, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private scrollService = inject(ScrollService);

  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);
  activeSection = signal('home');

  navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' }
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
    this.updateActiveSection();
  }

  private updateActiveSection(): void {
    const sections = ['home', 'about', 'projects', 'services', 'contact'];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          this.activeSection.set(id);
          break;
        }
      }
    }
  }

  navigate(sectionId: string): void {
    this.scrollService.scrollToSection(sectionId);
    this.isMobileMenuOpen.set(false);
    this.activeSection.set(sectionId);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  downloadResume(): void {
    const link = document.createElement('a');
    link.href = 'assets/resume.pdf';
    link.download = 'Ganesh_Kumar_Resume.pdf';
    link.click();
  }
}
