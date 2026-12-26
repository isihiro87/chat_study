// Security: dangerouslySetInnerHTML is used with static TypeScript data only (no user input or API data).
// If data sources become dynamic, implement HTML sanitization (e.g., DOMPurify).
import { memo } from 'react';
import { motion } from 'framer-motion';
import type { ChatCharacter } from '../../data/history-chat/types';
import { plainLabel } from '../../utils/ruby';
import { renderMathInHtml } from '../../utils/math-formula';

interface ChatMessageProps {
  side: 'left' | 'right';
  character: ChatCharacter;
  column: number;
  text: string;
  expression?: string;
}

export const ChatMessage = memo(function ChatMessage({
  side,
  character,
  column,
  text,
}: ChatMessageProps) {
  const isLeft = side === 'left';

  const avatarPosition = column * 25 + '%' + ' ' + (isLeft ? 'top' : 'bottom');

  const processedHtml = renderMathInHtml(text);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`flex gap-2 px-3 py-2 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* アバター */}
      <div className="flex flex-col items-center gap-1">
        <div
          aria-hidden="true"
          className="h-10 w-10 rounded-full border border-black/5"
          style={{
            backgroundImage: 'url(/images/chat-avatars.webp)',
            backgroundPosition: avatarPosition,
            backgroundSize: '500% 200%',
          }}
        />
        <span
          className="max-w-[80px] truncate text-[10px] text-gray-500"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          {plainLabel(character.name)}
        </span>
      </div>

      {/* 吹き出し */}
      <div className="flex max-w-[72%] flex-col gap-1.5">
        <div
          className={`relative rounded-2xl px-4 py-2.5 ${
            isLeft
              ? 'rounded-tl-sm bg-white shadow-sm'
              : 'rounded-tr-sm bg-[#d9f1e5] shadow-sm'
          }`}
        >
          <p
            className="text-sm leading-relaxed text-gray-800"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
            dangerouslySetInnerHTML={{ __html: processedHtml }}
          />
        </div>
      </div>
    </motion.div>
  );
});
