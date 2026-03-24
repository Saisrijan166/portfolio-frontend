// src/app/home/page.tsx

import HomeClient from './HomeClient';

export const metadata = {
  title: `${process.env.NEXT_PUBLIC_APP_ADMIN_OS_NAME || 'SrijanOS'} — Home`,
};

export default function HomeDesktopPage() {
  return <HomeClient />;
}
