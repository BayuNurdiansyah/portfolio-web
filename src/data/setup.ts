// Daily driver. screenshot: taruh file di public/setup/ lalu isi path, contoh '/setup/pc.webp'. Kosong = ilustrasi.
export type Tool = { name: string; icon?: string; href?: string };
export const devices = [
  {
    name: 'Desktop PC',
    role: 'Main workstation, dual monitor',
    color: 'purple',
    os: 'CachyOS',
    screenshot: '',
    tags: [
      { name: 'CachyOS', icon: 'file:cachyos' },
      { name: 'Wayland', icon: 'si:wayland' },
      { name: 'Serpantinum shell', icon: 'si:github', href: 'https://github.com/ilyamiro/serpantinum' },
    ] as Tool[],
    note: 'An Arch-based distro tuned for performance, running a Wayland desktop with the Serpantinum shell.',
  },
  {
    name: 'Laptop',
    role: 'On the go, security labs',
    color: 'green',
    os: 'Kali Linux',
    screenshot: '',
    tags: [
      { name: 'Kali Linux', icon: 'kalilinux' },
      { name: 'Windows', icon: 'windows11' },
      { name: 'Dual boot', icon: '' },
    ] as Tool[],
    note: 'Kali Linux for networking and security practice, with Windows on a second partition for everything else.',
  },
];
export const bridge = {
  text: 'Both machines sit side by side and share one keyboard and mouse through Lintas, the Rust tool I built for exactly this setup.',
  href: 'https://github.com/BayuNurdiansyah/lintas',
};
