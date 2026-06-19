'use client';
import { useEffect, useRef } from 'react';
import { MONTHLY_LIMIT } from '@/lib/store';

interface Props {
  total: number;
  remaining: number;
}

// Usa scaleX em vez de width — GPU only, zero layout/reflow
export default function ProgressBar({ total, remaining }: Props) {
  const fillRef = useRef<HTMLDivElement>(null);
  const targetScale = Math.min(total / MONTHLY_LIMIT, 1);

  const color =
    remaining === 0 ? '#ef4444' : remaining <= 3 ? '#f59e0b' : '#8547e4';

  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;
    // Força frame inicial em 0 antes de animar
    el.style.transition = 'none';
    el.style.transform = 'scaleX(0)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = 'transform 1.2s cubic-bezier(0.34, 1.2, 0.64, 1), background-color 0.4s ease';
        el.style.transform = `scaleX(${targetScale})`;
      });
    });
  }, [targetScale]);

  return (
    <div className="glass-card" style={{ padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 500 }}>Hambúrgueres usados</span>
        <span className="font-grotesk" style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>
          {total} / {MONTHLY_LIMIT}
        </span>
      </div>

      <div className="progress-track">
        <div
          ref={fillRef}
          style={{
            height: '100%',
            borderRadius: 999,
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
            backgroundColor: color,
            position: 'relative',
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          {/* Shimmer — CSS animation, zero JS */}
          <div className="shimmer" />
          {total > 0 && <div className="progress-dot" />}
        </div>
      </div>

      {remaining === 0 && (
        <p style={{ color: '#ef4444', fontSize: 13, marginTop: 10, fontWeight: 500, animation: 'fadeIn 0.3s ease' }}>
          ⛔ Limite atingido! Nenhum registro disponível este mês.
        </p>
      )}
      {remaining > 0 && remaining <= 3 && (
        <p style={{ color: '#f59e0b', fontSize: 13, marginTop: 10, fontWeight: 500, animation: 'fadeIn 0.3s ease' }}>
          ⚠️ Apenas {remaining} hambúrguer{remaining > 1 ? 'es' : ''} restante{remaining > 1 ? 's' : ''}!
        </p>
      )}
    </div>
  );
}
