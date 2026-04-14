import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private scrollService = inject(ScrollService);

  displayedText = signal('');
  currentIndex = signal(0);

  roles = ['Full Stack Java Developer', 'Java Developer', 'Angular Developer', 'Problem Solver'];
  currentRoleIndex = 0;
  private typingInterval: ReturnType<typeof setInterval> | null = null;

  techStack = [
    { name: 'React', icon: 'fab fa-react', color: '#61DAFB' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: '#68A063' },
    { name: 'Java', icon: 'fab fa-java', color: '#ED8B00' },
    { name: 'Mysql', icon: 'fas fa-database', color: '#4DB33D' },
    { name: 'Spring', icon: 'fas fa-leaf', color: '#6DB33F' },
    { name: 'JavaScript', icon: 'fab fa-js', color: '#F7DF1E' },
    { name: 'TypeScript', icon: 'fas fa-code', color: '#3178C6' },
    { name: 'Angular', icon: 'fab fa-angular', color: '#DD0031' },
    { name: 'SQL', icon: 'fas fa-server', color: '#00618A' },
    { name: 'Express', icon: 'fas fa-network-wired', color: '#aaa' }
  ];

  socialLinks = [
    { icon: 'fab fa-github', url: 'https://github.com/Ganesh8720', label: 'GitHub' },
    { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/kondigatti-ganesh-kumar/', label: 'LinkedIn' },
    { icon: 'fas fa-code', url: 'https://leetcode.com/u/Kondigatti_Ganesh_Kumar/', label: 'Leetcode' }
  ];

  ngOnInit(): void {
    this.startTyping();
  }

  private startTyping(): void {
    const role = this.roles[this.currentRoleIndex];
    let charIndex = 0;
    this.displayedText.set('');

    this.typingInterval = setInterval(() => {
      if (charIndex < role.length) {
        this.displayedText.update(t => t + role[charIndex]);
        charIndex++;
      } else {
        clearInterval(this.typingInterval!);
        setTimeout(() => this.eraseText(), 2000);
      }
    }, 80);
  }

  private eraseText(): void {
    this.typingInterval = setInterval(() => {
      const current = this.displayedText();
      if (current.length > 0) {
        this.displayedText.set(current.slice(0, -1));
      } else {
        clearInterval(this.typingInterval!);
        this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
        setTimeout(() => this.startTyping(), 300);
      }
    }, 40);
  }

  navigate(section: string): void {
    this.scrollService.scrollToSection(section);
  }
}
