import dynamic from 'next/dynamic';

const InternationalAndAdmin = dynamic(() => import('../InternationalAndAdmin.jsx'), { ssr: false });

export default function AdminPage() {
  return <InternationalAndAdmin startScreen="req" />;
}
