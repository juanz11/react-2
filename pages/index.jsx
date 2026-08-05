import dynamic from 'next/dynamic';

const Website = dynamic(() => import('../Website.jsx'), { ssr: false });

export default function HomePage() {
  return <Website startPage="home" />;
}
