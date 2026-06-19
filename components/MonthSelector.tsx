'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { formatMonthYear, getCurrentMonthYear } from '@/lib/store';

interface Props {
  months: string[];
  selected: string;
  onChange: (month: string) => void;
}

export default function MonthSelector({ months, selected, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = getCurrentMonthYear();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <motion.button
        whileHover={{ borderColor: 'rgba(133,71,228,0.6)' }}
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 14px', borderRadius: 999,
          border: '1px solid rgba(133,71,228,0.35)',
          background: 'rgba(133,71,228,0.08)',
          color: '#a374f0', fontSize: 13, fontWeight: 500,
          cursor: 'pointer',
        }}
      >
        {formatMonthYear(selected)}
        {selected === current && (
          <span style={{
            fontSize: 10, background: '#8547e4', color: 'white',
            padding: '1px 6px', borderRadius: 999, fontWeight: 700,
          }}>atual</span>
        )}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex' }}
        >
          <ChevronDown size={13} />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute', top: 'calc(100% + 8px)', right: 0,
              background: '#111', border: '1px solid rgba(133,71,228,0.25)',
              borderRadius: 12, overflow: 'hidden',
              minWidth: 180, zIndex: 200,
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            }}
          >
            {months.map(m => (
              <button
                key={m}
                onClick={() => { onChange(m); setOpen(false); }}
                style={{
                  width: '100%', padding: '10px 14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: m === selected ? 'rgba(133,71,228,0.12)' : 'transparent',
                  border: 'none', color: m === selected ? '#a374f0' : '#888',
                  fontSize: 13, fontWeight: m === selected ? 600 : 400,
                  cursor: 'pointer', textAlign: 'left',
                  borderBottom: '1px solid rgba(133,71,228,0.07)',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => { if (m !== selected) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(133,71,228,0.06)'; }}
                onMouseLeave={e => { if (m !== selected) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {formatMonthYear(m)}
                  {m === current && (
                    <span style={{
                      fontSize: 9, background: '#8547e4', color: 'white',
                      padding: '1px 5px', borderRadius: 999, fontWeight: 700,
                    }}>atual</span>
                  )}
                </span>
                {m === selected && <Check size={13} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
