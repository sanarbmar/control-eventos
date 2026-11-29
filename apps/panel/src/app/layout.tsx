import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Control de eventos',
  description:
    'Panel de administración del sistema de control de acceso a eventos',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
