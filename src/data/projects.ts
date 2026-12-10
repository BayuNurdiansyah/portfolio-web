// status: 'live' | 'completed' | 'building' | 'early' | 'case-study'
export type Project = {
  name: string; color: string; status: 'live' | 'completed' | 'building' | 'early' | 'case-study';
  context: string; summary: string; stack: string[];
  demo?: string; source?: string; video?: string;
};

export const projects: Project[] = [
  {
    name: 'Smart Menstrual Care',
    color: 'pink',
    status: 'live',
    context: 'Freelance, university research project',
    summary:
      'Mobile-first menstrual health education app for girls with disabilities. Staged learning modules, text-to-speech, mini games and a cycle tracker, with separate dashboards for guardians, teachers and admins. Built end to end, including role-based access and email OTP.',
    stack: ['Laravel 12', 'React', 'Vite', 'MySQL'],
    source: 'https://github.com/BayuNurdiansyah/smart-menstrual-care',
  },
  {
    name: 'Lintas',
    color: 'purple',
    status: 'completed',
    context: 'Personal, open source',
    summary:
      'Share one mouse and keyboard across Linux machines on the same network, a lighter alternative to Barrier and Lan Mouse that works on any distro. Switch by hotkey or by pushing the cursor past the screen edge.',
    stack: ['Rust', 'evdev', 'uinput'],
    source: 'https://github.com/BayuNurdiansyah/lintas',
  },
  {
    name: 'Go Potensia',
    color: 'green',
    status: 'building',
    context: 'Personal, built with a partner',
    summary:
      'Tutoring marketplace that connects parents looking for a tutor with teachers and mentors offering lessons. I designed and wrote the backend API in Go, while my partner builds the frontend.',
    stack: ['Go', 'REST API'],
    source: 'https://github.com/BayuNurdiansyah/go-potensia',
  },
  {
    name: 'Task Management',
    color: 'lime',
    status: 'building',
    context: 'Personal',
    summary:
      'Project tracker shaped around how agencies work: client, then system, then task. Checklists, meeting notes and separate views for admins, developers and project managers.',
    stack: ['TypeScript'],
  },
  {
    name: 'Campus information systems',
    color: 'green',
    status: 'case-study',
    context: 'PT. Umat Mandiri Berkemajuan',
    summary:
      'Five university platforms (academic management, outcome-based curriculum, lecturer portal, student portal and finance) rewritten from classic ASP to Laravel 13 and React while they stayed live, shipped through zero-downtime GitLab CI/CD. Client systems, so there is no public demo.',
    stack: ['Laravel 13', 'React', 'MySQL', 'GitLab CI/CD'],
  },
  {
    name: 'Manufacturing ERP',
    color: 'pink',
    status: 'case-study',
    context: 'CV Karya Hidup Sentosa',
    summary:
      'Internal ERP covering payroll, leave, overtime, catering, ordering and work accident reporting, with approval chains several levels deep. Internal system, so there is no public demo.',
    stack: ['PHP', 'MySQL', 'PostgreSQL', 'Oracle'],
  },
];
