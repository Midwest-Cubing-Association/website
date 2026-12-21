const site = 'https://www.midwestcubing.org'
type MenuItem = { name: string; url: string; children?: [string, string][] }
export const menu: MenuItem[] = [
  { name: 'Home', url: '/' },
  { name: 'Delegates', url: '/delegates' },
  {
    name: 'Competitions',
    url: '/competitions',
    children: [
      ['Upcoming Competitions', site + '/upcoming-competitions'],
      ['Midwest Records', site + '/midwest-records'],
    ],
  },
  {
    name: 'Organizers',
    url: site + '/newcompetitionprocess',
    children: [['Process & Tools', site + '/processes-and-tools']],
  },
  { name: 'Online Store', url: '/store' },
  {
    name: 'About',
    url: '/about',
    children: [
      ['Contact Us', '/contact'],
      ['Donate', site + '/donate'],
      [
        'Public Documents',
        'https://drive.google.com/drive/folders/1xewM3cZ1onSZdoqUFoJC-aXThRr2yZel?usp=drive_link',
      ],
    ],
  },
  { name: 'FAQs', url: '/faq' },
]

// Keep existing resources usable during the page-by-page migration.
// Remove a mapping once that route's React page is ready.
const existing: Record<string, string> = {
  '/delegates': '/delegates',
  '/competitions': '/competitions',
  '/about': '/about',
  '/contact': '/contact-us',
  '/store': '/store',
  '/faq': '/faqs',
}
export function destination(url: string) {
  return existing[url] ? site + existing[url] : url
}
