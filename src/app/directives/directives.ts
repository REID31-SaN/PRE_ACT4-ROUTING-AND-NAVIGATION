
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {

  // @if
  showProjects = true;

  // @for
  projects = [
    { name: 'Personal CV Website', tech: 'Angular' },
    { name: 'Quiz Game', tech: 'JavaScript' },
    { name: 'Portfolio Landing Page', tech: 'HTML and CSS' }
  ];

  // @switch
  selectedLevel = 'All';

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' },
    { tool: 'HTML and CSS', level: 'Intermediate' },
    { tool: 'JavaScript', level: 'Intermediate' },
    { tool: 'TypeScript', level: 'Beginner' },
    { tool: 'Angular', level: 'Beginner' },
    { tool: 'Responsive Design', level: 'Intermediate' },
    { tool: 'Figma', level: 'Intermediate' },
    { tool: 'UI/UX Design', level: 'Intermediate' },
    { tool: 'Problem Solving', level: 'Intermediate' }
  ];


  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }

    return this.proficiencies.filter(
      item => item.level === this.selectedLevel
    );
  }
}
