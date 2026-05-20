import { useCallback } from 'react';
import BootScreen from './components/BootScreen';
import TimeCompression from './components/TimeCompression';
import Orchestrator from './components/Orchestrator';
import StageChapter from './components/StageChapter';
import Closing from './components/Closing';
import Resources from './components/Resources';
import ProgressHUD from './components/ProgressHUD';
import { STAGES } from './data/playbook';
import { LangProvider } from './i18n/LangContext';

export default function App() {
  const handleBegin = useCallback(() => {
    document.getElementById('ch1')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <LangProvider>
      <main>
        <ProgressHUD />
        <div id="boot">
          <BootScreen onBegin={handleBegin} />
        </div>
        <TimeCompression />
        <Orchestrator />
        {STAGES.map((stage, i) => (
          <StageChapter key={stage.id} stage={stage} index={i} total={STAGES.length} />
        ))}
        <Closing />
        <Resources />
      </main>
    </LangProvider>
  );
}
