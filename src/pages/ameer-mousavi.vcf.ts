import { vcardText } from '../data/profile';

export function GET() {
  return new Response(vcardText + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
}
