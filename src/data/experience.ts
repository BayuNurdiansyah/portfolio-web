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
    title: 'Full-Stack Developer',
    org: 'PT. Umat Mandiri Berkemajuan (UMB Techno Creative)',
    color: 'purple',
    kind: 'job',
    points: [
      'Rewrote 5 core university platforms (academic management, outcome-based curriculum, lecturer portal, student portal and finance) from classic ASP to Laravel 13 with React, reverse-engineering undocumented business rules and migrating module by module while the systems stayed live.',
      'Delivered academic modules end to end (thesis management, graduation processing, diploma and transcript generation, SKPI), from database design to production deployment.',
      'Built a reporting dashboard with ApexCharts, DataTables and Laravel Excel, replacing manual report compilation for academic staff.',
      'Built GitLab Runner CI/CD pipelines with zero-downtime releases (symlinked releases, automated migrations, one-step rollback), cutting deploy time from 20 minutes to 2.',
      'Traced PHP-FPM overload on production VPS environments to OPcache being disabled across PHP versions, cutting average response time from about 2s to under 200ms.',
      'Audited 9 production apps that had never been version-controlled and brought them under Git; manage 7 client sites on aaPanel and Ubuntu (Nginx, multi-PHP, Docker, MySQL).',
      'Maintain HR, payroll, admissions and asset management systems across 5+ Muhammadiyah institutions, and developed Go backend services for an internal AI-related project.',
      'Designed a multi-agent AI development workflow in Claude Code (planner, implementer, QA and independent reviewer agents) with model routing, per-project rule files and guardrails, used for daily bugfix and feature work.',
    ],
    tags: ['Laravel 13', 'React', 'Go', 'GitLab CI/CD', 'Docker', 'Nginx', 'MySQL'],
  },
  {
    when: 'Oct 2026 - Present',
    title: 'Freelance Developer',
    org: 'Remote, web systems, bots, machine learning and QA',
    color: 'green',
    kind: 'job',
    points: [
      'Built a school facilities inventory system with QR labels and camera scanning, approval flows, depreciation and nine PDF/Excel reports.',
      'Built a creative economy directory platform with a business owner portal, admin verification and event listings.',
      'Rebuilt an AI-generated text detector in Python, raising accuracy from 89% to 97.9% at a 1.1% false-positive rate.',
      'Built a Telegram store bot with Midtrans payments, fixed a WhatsApp scheduler, and ran alpha testing for a research web app.',
    ],
    tags: ['Laravel', 'Python', 'scikit-learn', 'Telegram Bot API', 'Midtrans', 'QA'],
  },
  {
    when: 'Completed Jan 2026',
    title: 'AWS re/Start, Batch 13',
    org: 'Amazon Web Services',
    color: 'lime',
    kind: 'learning',
    points: [
      'Intensive, full-time cloud program covering Linux, Python, networking, security and relational databases, with hands-on work on EC2, S3, IAM, VPC and RDS.',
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
          'Assisted in developing HR applications, including a daily work report (LHK) system and barcode-based attendance enhancements.',
          'Worked with PHP MVC frameworks, Git, PostgreSQL, MySQL and Oracle Database under team supervision.',
        ],
      },
      {
        title: 'Junior Web Developer',
        when: 'Jun 2023 - Jan 2024',
        points: [
          'Developed HR web applications for employee leave, overtime, catering and work accident (CAR) monitoring, including data input, reporting and approval workflows.',
          'Handled database updates, maintenance requests and bug fixing for internal departments to keep systems stable.',
        ],
      },
      {
        title: 'Middle Web Developer',
        when: 'Jan 2024 - Aug 2025',
        points: [
          'Developed and maintained internal ERP web applications for HR and Accounting, including staff payroll calculation and internal goods and services ordering, across frontend and backend.',
          'Built multi-level approval workflows and PHP cron automation, improving architecture and performance based on user feedback.',
          'Designed and enforced UI/UX and system standards to keep applications consistent across departments.',
          'Collaborated with system analysts and end users to translate business requirements into technical solutions.',
          'Mentored 3 to 5 interns through development standards and code review.',
        ],
      },
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'PostgreSQL', 'Oracle', 'Cron jobs'],
  },
];

export const milestones = [
  { year: '2026', text: 'Completed AWS re/Start (Batch 13), joined UMB Techno Creative as a full-stack developer, and started taking freelance projects.' },
  { year: '2024', text: 'Started a Bachelor of Informatics at Universitas Mercu Buana Yogyakarta, studying alongside full-time work.' },
  { year: '2022', text: 'Won 1st place at LKS Cyber Security (Klaten regency), securing MikroTik networks, and started my first role as a web developer intern.' },
  { year: '2019', text: 'Began System Informatics, Network and Application at SMK Negeri 2 Klaten.' },
];
