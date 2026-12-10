// Ditampilkan sebagai kartu bento per kategori.
// icon: nama folder devicon, 'si:<nama>' (simple-icons), 'lh:<nama>' (lobehub). Kosong = inisial.
// wide: kartu mengambil 2 kolom
export type Tool = { name: string; icon?: string };
export type Group = { group: string; note: string; color: string; wide?: boolean; items: Tool[] };

export const stack: Group[] = [
  { group: 'Backend', note: 'Where I spend most of my day', color: 'pink', wide: true, items: [
    { name: 'PHP', icon: 'php' }, { name: 'Laravel', icon: 'laravel' }, { name: 'Go', icon: 'go' },
    { name: 'Node.js', icon: 'nodejs' }, { name: 'CodeIgniter', icon: 'codeigniter' },
    { name: 'REST APIs', icon: 'si:postman' }, { name: 'Telegram Bot API', icon: 'si:telegram' }, { name: 'Midtrans', icon: 'file:midtrans' }, { name: 'Rust', icon: 'rust' },
  ]},
  { group: 'Frontend', note: 'Interfaces people use daily', color: 'purple', items: [
    { name: 'React', icon: 'react' }, { name: 'TypeScript', icon: 'typescript' }, { name: 'JavaScript', icon: 'javascript' },
    { name: 'Tailwind CSS', icon: 'tailwindcss' }, { name: 'Bootstrap', icon: 'bootstrap' }, { name: 'jQuery', icon: 'jquery' },
    { name: 'Kendo UI', icon: 'si:progress' }, { name: 'HTML & CSS', icon: 'html5' },
  ]},
  { group: 'Databases', note: 'Relational, from design to tuning', color: 'green', items: [
    { name: 'MySQL', icon: 'mysql' }, { name: 'MariaDB', icon: 'mariadb' },
    { name: 'PostgreSQL', icon: 'postgresql' }, { name: 'Oracle PL/SQL', icon: 'oracle' },
  ]},
  { group: 'DevOps and cloud', note: 'Shipping and keeping it running', color: 'lime', wide: true, items: [
    { name: 'GitLab CI/CD', icon: 'gitlab' }, { name: 'Docker', icon: 'docker' }, { name: 'Nginx', icon: 'nginx' },
    { name: 'Ubuntu', icon: 'ubuntu' }, { name: 'aaPanel', icon: 'file:aapanel' }, { name: 'cPanel', icon: 'cpanel' },
    { name: 'Cloudflare', icon: 'cloudflare' }, { name: "Let's Encrypt SSL", icon: 'si:letsencrypt' }, { name: 'AWS', icon: 'amazonwebservices' },
    { name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' },
  ]},
  { group: 'AI-assisted development', note: 'Agents, rules and guardrails', color: 'pink', items: [
    { name: 'Claude Code', icon: 'lh:claudecode-color' }, { name: 'Cursor', icon: 'lh:cursor' },
    { name: 'Codex', icon: 'lh:codex-color' }, { name: 'MCP', icon: 'lh:mcp' },
  ]},
  { group: 'Machine learning', note: 'Classic ML, notebook to model', color: 'yellow', items: [
    { name: 'Python', icon: 'python' }, { name: 'scikit-learn', icon: 'scikitlearn' },
    { name: 'pandas', icon: 'pandas' }, { name: 'Google Colab', icon: 'lh:colab-color' },
  ]},
  { group: 'Tools', note: 'Everyday kit', color: 'purple', items: [
    { name: 'Postman', icon: 'postman' }, { name: 'Vite', icon: 'vitejs' }, { name: 'npm', icon: 'npm' },
  ]},
];

export const concepts = ['OOP', 'MVC', 'Legacy modernization', 'ERP system design', 'Approval workflows', 'Cron automation', 'Zero-downtime releases', 'Manual QA testing'];
