import { ArrowLeft, ChevronDown, Home } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { allTopics, getEra } from '../../data/subjects/registry';
import { getSubject } from '../../data/subjects';
import { plainLabel } from '../../utils/ruby';

interface ChatHeaderProps {
  icon: string;
  title: string;
  subtitle: string;
  progress: number; // 0-100
  estimatedMinutes: number; // 推定読了時間（分）
}

export function ChatHeader({
  title,
  subtitle,
  progress,
  estimatedMinutes,
}: ChatHeaderProps) {
  const navigate = useNavigate();
  const { chatId } = useParams();
  const topic = allTopics.find((t) => t.chatId === chatId);
  const era = topic && getEra(topic.eraId);
  const subject = era && getSubject(era.subjectId);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const panel = menu.current;
    if (!panel) return;
    panel.open = false;
    function dismiss(event: Event) {
      if (panel?.open && !panel.contains(event.target as Node))
        panel.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (panel?.open && event.key === 'Escape') {
        panel.open = false;
        panel.querySelector('summary')?.focus();
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [chatId]);

  return (
    <header className="shrink-0 bg-[#FAF9F6] text-stone-700">
      <div className="flex items-center gap-1 px-2 pt-1">
        <button
          aria-label="戻る"
          className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-stone-200"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <details ref={menu} className="relative min-w-0 flex-1">
          <summary className="flex min-h-10 cursor-pointer list-none items-center justify-center gap-1">
            <h1 className="text-center text-sm font-bold leading-snug">
              {plainLabel(title)}
            </h1>
            <ChevronDown size={14} className="shrink-0 text-stone-500" />
          </summary>
          <div className="absolute inset-x-0 top-full z-30 rounded-xl border border-stone-200 bg-white p-4 text-xs shadow-lg">
            <p>
              {plainLabel(subtitle)} ・ 約{estimatedMinutes}分
            </p>
            {subject && era && topic && (
              <nav
                aria-label="関連教材"
                className="mt-2 grid gap-1 font-bold text-teal-800"
              >
                <a className="py-2" href="/practice/chats/">
                  チャット解説一覧
                </a>
                <Link
                  className="py-2"
                  to={
                    '/subjects/' +
                    subject.id +
                    '/eras/' +
                    era.id +
                    '/topics/' +
                    topic.id +
                    '/'
                  }
                >
                  この単元を復習する
                </Link>
                <Link className="py-2" to={'/subjects/' + subject.id + '/'}>
                  中学{subject.name}の単元一覧
                </Link>
              </nav>
            )}
          </div>
        </details>
        <Link
          aria-label="ホーム"
          className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-stone-200"
          to="/"
        >
          <Home size={17} />
        </Link>
      </div>
      <div
        className="h-0.5 bg-stone-200"
        role="progressbar"
        aria-label="学習の進み具合"
        aria-valuenow={progress}
      >
        <div
          className="h-full bg-teal-600 transition-all"
          style={{ width: progress + '%' }}
        />
      </div>
    </header>
  );
}
