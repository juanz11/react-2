import dynamic from 'next/dynamic';

const DriverApp = dynamic(() => import('../DriverApp.jsx'), { ssr: false });

export default function DriverPage() {
  return <DriverApp startScreen="dash" />;
}
