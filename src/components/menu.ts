type MenuItem = { name: string; url: string; children?: [string, string][] }
export const menu: MenuItem[] = [
  { name: 'Home', url: '/' },
  { name: 'Delegates', url: '/delegates' },
  {
    name: 'Competitions',
    url: '/competitions',
    children: [
      ['Upcoming Competitions', '/upcoming-competitions'],
      ['Past Competitions', '/past-competitions'],
      ['Midwest Records', '/midwest-records'],
    ],
  },
  {
    name: 'Organizers',
    url: '/newcompetitionprocess',
    children: [['Process & Tools', '/processes-and-tools']],
  },
  { name: 'Online Store', url: '/store' },
  {
    name: 'About',
    url: '/about',
    children: [
      ['Contact Us', '/contact'],
      ['Donate', '/donate'],
      [
        'Public Documents',
        'https://drive.google.com/drive/folders/1xewM3cZ1onSZdoqUFoJC-aXThRr2yZel?usp=drive_link',
      ],
    ],
  },
  { name: 'FAQs', url: '/faq' },
]
