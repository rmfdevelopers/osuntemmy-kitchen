import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

const heading = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-heading',
});

const body = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
});

export const metadata = {
  title: 'Osuntemmy Kitchen - Premium Nigerian Catering & Event Planning',
  description: 'Bringing Events to Life with Exquisite Flavors. Premium Nigerian catering, planning and rentals based in Osogbo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans antialiased bg-[#0B0503]`}>
        {children}
      </body>
    </html>
  );
}