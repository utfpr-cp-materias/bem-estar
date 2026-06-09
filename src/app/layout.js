import { AuthProvider } from '@/contexts/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Poppins } from 'next/font/google';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Bem-Estar App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        className={poppins.className}
        suppressHydrationWarning={true}
        style={{ margin: 0, padding: 0, boxSizing: 'border-box' }}
      >
        <AuthProvider>
          {children}
          <ToastContainer />
        </AuthProvider>
      </body>
    </html>
  );
}