import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BJJ Premium Gis | National Heritage',
  description: 'Premium Brazilian Jiu-Jitsu Kimonos featuring national and mythological aesthetics.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
