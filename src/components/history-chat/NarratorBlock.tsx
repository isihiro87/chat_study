// Security: dangerouslySetInnerHTML is used with static TypeScript data only (no user input or API data).
import { motion } from 'framer-motion';
import { renderMathInHtml } from '../../utils/math-formula';

interface NarratorBlockProps {
  text: string;
  art?: React.CSSProperties;
}

export function NarratorBlock({ text, art }: NarratorBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-3 my-3"
    >
      <div className="flow-root rounded-xl bg-white shadow-sm px-3 py-3">
        {art && (
          <span
            aria-hidden="true"
            className="float-left mr-3 mt-1 block size-10 mix-blend-multiply"
            style={art}
          />
        )}
        <p
          className="mb-1 text-xs font-bold text-stone-500"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          ナレーション
        </p>
        <p
          className="text-sm leading-relaxed text-gray-700"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          dangerouslySetInnerHTML={{ __html: renderMathInHtml(text) }}
        />
      </div>
    </motion.div>
  );
}
