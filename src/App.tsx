import { useState, useEffect } from 'react';
import { PageNumber, AnswersState } from './types';
import { GlobalBackground, TimeOfDay } from './components/GlobalBackground';
import { AudioControls } from './components/AudioControls';
import { Page1SecretDoor } from './components/Page1SecretDoor';
import { Page2Journey } from './components/Page2Journey';
import { Page3Questionnaire } from './components/Page3Questionnaire';
import { Page4Promises } from './components/Page4Promises';
import { Page5Certificate } from './components/Page5Certificate';
import { ResponseHistoryModal } from './components/ResponseHistoryModal';
import { MessageSquareHeart, Sun, Moon, Sunset, Sunrise, Clock } from 'lucide-react';
import { fetchRealtimeResponses } from './services/realtimeSync';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageNumber>(PageNumber.PAGE_1);
  const [_userAnswers, setUserAnswers] = useState<AnswersState | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [timeMode, setTimeMode] = useState<TimeOfDay>('auto');
  const [responseCount, setResponseCount] = useState<number>(0);

  // Check for responses on load and every 15 seconds
  useEffect(() => {
    const checkResponses = async () => {
      try {
        const { responses } = await fetchRealtimeResponses();
        setResponseCount(responses.length);
      } catch {}
    };
    checkResponses();
    const interval = setInterval(checkResponses, 15000);
    return () => clearInterval(interval);
  }, [isHistoryOpen]);

  // Block right-click context menu and inspect element shortcuts
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === 'IMG' || target?.closest('.allow-context-menu') || target?.closest('.allow-pointer-events')) {
        return true;
      }
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+I / Cmd+Option+I (Inspect)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.keyCode === 73)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+J / Cmd+Option+J (Console)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'J' || e.key === 'j' || e.keyCode === 74)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+C / Cmd+Option+C (Inspect Element selection tool)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c' || e.keyCode === 67)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+U / Cmd+Option+U (View Source)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'U' || e.key === 'u' || e.keyCode === 85)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+S / Cmd+S (Save)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'S' || e.key === 's' || e.keyCode === 83)) {
        e.preventDefault();
        return false;
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handlePage1Complete = () => {
    setCurrentPage(PageNumber.PAGE_2);
  };

  const handlePage2Complete = () => {
    setCurrentPage(PageNumber.PAGE_3);
  };

  const handlePage3Complete = (answers: AnswersState) => {
    setUserAnswers(answers);
    setCurrentPage(PageNumber.PAGE_4);
  };

  const handlePage4Complete = () => {
    setCurrentPage(PageNumber.PAGE_5);
  };

  const handleRestart = () => {
    setUserAnswers(null);
    setCurrentPage(PageNumber.PAGE_1);
  };

  const cycleTimeMode = () => {
    const modes: TimeOfDay[] = ['auto', 'morning', 'afternoon', 'evening', 'night'];
    const nextIdx = (modes.indexOf(timeMode) + 1) % modes.length;
    setTimeMode(modes[nextIdx]);
  };

  const getTimeIcon = () => {
    switch (timeMode) {
      case 'morning':
        return <Sunrise className="w-4 h-4 text-amber-300" />;
      case 'afternoon':
        return <Sun className="w-4 h-4 text-yellow-300" />;
      case 'evening':
        return <Sunset className="w-4 h-4 text-orange-400" />;
      case 'night':
        return <Moon className="w-4 h-4 text-indigo-300" />;
      default:
        return <Clock className="w-4 h-4 text-sky-300" />;
    }
  };

  const getTimeLabel = () => {
    switch (timeMode) {
      case 'morning':
        return 'Morning Sun';
      case 'afternoon':
        return 'Afternoon Sun';
      case 'evening':
        return 'Cool Evening';
      case 'night':
        return 'Night Sky & Moon';
      default:
        return 'Auto Sky';
    }
  };

  return (
    <div className="relative min-h-screen w-full artistic-bg text-white font-sans-body overflow-x-hidden selection:bg-pink-500/30 selection:text-pink-200">
      {/* Persistent Global Background Canvas */}
      <GlobalBackground forcedTimeMode={timeMode} />

      {/* Top Left Controls Header */}
      <div className="fixed top-4 left-4 z-50 flex items-center gap-2">
        <button
          onClick={() => setIsHistoryOpen(true)}
          className="glass-pill px-3.5 py-2 rounded-full flex items-center gap-2 text-xs font-medium text-pink-200 hover:text-white hover:bg-white/20 transition-all duration-300 shadow-lg cursor-pointer border border-pink-400/30 relative"
          title="View Dhanushka's Answer History"
        >
          <MessageSquareHeart className="w-4 h-4 text-pink-400 animate-pulse" />
          <span className="hidden sm:inline">Answers History</span>
          {responseCount > 0 && (
            <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-pink-600 text-white text-[10px] font-bold shadow-[0_0_8px_rgba(236,72,153,0.8)] animate-bounce">
              {responseCount}
            </span>
          )}
        </button>

        <button
          onClick={cycleTimeMode}
          className="glass-pill px-3.5 py-2 rounded-full flex items-center gap-2 text-xs font-medium text-blue-200 hover:text-white hover:bg-white/20 transition-all duration-300 shadow-lg cursor-pointer border border-blue-400/30"
          title="Cycle Sky Time (Morning / Afternoon / Evening / Night / Auto)"
        >
          {getTimeIcon()}
          <span>{getTimeLabel()}</span>
        </button>
      </div>

      {/* Persistent Floating Audio Controls */}
      <AudioControls />

      {/* Response History Modal */}
      <ResponseHistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />

      {/* Main Page Stage Router */}
      <main className="relative z-10 w-full min-h-screen flex items-center justify-center">
        {currentPage === PageNumber.PAGE_1 && (
          <Page1SecretDoor onComplete={handlePage1Complete} />
        )}

        {currentPage === PageNumber.PAGE_2 && (
          <Page2Journey onComplete={handlePage2Complete} />
        )}

        {currentPage === PageNumber.PAGE_3 && (
          <Page3Questionnaire onComplete={handlePage3Complete} />
        )}

        {currentPage === PageNumber.PAGE_4 && (
          <Page4Promises
            onComplete={handlePage4Complete}
            onBack={() => setCurrentPage(PageNumber.PAGE_3)}
          />
        )}

        {currentPage === PageNumber.PAGE_5 && (
          <Page5Certificate
            onRestart={handleRestart}
            onBack={() => setCurrentPage(PageNumber.PAGE_4)}
          />
        )}
      </main>

      {/* Discrete Navigation Indicator & Footer at bottom */}
      <footer className="fixed bottom-3 left-0 right-0 z-40 flex flex-col items-center justify-center gap-1.5 opacity-80">
        <div className="flex items-center justify-center gap-2 bg-black/40 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {[
            { page: PageNumber.PAGE_1, label: 'Door' },
            { page: PageNumber.PAGE_2, label: 'Story' },
            { page: PageNumber.PAGE_3, label: 'Questions' },
            { page: PageNumber.PAGE_4, label: 'Promises' },
            { page: PageNumber.PAGE_5, label: 'Certificate' },
          ].map(({ page, label }) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentPage === page
                  ? 'w-8 bg-pink-400 shadow-[0_0_8px_#ec4899]'
                  : 'w-2.5 bg-white/30 hover:bg-white/60'
              }`}
              title={`Slide: ${label}`}
            />
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono pointer-events-none">
          Crafted for Dhanushka ❤️ With Love
        </p>
      </footer>
    </div>
  );
}

