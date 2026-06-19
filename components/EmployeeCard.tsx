'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Employee } from '@/lib/types';

interface Props {
  employee: Employee;
  count: number;
  disabled: boolean;
  onRedeem: () => void;
  index: number;
}

export default function EmployeeCard({ employee, count, disabled, onRedeem, index }: Props) {
  const [floatingEmojis, setFloatingEmojis] = useState<number[]>([]);

  const handleClick = () => {
    if (disabled) return;
    onRedeem();
    const ts = Date.now() + Math.random();
    setFloatingEmojis(prev => [...prev, ts]);
    setTimeout(() => setFloatingEmojis(prev => prev.filter(t => t !== ts)), 1000);
  };

  const initials = employee.name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
      className={`glass-card ${count > 0 ? 'glass-card-active' : ''}`}
      style={{ padding: '24px 16px', textAlign: 'center', position: 'relative' }}
    >
      {/* Avatar */}
      <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
        <div
          className={`avatar-${index % 9}`}
          style={{
            width: 64, height: 64, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 700, color: 'white',
            fontFamily: 'Space Grotesk, sans-serif',
          }}
        >
          {initials}
        </div>

        {/* Badge with spring animation */}
        <AnimatePresence>
          {count > 0 && (
            <motion.div
              key="badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              style={{
                position: 'absolute', top: -6, right: -6,
                width: 22, height: 22,
                background: 'linear-gradient(135deg, #7035cc, #8547e4)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: 'white',
                border: '2px solid #080808',
              }}
            >
              {count}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating emojis */}
        <AnimatePresence>
          {floatingEmojis.map(ts => (
            <motion.span
              key={ts}
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: -80 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{
                position: 'absolute', fontSize: 24,
                pointerEvents: 'none', zIndex: 10,
                left: '50%', transform: 'translateX(-50%)',
              }}
            >
              🍔
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <div className="font-grotesk" style={{ fontWeight: 600, fontSize: 15, marginBottom: 4, color: 'var(--text)' }}>
        {employee.name}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
        {count === 0 ? 'Nenhum este mês' : `${count} hambúrguer${count > 1 ? 'es' : ''} este mês`}
      </div>

      <motion.button
        whileHover={disabled ? {} : { scale: 1.03 }}
        whileTap={disabled ? {} : { scale: 0.97 }}
        className="purple-btn"
        onClick={handleClick}
        disabled={disabled}
        style={{ width: '100%', padding: '10px', fontSize: 13 }}
      >
        🍔 Registrar
      </motion.button>
    </motion.div>
  );
}
