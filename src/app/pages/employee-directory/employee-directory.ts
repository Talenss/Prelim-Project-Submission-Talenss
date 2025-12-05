import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Employee {
  empNo: number;
  fullName: string;
  gender: 'Male' | 'Female' | 'Non-binary';
  email: string;
  status: 'Full-time' | 'Part-time' | 'Contract';
  salary: number;
  role: string;
  bio?: string;
  location?: string;
  linkedin?: string;
}

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-directory.html',
  styleUrls: ['./employee-directory.css']
})
export class EmployeeDirectory {
  filter = '';
  employees: Employee[] = [
  {
    empNo: 101,
    fullName: 'Miguel Santos',
    gender: 'Male',
    email: 'miguel@verdantvault.ph',
    status: 'Full-time',
    salary: 60000,
    role: 'Head of R&D',
    bio: 'Leads plant science and product development with a focus on sustainable substrates.',
    location: 'Manila',
    linkedin: '#'
  },
  {
    empNo: 102,
    fullName: 'Ara Valdez',
    gender: 'Female',
    email: 'ara@verdantvault.ph',
    status: 'Full-time',
    salary: 45000,
    role: 'Product Designer',
    bio: 'Designs VerdantVault’s planter systems and UX for smart-monitoring apps.',
    location: 'Bacolod',
    linkedin: '#'
  },
  {
    empNo: 103,
    fullName: 'Nico Perez',
    gender: 'Male',
    email: 'nico@verdantvault.ph',
    status: 'Part-time',
    salary: 25000,
    role: 'Customer Support',
    bio: 'Supports clients with installation, troubleshooting, and training.',
    location: 'Cebu',
    linkedin: '#'
  },
  {
    empNo: 104,
    fullName: 'Liza dela Cruz',
    gender: 'Female',
    email: 'liza@verdantvault.ph',
    status: 'Contract',
    salary: 35000,
    role: 'Landscape Consultant',
    bio: 'Specializes in rooftop layout optimization and plant selection.',
    location: 'Quezon City',
    linkedin: '#'
  },
  {
    empNo: 105,
    fullName: 'Sam Rivera',
    gender: 'Non-binary',
    email: 'sam@verdantvault.ph',
    status: 'Full-time',
    salary: 48000,
    role: 'Operations',
    bio: 'Oversees logistics, supply chain, and vendor partnerships.',
    location: 'Manila',
    linkedin: '#'
  },
  {
    empNo: 106,
    fullName: 'Jasmine Ong',
    gender: 'Female',
    email: 'jasmine@verdantvault.ph',
    status: 'Full-time',
    salary: 42000,
    role: 'Marketing Specialist',
    bio: 'Creates campaigns that advocate for urban sustainability.',
    location: 'Pasig',
    linkedin: '#'
  },
  {
    empNo: 107,
    fullName: 'Carlo Espiritu',
    gender: 'Male',
    email: 'carlo@verdantvault.ph',
    status: 'Full-time',
    salary: 52000,
    role: 'Lead Installer',
    bio: 'Supervises rooftop installations and on-site assessments.',
    location: 'Makati',
    linkedin: '#'
  },
  {
    empNo: 108,
    fullName: 'Tina Magbanua',
    gender: 'Female',
    email: 'tina@verdantvault.ph',
    status: 'Part-time',
    salary: 30000,
    role: 'Content Writer',
    bio: 'Writes articles, care guides, and customer education materials.',
    location: 'Cavite',
    linkedin: '#'
  },
  {
    empNo: 109,
    fullName: 'Darryl Moreno',
    gender: 'Male',
    email: 'darryl@verdantvault.ph',
    status: 'Full-time',
    salary: 47000,
    role: 'Field Technician',
    bio: 'Handles planter repairs, sensor replacements, and maintenance tasks.',
    location: 'QC',
    linkedin: '#'
  },
  {
    empNo: 110,
    fullName: 'Elaine Gutierrez',
    gender: 'Female',
    email: 'elaine@verdantvault.ph',
    status: 'Full-time',
    salary: 43000,
    role: 'Community Manager',
    bio: 'Manages customer communities and sustainability workshops.',
    location: 'Taguig',
    linkedin: '#'
  },
  {
    empNo: 111,
    fullName: 'Jiro Tan',
    gender: 'Male',
    email: 'jiro@verdantvault.ph',
    status: 'Contract',
    salary: 27000,
    role: 'Graphics & Branding',
    bio: 'Develops brand visuals and packaging for product lines.',
    location: 'Mandaluyong',
    linkedin: '#'
  },
  {
    empNo: 112,
    fullName: 'Rhea Lumibao',
    gender: 'Female',
    email: 'rhea@verdantvault.ph',
    status: 'Full-time',
    salary: 66000,
    role: 'Finance Manager',
    bio: 'Ensures efficient budgeting, project costing, and financial planning.',
    location: 'Pasay',
    linkedin: '#'
  },
  {
    empNo: 113,
    fullName: 'Marco Ybañez',
    gender: 'Male',
    email: 'marco@verdantvault.ph',
    status: 'Full-time',
    salary: 39000,
    role: 'Data Analyst',
    bio: 'Analyzes sensor output to improve water usage and plant performance.',
    location: 'Makati',
    linkedin: '#'
  },
  {
    empNo: 114,
    fullName: 'Hannah Cruz',
    gender: 'Female',
    email: 'hannah@verdantvault.ph',
    status: 'Part-time',
    salary: 12000,
    role: 'Research Intern',
    bio: 'Assists in plant growth experiments and documentation.',
    location: 'Manila',
    linkedin: '#'
  },
  {
    empNo: 115,
    fullName: 'Leo Fernandez',
    gender: 'Male',
    email: 'leo@verdantvault.ph',
    status: 'Full-time',
    salary: 51000,
    role: 'Software Engineer',
    bio: 'Builds mobile app integrations for VerdantVault smart sensors.',
    location: 'Taguig',
    linkedin: '#'
  }
];


  get visibleEmployees() {
    const q = this.filter.trim().toLowerCase();
    if (!q) return this.employees;
    return this.employees.filter(e =>
      String(e.empNo).includes(q) ||
      e.fullName.toLowerCase().includes(q) ||
      e.role.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      (e.location || '').toLowerCase().includes(q)
    );
  }

  // NEW: compute initials from full name (safe for template)
  getInitials(fullName: string): string {
    if (!fullName) return '';
    const parts = fullName.trim().split(/\s+/);
    const initials = parts.map(p => p[0] || '').slice(0, 2).join('');
    return initials.toUpperCase();
  }
}
