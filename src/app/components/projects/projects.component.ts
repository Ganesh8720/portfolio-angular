import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  activeFilter = 'All';
  filters = ['All', 'Full Stack', 'Frontend', 'Backend'];

  projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce app with product listing, cart, user auth and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'Kanban-style task manager with drag-and-drop, real-time updates and team collaboration.',
      tags: ['Angular', 'Spring Boot', 'MySQL'],
      github: 'https://github.com',
      featured: true
    },
    {
      title: 'Word counter',
      description: 'Created a tool that counts words and characters as the user types, updating instantly',
      tags: ['React', 'JavaScript', 'Html', 'CSS','BootStrap'],
      github: 'https://github.com/Ganesh8720/wordcount',
      live: 'https://ganesh-wordcount.netlify.app/'
    },
    {
      title: 'Amazon Clone Website',
      description: 'Responsive e-commerce website clone using HTML, CSS, and JavaScript',
      tags: ['Html', 'css', 'Java Script'],
      github: 'https://github.com',
      live: 'https://ganesh8720.github.io/amazone-colne/'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather app using OpenWeatherMap API with location search and 5-day forecast.',
      tags: ['JavaScript', 'HTML', 'CSS', 'REST API'],
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Blog REST API',
      description: 'RESTful API for a blogging platform with JWT authentication and Swagger documentation.',
      tags: ['Spring Boot', 'Java', 'MySQL', 'JWT'],
      github: 'https://github.com'
    }
  ];

  get filteredProjects(): Project[] {
    if (this.activeFilter === 'All') return this.projects;
    const map: Record<string, string[]> = {
      'Full Stack': ['React', 'Angular', 'Node.js', 'Spring Boot'],
      'Frontend':   ['React', 'Angular', 'JavaScript', 'HTML'],
      'Backend':    ['Spring Boot', 'Node.js', 'Java', 'Express']
    };
    const keywords = map[this.activeFilter] || [];
    return this.projects.filter(p => p.tags.some(t => keywords.includes(t)));
  }

  setFilter(f: string): void {
    this.activeFilter = f;
  }
}
