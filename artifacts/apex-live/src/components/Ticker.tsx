import React from 'react';

export function Ticker({ messages }: { messages: string[] }) {
  return (
    <div className="h-[36px] w-full bg-card border-t border-border flex items-center overflow-hidden shrink-0 relative z-20">
      {/* Red accent block on the left */}
      <div className="h-full w-2 bg-racing-red shrink-0 z-20" />
      
      <div className="flex-1 relative flex items-center h-full overflow-hidden">
        {/* Fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

        <div className="flex whitespace-nowrap animate-ticker items-center w-max">
          {/* We render two identical blocks to scroll exactly 50% seamlessly */}
          <div className="flex items-center shrink-0">
            {messages.map((msg, idx) => (
              <React.Fragment key={`a-${idx}`}>
                <span className="text-sm font-bold tracking-widest text-white/80 mx-8 uppercase">
                  {msg}
                </span>
                <span className="text-racing-red font-bold opacity-50">/</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex items-center shrink-0">
            {messages.map((msg, idx) => (
              <React.Fragment key={`b-${idx}`}>
                <span className="text-sm font-bold tracking-widest text-white/80 mx-8 uppercase">
                  {msg}
                </span>
                <span className="text-racing-red font-bold opacity-50">/</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
