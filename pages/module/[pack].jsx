import dynamic from 'next/dynamic';
import { CONFIGS } from '../../index.jsx';

const ModuleConsole = dynamic(() => import('../../ModuleConsole.jsx'), { ssr: false });

export default function ModulePage({ pack }) {
  const config = CONFIGS[pack];
  if (!config) return <div style={{ padding: 24, fontFamily: 'Inter, sans-serif' }}>Módulo no encontrado: {pack}</div>;
  return <ModuleConsole config={config} defaultRole={config.defaultRole} startScreen={config.defaultScreen} />;
}

export function getStaticPaths() {
  return { paths: Object.keys(CONFIGS).map((pack) => ({ params: { pack } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { pack: params.pack } };
}
