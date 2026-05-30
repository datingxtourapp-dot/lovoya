import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface PolaroidCardProps {
  id?: string;
  src: string;
  alt: string;
  title: string;
  rotation?: string;
  taped?: boolean;
  pinned?: boolean;
  badge?: string;
  className?: string;
  children?: ReactNode;
}

export default function PolaroidCard({
  id,
  src,
  alt,
  title,
  rotation = 'rotate-0',
  taped = false,
  pinned = false,
  badge,
  className = '',
  children,
}: PolaroidCardProps) {
  return (
    <motion.div
      id={id}
      whileHover={{ scale: 1.03, y: -6, rotate: rotation.includes('-') ? '-1deg' : '1deg', transition: { duration: 0.2 } }}
      className={`relative bg-white p-4 pb-6 polaroid-shadow transition-shadow hover:shadow-2xl border border-gray-100/50 ${rotation} ${className}`}
      style={{ transformOrigin: 'center' }}
    >
      {/* Tape Effect */}
      {taped && (
        <div className="absolute -top-4 left-1/3 -translate-x-1/2 w-24 h-6 bg-amber-500/15 border-l border-r border-amber-600/10 rotate-[-4deg] tape-highlight shadow-[0_1px_2px_rgba(0,0,0,0.02)] z-10 before:content-[''] before:absolute before:-left-1 before:top-0 before:w-2 before:h-full before:bg-[radial-gradient(rgba(0,0,0,0.05)_1px,transparent_1px)] before:bg-[size:3px_3px] after:content-[''] after:absolute after:-right-1 after:top-0 after:w-2 after:h-full after:bg-[radial-gradient(rgba(0,0,0,0.05)_1px,transparent_1px)] after:bg-[size:3px_3px]" />
      )}

      {/* Push Pin Effect */}
      {pinned && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-red-500 shadow-md relative border border-red-600">
            <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white/40 rounded-full" />
          </div>
          <div className="w-1 h-3 bg-neutral-300 -mt-1 shadow-sm" />
        </div>
      )}

      {/* Main Image Container */}
      <div className="relative overflow-hidden bg-neutral-100 aspect-[4/3] w-full">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
        />
        {badge && (
          <div className="absolute top-2 right-2 bg-clay text-white px-2 py-0.5 text-[10px] font-mono tracking-wider uppercase rounded-sm shadow-sm z-10">
            {badge}
          </div>
        )}
      </div>

      {/* Polaroid Title / Handwritten Captions */}
      <div className="mt-4 text-center select-none">
        <span className="font-cursive text-2xl md:text-3xl text-neutral-800 leading-none inline-block">
          {title}
        </span>
        {children && <div className="mt-2 text-xs text-neutral-500 font-sans">{children}</div>}
      </div>
    </motion.div>
  );
}
