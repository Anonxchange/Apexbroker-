import { useEffect, useState } from 'react';

export function SvgSprite() {
  const [spriteMarkup, setSpriteMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    fetch('/data/svg-sprite.svg')
      .then((res) => (res.ok ? res.text() : ''))
      .then((markup) => {
        if (active && markup) {
          setSpriteMarkup(markup);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!spriteMarkup) return null;

  return (
    <div
      aria-hidden="true"
      style={{ display: 'none' }}
      dangerouslySetInnerHTML={{ __html: spriteMarkup }}
    />
  );
}
