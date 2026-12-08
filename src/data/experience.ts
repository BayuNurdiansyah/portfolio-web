// color: purple | lime | green | pink
export type Role = { title: string; when: string; points: string[] };
export type Stop = {
  when: string; title: string; org: string; color: string;
  kind: 'job' | 'learning';
  points?: string[]; roles?: Role[]; defaultRole?: number; tags: string[];
};

export const journey: Stop[] = [
  {
    when: 'Jan 2026 - Present',
    title: 'Web Developer',
    org: 'PT. Umat Mandiri Berkemajuan',
    color: 'purple',
    kind: 'job',
    points: [
      'Develop, enhance and maintain university platforms, including academic information systems, HR management and campus payroll.',
      'Manage end-to-end deployment, pushing code updates and system upgrades to client servers with minimal disruption.',
      'Analyze client requirements and turn complex campus operations into reliable custom features.',
      'Maintain legacy systems with the team while migrating them to Laravel and React.',
    ],
    tags: ['Laravel', 'React', 'MySQL', 'Linux servers', 'Git'],
  },
  {
    when: 'Completed Jan 2026',
    title: 'AWS re/Start, Batch 13',
    org: 'Amazon Web Services',
    color: 'lime',
    kind: 'learning',
    points: [
      'Cloud fundamentals program covering Linux, networking, security and core AWS services such as EC2, S3, IAM and RDS.',
    ],
    tags: ['AWS', 'Linux', 'Networking'],
  },
  {
    when: 'Jun 2022 - Aug 2025',
    title: 'Intern to Middle Web Developer',
    org: 'CV Karya Hidup Sentosa',
    color: 'pink',
    kind: 'job',
    defaultRole: 2,
    roles: [
      {
        title: 'Intern',
        when: 'Jun 2022 - Jun 2023',
        points: [
          'Helped build HR web applications, including the daily work report (LHK Pekerja) system and changes to barcode-based attendance.',
          'Learned PHP fundamentals, MVC architecture and framework basics under team supervision.',
          'Worked hands-on with PostgreSQL, MySQL and Oracle for data management and reporting.',
          'Learned how ERP ties HR, accounting and operations together, and used Git day to day.',
        ],
      },
      {
        title: 'Junior Web Developer',
        when: 'Jun 2023 - Jan 2024',
        points: [
          'Built and maintained HR applications for employee leave, overtime, catering and work accident (CAR) monitoring.',
          'Shipped features for data input, monitoring, reporting and approval workflows used in daily HR operations.',
          'Handled database updates and maintenance requests from internal departments.',
          'Fixed bugs and optimized internal systems for stability and performance.',
        ],
      },
      {
        title: 'Middle Web Developer',
        when: 'Jan 2024 - Aug 2025',
        points: [
          'Developed and maintained standardized internal applications for HR and accounting.',
          'Designed and enforced UI/UX and system standards so apps looked and behaved consistently across departments.',
          'Built staff payroll calculation and internal goods and services ordering, frontend and backend.',
          'Worked with system analysts and end users to turn business needs into technical solutions.',
          'Implemented PHP cron automation and improved architecture, workflows and performance from user feedback.',
        ],
      },
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'PostgreSQL', 'Oracle', 'Cron jobs'],
  },
];

export const milestones = [
  { year: '2026', text: 'Completed the AWS re/Start program (Batch 13), covering Linux, networking, security and core AWS services.' },
  { year: '2024', text: 'Started a Bachelor of Informatics at Universitas Mercu Buana Yogyakarta, studying alongside full-time work.' },
  { year: '2022', text: 'Won 1st place at LKS Cyber Security (Klaten regency level) and started my first role as a web developer intern.' },
  { year: '2019', text: 'Began System Informatics, Network and Application at SMK Negeri 2 Klaten.' },
];
