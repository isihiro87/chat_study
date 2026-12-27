import { useState } from 'react';
import type { ImageContent } from '../../data/history-chat/types';
import terrainMaps from '../../utils/terrainMaps.json';
import { ChatImageBlock } from './ChatImageBlock';

export function RegionalMap({
  id,
  location,
}: {
  id: string;
  location: ImageContent;
}) {
  const terrain = (terrainMaps as Record<string, Omit<ImageContent, 'type'>>)[
    id
  ];
  const [physical, setPhysical] = useState(false);
  const current = physical && terrain ? terrain : location;
  return (
    <section
      aria-label="地域の地図"
      onClick={(event) => event.stopPropagation()}
    >
      {terrain && (
        <div className="mx-3 mt-3 flex gap-1 rounded-xl border border-teal-100 bg-white p-1">
          {[
            id.startsWith('geo1-') ? '国の位置' : '都道府県',
            '山・川・地形',
          ].map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={physical === !!i}
              onClick={() => setPhysical(!!i)}
              className="min-h-10 flex-1 rounded-lg text-sm font-bold text-teal-800 aria-pressed:bg-teal-700 aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <ChatImageBlock key={current.src} {...current} map />
    </section>
  );
}
