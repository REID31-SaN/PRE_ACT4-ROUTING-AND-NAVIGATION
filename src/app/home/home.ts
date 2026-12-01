
import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import type { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // PERSONAL INFORMATION

  fullName = 'Jeorge Andrei Benedict M. Santos';
  location = 'San Fernando, Pampanga';
  email = 'jmsantos9@student.hau.edu.ph';
  phone = '09XX XXX XXXX';

  profile = 'I am a student interested in web development. I enjoy learning new technologies and building useful applications. I am continuously developing my programming, design, and problem-solving skills through academic projects and independent practice. My goal is to become a skilled web developer who can create responsive, accessible, and user-friendly websites. I am interested in exploring modern frameworks, improving my understanding of software development, and gaining practical experience by working on projects that turn ideas into useful digital solutions.';

  // KEY SKILLS

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular',
    'Responsive Design',
    'Node.js',
    'Figma',
    'UI/UX Design',
    'Git and GitHub',
    'Problem Solving'
  ];

  // TECHNICAL PROFICIENCIES

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' }
  ];

  // SKILL SELECTION MESSAGE

  message = 'Click any skill above to select it.';

  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
