import dynamic from 'next/dynamic';

const PlatformApp = dynamic(() => import('../PlatformApp.jsx'), { ssr: false });

export default function PlatformPage() {
  return <PlatformApp startScreen="signin" />;
}
