export const profile = {
  name: 'Ameer Mousavi',
  role: 'Senior frontend engineer',
  location: 'Tehran, Iran',
  email: 'me@ameer.ir',
  site: 'https://ameer.ir',
  cv: '/ameer-mousavi-cv.pdf',
  vcard: '/ameer-mousavi.vcf',
  pitch:
    'I build fast, data-heavy web apps with React, Vue and Node.js: dashboards, crawlers and the small tools people end up using every day.',
};

export type SocialIcon = 'mail' | 'linkedin' | 'github' | 'telegram' | 'x' | 'instagram';

export const socials: { label: string; handle: string; href: string; icon: SocialIcon }[] = [
  { label: 'LinkedIn', handle: 'ameer-mousavi', href: 'https://www.linkedin.com/in/ameer-mousavi', icon: 'linkedin' },
  { label: 'GitHub', handle: 'ameer', href: 'https://github.com/ameer', icon: 'github' },
  { label: 'Telegram', handle: 'ameer_mp', href: 'https://t.me/ameer_mp', icon: 'telegram' },
  { label: 'X', handle: 'ameer_mousavi', href: 'https://x.com/ameer_mousavi', icon: 'x' },
  { label: 'Instagram', handle: 'ameer_mousavi', href: 'https://instagram.com/ameer_mousavi', icon: 'instagram' },
];

export const vcardText = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Mousavi;Ameer;;;',
  'FN:Ameer Mousavi',
  'TITLE:Senior Frontend Engineer',
  'EMAIL;TYPE=INTERNET:me@ameer.ir',
  'URL:https://ameer.ir',
  'ADR;TYPE=WORK:;;;Tehran;;;Iran',
  'X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/ameer-mousavi',
  'X-SOCIALPROFILE;TYPE=github:https://github.com/ameer',
  'X-SOCIALPROFILE;TYPE=telegram:https://t.me/ameer_mp',
  'END:VCARD',
].join('\r\n');

/** Short vCard for the QR code: fewer fields keep the code coarse enough to scan from a screen. */
export const qrVcardText = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Mousavi;Ameer',
  'FN:Ameer Mousavi',
  'EMAIL:me@ameer.ir',
  'URL:https://ameer.ir',
  'END:VCARD',
].join('\n');
