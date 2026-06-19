'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';

interface Props {
  currentCount: number;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ResetModal({ currentCount, onConfirm, onClose }: Props) {
  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="glass-card"
          initial={{ scale: 0.85, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.85, y: 30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          style={{ maxWidth: 420, width: '90%', padding: '32px', textAlign: 'center' }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔄</div>
          <h2 className="font-grotesk" style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>
            Resetar mês atual?
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.6 }}>
            Isso irá zerar os{' '}
            <span style={{ color: '#a374f0', fontWeight: 600 }}>{currentCount} registros</span>{' '}
            do mês atual.
          </p>
          <p style={{ color: '#555', fontSize: 13, marginBottom: 28 }}>
            ✅ O histórico de outros meses é preservado e não será apagado.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              style={{
                padding: '10px 24px', borderRadius: 10,
                border: '1px solid rgba(133,71,228,0.3)',
                background: 'transparent', color: '#888',
                cursor: 'pointer', fontWeight: 600, fontSize: 14,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><X size={14} /> Cancelar</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="purple-btn"
              onClick={onConfirm}
              style={{ padding: '10px 24px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <RotateCcw size={14} />
              Confirmar reset
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
