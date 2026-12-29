'use client';

import { useState } from 'react';

/** Tap a brick and it turns red; the last red one turns white again. */
export function BrickGame() {
  const [red, setRed] = useState(4);
  return (
    <div className="board" role="group" aria-label="Red Brick White Brick game">
      {Array.from({ length: 9 }, (_, i) => (
        <button key={i} type="button" aria-label={`Brick ${i + 1}`} aria-pressed={red === i} onClick={() => setRed(i)} />
      ))}
    </div>
  );
}
