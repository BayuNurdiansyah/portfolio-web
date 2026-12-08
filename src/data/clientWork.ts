// Proyek freelance untuk client. Nama client disamarkan kecuali sudah diizinkan.
// demo: isi URL demo (TODO: ganti link dummy setelah kamu hosting sendiri)
// accounts: akun demo yang ditampilkan di kartu (opsional)
export type ClientProject = {
  name: string;
  color: string;
  kind: string; // label jenis: Web app, Bot, Bug fix, ...
  client: string; // deskripsi client tanpa identitas
  problem: string;
  built: string[];
  stack: string[];
  demo?: string;
  accounts?: { role: string; login: string }[];
  note?: string; // tampil kalau tidak ada demo
};

export const clientWork: ClientProject[] = [
  {
    name: 'E-Sarpras',
    color: 'lime',
    kind: 'Web app',
    client: 'Private elementary school, Central Java',
    problem:
      'School assets were tracked on paper and spreadsheets, so nobody knew where an item was, what condition it was in, or what it was still worth.',
    built: [
      'QR labels for every item, scanned with a phone camera to open its details',
      'Loans, procurement, repairs and disposal with a request and approval flow that updates stock automatically',
      'Consumables stock and stock opname, plus straight-line depreciation',
      'Nine reports in PDF and Excel, room inventory cards and disposal minutes',
    ],
    stack: ['Laravel 12', 'Blade', 'Tailwind CSS', 'MySQL', 'Chart.js'],
    demo: 'https://sarpras.example.com', // TODO: ganti dengan link demo kamu
    accounts: [
      { role: 'Admin', login: 'admin@demo.test / demo1234' },
      { role: 'Staff', login: 'staff@demo.test / demo1234' },
    ],
  },
  {
    name: 'KREASI JOGJA',
    color: 'purple',
    kind: 'Web platform',
    client: 'Creative economy platform, Yogyakarta',
    problem:
      'Local creative businesses had no single place to show their products, services and events, and the organizer had no way to verify who was listed.',
    built: [
      'Public directory and catalog of products, services and events with filters by category, sub-sector and availability',
      'Business portal for profiles and catalog items with photos and video',
      'Admin verification for registrations and catalog items, with private business permit documents',
      'Homepage highlight slider, upcoming events, news and an editable About page',
    ],
    stack: ['Laravel', 'Blade', 'Tailwind CSS v4', 'MySQL'],
    demo: 'https://kreasi.example.com', // TODO: ganti dengan link demo kamu
    accounts: [
      { role: 'Admin', login: 'admin@demo.test / demo1234' },
      { role: 'Business owner', login: 'pelaku@demo.test / demo1234' },
    ],
  },
  {
    name: 'Digital store bot',
    color: 'green',
    kind: 'Telegram bot',
    client: 'Online digital product seller',
    problem:
      'Every order was confirmed by hand: check the transfer, then send the product. Buyers waited, and the owner had to stay online all day.',
    built: [
      'Customers pick a product and pay through a Midtrans payment link without leaving Telegram',
      'Payment webhook confirms the order and delivers the product automatically',
      'Invoices expire on their own, and buyers can cancel a pending order',
      'Admin commands to change prices and products, plus transaction history and sales recap',
    ],
    stack: ['Telegram Bot API', 'Midtrans', 'Webhooks'],
    note: 'Live demo on request, since payments run on the client account.',
  },
  {
    name: 'WhatsApp scheduler fix',
    color: 'pink',
    kind: 'Bug fix',
    client: 'Laravel app using the Fonnte WhatsApp API',
    problem:
      'Scheduled WhatsApp messages stayed queued forever and never reached anyone, with no error to explain why.',
    built: [
      'Traced the message flow from the app to the Fonnte API and logs to find the root cause',
      'Fixed the background processing so scheduled messages send on time',
      'Added error handling and logging so failed sends are easy to trace',
      'Tested end to end without changing any other feature',
    ],
    stack: ['Laravel', 'Queues and scheduler', 'Fonnte API'],
    note: 'Client codebase, so this is shown as a case study.',
  },
];
