// 一問一答の公式LINE（@824cebif）。つづもん専用のリンクは別管理。
export const OFFICIAL_LINE_URL =
  (
    import.meta.env.VITE_OFFICIAL_LINE_ADD_FRIEND_URL as string | undefined
  )?.trim() || 'https://lin.ee/wxDOngU';
