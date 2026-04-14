import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      icon: 'fas fa-globe',
      title: 'Web Development',
      description: 'Responsive, modern and performant web applications tailored to your needs.',
      features: ['Responsive Design', 'Performance Optimized', 'SEO Friendly', 'Cross-browser Compatible'],
      count: '50+'
    },
    {
      icon: 'fab fa-react',
      title: 'Frontend Development',
      description: 'Beautiful UIs with React, Angular and vanilla JavaScript with smooth animations.',
      features: ['React / Angular', 'HTML5 & CSS3', 'JavaScript / TypeScript', 'SCSS / Tailwind'],
      count: '30+'
    },
    {
      icon: 'fas fa-server',
      title: 'Backend Development',
      description: 'Scalable REST APIs and microservices using Node.js, Express and Spring Boot.',
      features: ['REST APIs', 'Node.js / Express', 'Spring Boot', 'SQL & NoSQL Databases'],
      count: '20+'
    }
  ];
}
