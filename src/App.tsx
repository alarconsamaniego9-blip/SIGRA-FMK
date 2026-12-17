import { AuthScreen } from './components/AuthScreen';
import { AvalesConvocatoriasScreen } from './components/AvalesConvocatoriasScreen';
import { CatalogoNormativoScreen } from './components/CatalogoNormativoScreen';
import { CenteredToast } from './components/CenteredToast';
import { KaratecaPortalScreen } from './components/KaratecaPortalScreen';
import { TribunalConsoleScreen } from './components/TribunalConsoleScreen';
import { SigraProvider, useSigra } from './context/SigraContext';

function SigraRouter() {
  const { screen } = useSigra();

  switch (screen) {
    case 'auth':
      return <AuthScreen />;
    case 'karateca-inicio':
    case 'karateca-solicitud':
    case 'karateca-curriculum':
      return <KaratecaPortalScreen />;
    case 'avales':
    case 'convocatorias':
    case 'actas':
      return <AvalesConvocatoriasScreen />;
    case 'tribunal':
      return <TribunalConsoleScreen />;
    case 'catalogo':
      return <CatalogoNormativoScreen />;
    default:
      return <AuthScreen />;
  }
}

export default function App() {
  return (
    <SigraProvider>
      <CenteredToast />
      <SigraRouter />
    </SigraProvider>
  );
}
