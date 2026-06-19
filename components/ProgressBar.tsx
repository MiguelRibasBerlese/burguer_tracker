'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MONTHLY_LIMIT } from '@/lib/store';

interface Props {
  total: number;
  remaining: number;
}

export default function ProgressBar({ total, remaining }: Props) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      setWidth((total / MONTHLY_LIMIT) * 100);
    }, 100);
    return () => clearTimeout(t);
  }, [total]);

  const color =
    remaining === 0 ? '#ef4444' : remaining <= 3 ? '#f59e0b' : '#8547e4';

  return (
    <div className="glass-card" style={{ padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }}>Hambúrgueres usados</span>
        <span className="font-grotesk" style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>
          {total} / {MONTHLY_LIMIT}
        </span>
      </div>

      <div className="progress-track">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(width, 100)}%` }}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
          style={{ background: color, position: 'relative', overflow: 'hidden' }}
        >
          {/* Shimmer */}
          <motion.div
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)',
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          {/* Dot */}
          {total > 0 && <div className="progress-dot" />}
        </motion.div>
      </div>

      {remaining === 0 && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: '#ef4444', fontSize: 13, marginTop: 10, fontWeight: 500 }}
        >
          ⛔ Limite atingido! Nenhum registro disponível este mês.
        </motion.p>
      )}
      {remaining > 0 && remaining <= 3 && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: '#f59e0b', fontSize: 13, marginTop: 10, fontWeight: 500 }}
        >
          ⚠️ Apenas {remaining} hambúrguer{remaining > 1 ? 'es' : ''} restante{remaining > 1 ? 's' : ''}!
        </motion.p>
      )}
    </div>
  );
}
