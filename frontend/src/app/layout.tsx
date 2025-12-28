'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Minecraft Panel - Dark</title>
        <meta name="description" content="Minecraft Server Management Panel" />
      </head>
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
