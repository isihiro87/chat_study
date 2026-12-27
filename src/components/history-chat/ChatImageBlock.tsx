import type { Experiment } from '../../utils/experimentNotes';
import { memo, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageLightbox } from '../common/ImageLightbox';

export const weatherSources: Record<string, [string, string]> = {
  '/images/chat/jma-winter.webp': ['2401', '1月25日'],
  '/images/chat/jma-rain.webp': ['2406', '6月24日'],
  '/images/chat/jma-typhoon.webp': ['2408', '8月26日'],
};

interface ChatImageBlockProps {
  src: string;
  alt: string;
  caption?: string;
  experiment?: Experiment;
  map?: boolean;
}

export const ChatImageBlock = memo(function ChatImageBlock({
  src,
  alt,
  caption,
  experiment,
  map,
}: ChatImageBlockProps) {
  const weather = weatherSources[src];
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // loading="lazy" はスクロールコンテナ内で発火しない場合があるため、
  // Intersection Observer で手動管理する
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasError && isLoaded) {
      setIsLightboxOpen(true);
    }
  };

  return (
    <>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-3 my-2 overflow-hidden rounded-2xl bg-white shadow-sm"
      >
        {experiment && (
          <h3 className="border-b border-teal-100 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-950">
            <span className="mr-2 rounded bg-teal-700 px-1.5 py-0.5 text-xs text-white">
              実験
            </span>
            {experiment.title}
          </h3>
        )}
        <div className="relative flex justify-center p-3">
          {hasError ? (
            <div className="flex h-[160px] w-full items-center justify-center rounded-lg bg-gray-50">
              <div className="text-center">
                <span className="text-3xl">🖼️</span>
                <p
                  className="mt-1 text-xs text-gray-400"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
                >
                  {alt}
                </p>
              </div>
            </div>
          ) : (
            <div className="relative flex h-[clamp(145px,27dvh,225px)] w-full items-center justify-center">
              {shouldLoad && (
                <img
                  ref={imgRef}
                  src={src}
                  alt={alt}
                  className={`h-full w-full cursor-pointer object-contain transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onClick={handleImageClick}
                  onLoad={() => setIsLoaded(true)}
                  onError={() => setHasError(true)}
                />
              )}
              {!isLoaded && !hasError && (
                <div className="flex absolute inset-0 items-center justify-center">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-200 border-t-amber-500" />
                </div>
              )}
              {isLoaded && !weather && !map && (
                <span
                  className="absolute bottom-1 right-1 text-[10px] text-gray-400"
                  style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
                >
                  AI生成
                </span>
              )}
            </div>
          )}
        </div>
        {caption && !experiment && (
          <p
            className="border-t border-gray-100 px-4 py-2 text-center text-xs text-gray-500"
            style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          >
            {caption}
          </p>
        )}
        {experiment && (
          <div className="space-y-2 border-t border-slate-100 px-3 py-3 text-[13px] leading-relaxed text-slate-800">
            <p>
              <b className="mr-2 text-teal-800">方法</b>
              {experiment.method}
            </p>
            {experiment.table && (
              <table className="w-full table-fixed text-center text-xs">
                <tbody>
                  {experiment.table.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => {
                        const Cell = r && c ? 'td' : 'th';
                        return (
                          <Cell
                            key={c}
                            className="border border-slate-200 px-0.5 py-1.5 [&:is(th)]:bg-slate-50"
                          >
                            {cell}
                          </Cell>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <p>
              <b className="mr-2 text-teal-800">結果</b>
              {experiment.result}
            </p>
            <p>
              <b className="mr-2 text-teal-800">考察</b>
              {experiment.reason}
            </p>
            {experiment.question && (
              <p className="rounded-lg bg-amber-50 p-2 font-semibold">
                {experiment.question}
              </p>
            )}
          </div>
        )}
        {weather && (
          <a
            className="block pb-3 text-center text-[11px] text-teal-800 underline"
            href={`https://www.data.jma.go.jp/yoho/data/hibiten/2024/${weather[0]}.pdf#page=2`}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            出典 気象庁「日々の天気図」2024年{weather[1]}（抜粋）
          </a>
        )}
      </motion.div>

      <AnimatePresence>
        {isLightboxOpen && (
          <ImageLightbox
            src={src}
            alt={alt}
            caption={caption}
            onClose={() => setIsLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
});
