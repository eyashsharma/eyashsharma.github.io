type Colour = 'day' | 'night' | 'blue';

// Where two coloured parts of a page meet. lib/pixels.js draws the squares.
export const Edge = ({ from, to }: { from: Colour; to: Colour }) => <canvas className={`edge ${from} to-${to}`} aria-hidden="true" />;
