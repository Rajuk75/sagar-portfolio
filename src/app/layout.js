import { Bricolage_Grotesque, Manrope, Playfair_Display } from 'next/font/google';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const body = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
const serif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['italic', 'normal'],
  display: 'swap',
});

export const metadata = {
  title: 'Sagar Gupta | मेरी कहानी का हर पन्ना, शिवा bhaiya के नाम',
  description: 'Sagar Gupta — मेरी कहानी का हर पन्ना, शिवा bhaiya के नाम',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${serif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
