import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  tags = ['B.Tech CSE & Business Systems', 'Fresher (2025)', 'Problem Solver', 'Quick Learner'];

  skills = [
    { name: 'Java', level: 90 },
    { name: ' Spring Boot', level: 80 },
    { name: ' Angular', level: 78 },
    { name: 'TypeScript', level: 75 },
    { name: 'SQL', level: 70 },
    { name: 'Data Structures and Algorithms', level: 72 }
  ];

  timeline = [
    {
      period: '2014 – 2019',
      title: 'Schooling',
      description: 'Completed school education with a strong academic foundation.',
      icon: 'fas fa-graduation-cap'
    },
    {
      period: '2019 – 2021',
      title: 'Intermediate',
      description: 'Focused on Science & Mathematics, building analytical thinking.',
      icon: 'fas fa-book-open'
    },
    {
      period: '2021 – 2025',
      title: 'B.Tech in Computer Science ',
      description: 'Gained strong programming fundamentals and DSA skills.',
      icon: 'fas fa-university'
    },
    {
      period: '2025 – Present',
      title: 'Java Full Stack Developer Intern @ Infosys',
      description: 'Designed and developed scalable full stack applications using Java, Spring Boot, and modern front-end technologies. Implemented REST APIs, handled database integration, and built responsive user interfaces while following industry best practices and clean code principles.',
      icon: 'fas fa-briefcase'
    }
  ];
}
