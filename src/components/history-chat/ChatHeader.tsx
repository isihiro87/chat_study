import { ArrowLeft, Clock, Home } from 'lucide-react';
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
  icon,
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

  return (
    <header className="flex-shrink-0">
      {/* メインヘッダー */}
      <div
        className="px-4 pb-3 pt-4"
        style={{
          background: 'linear-gradient(135deg, #2C1810, #4A2520)',
        }}
      >
        <div className="flex items-center gap-3">
          {/* 戻るボタン */}
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 active:bg-white/30"
            aria-label="戻る"
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>

          {/* タイトル */}
          <div className="flex flex-1 items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <div>
              <h1
                className="text-base font-bold text-white"
                style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
              >
                {plainLabel(title)}
              </h1>
              <p
                className="text-xs text-white/70"
                style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
              >
                {plainLabel(subtitle)}
              </p>
            </div>
          </div>

          {/* バッジエリア */}
          <div className="flex items-center gap-2">
            {estimatedMinutes > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white/90">
                <Clock className="h-3 w-3" />約{estimatedMinutes}分
              </span>
            )}
            {subject && (
              <Link
                className="whitespace-nowrap rounded-full bg-white/15 px-2 py-1 text-xs font-medium text-white"
                to={`/subjects/${subject.id}/`}
              >
                中学{subject.name}
              </Link>
            )}
            <button
              onClick={() => navigate('/')}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 active:bg-white/30"
              aria-label="ホーム"
            >
              <Home className="h-4 w-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      {subject && era && topic && (
        <nav
          className="flex justify-between gap-2 bg-white px-4 py-2 text-xs font-bold text-amber-900"
          aria-label="関連教材"
        >
          <a href="/practice/chats/">‹ チャット解説一覧</a>
          <Link
            to={`/subjects/${subject.id}/eras/${era.id}/topics/${topic.id}/`}
          >
            この単元を復習する ›
          </Link>
        </nav>
      )}
      {/* プログレスバー + 進捗テキスト */}
      <div className="relative">
        <div className="h-1 w-full bg-gray-200">
          <div
            className="h-full bg-amber-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="absolute right-2 top-1.5">
          <span
            className="text-[10px] font-medium text-gray-400"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          >
            {progress}%
          </span>
        </div>
      </div>
    </header>
  );
}
