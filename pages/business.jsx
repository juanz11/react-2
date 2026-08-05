import dynamic from 'next/dynamic';

const BusinessPortal = dynamic(() => import('../BusinessPortal.jsx'), { ssr: false });

export default function BusinessPage() {
  return <BusinessPortal startScreen="dash" />;
}
