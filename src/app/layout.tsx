import type { Metadata } from 'next';
import '@/shared/styles/globals.css';
import '@/shared/styles/fontawesome/css/all.min.css';
import { ThemeProvider } from '@/shared/ui/providers/theme-provider';
import UserProviderWrapper from '@/shared/providers/user-provider-wrapper';
import React from 'react';

export const metadata: Metadata = {
  title: 'Портал доступов',
  description: 'Портал доступов',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="ru">
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <UserProviderWrapper>{children}</UserProviderWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
