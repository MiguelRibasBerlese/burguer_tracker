'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Redemption } from '@/lib/types';
import { formatDate } from '@/lib/store';

interface Props {
  redemptions: Redemption[];
}

export default function HistoryTable({ redemptions }: Props) {
  const sorted = [...redemptions].sort((a, b) => b.timestamp - a.timestamp);
  const total = redemptions.length;

  if (sorted.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}
      >
        <div style={{ fontSize: 48, marginBottom: 12 }}>🍔</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Nenhum registro ainda</div>
        <div style={{ fontSize: 14 }}>Registre o primeiro hambúrguer do mês!</div>
      </motion.div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: '1px solid rgba(133,71,228,0.15)' }}>
            {['#', 'Funcionário', 'Data e hora'].map(h => (
              <th key={h} style={{
                padding: '12px 16px', textAlign: 'left',
                color: '#555', fontWeight: 600, fontSize: 11,
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {sorted.map((r, i) => {
              const initials = r.employeeName.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
              return (
                <motion.tr
                  key={r.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  style={{ borderBottom: '1px solid rgba(133,71,228,0.07)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(133,71,228,0.06)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '12px 16px', color: '#555', fontWeight: 600 }}>{total - i}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6230b8, #8547e4)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: 'white', flexShrink: 0,
                      }}>{initials}</div>
                      <span style={{ fontWeight: 500 }}>{r.employeeName}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#666' }}>{formatDate(r.timestamp)}</td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}
