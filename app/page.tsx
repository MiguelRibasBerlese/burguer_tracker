'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimate } from 'framer-motion';
import { RotateCcw, Users, TrendingUp, ShieldCheck, Calendar } from 'lucide-react';
import {
  EMPLOYEES, MONTHLY_LIMIT, formatMonthYear,
  getCurrentMonthYear, getStats, resetMonth,
  getAvailableMonths, addRedemptionToMonth,
} from '@/lib/store';
import EmployeeCard from '@/components/EmployeeCard';
import HistoryTable from '@/components/HistoryTable';
import ProgressBar from '@/components/ProgressBar';
import ResetModal from '@/components/ResetModal';
import MonthSelector from '@/components/MonthSelector';
import Toast, { useToast } from '@/components/Toast';
import { Redemption } from '@/lib/types';

export default function Home() {
  const currentMonthYear = getCurrentMonthYear();

  const [tab, setTab] = useState<'employees' | 'history'>('employees');
  const [selectedMonth, setSelectedMonth] = useState(currentMonthYear);
  const [availableMonths, setAvailableMonths] = useState<string[]>([currentMonthYear]);
  const [stats, setStats] = useState({
    total: 0,
    remaining: MONTHLY_LIMIT,
    byEmployee: {} as Record<string, number>,
    redemptions: [] as Redemption[],
  });
  const [showReset, setShowReset] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const { toasts, addToast, removeToast } = useToast();
  const [logoScope, logoAnimate] = useAnimate();

  const isCurrentMonth = selectedMonth === currentMonthYear;

  useEffect(() => {
    const interval = setInterval(() => {
      logoAnimate(logoScope.current, { rotate: [0, -8, 8, -4, 4, 0] }, { duration: 0.6 });
    }, 5000);
    return () => clearInterval(interval);
  }, [logoAnimate, logoScope]);

  const refresh = () => {
    setStats(getStats(selectedMonth));
    setAvailableMonths(getAvailableMonths());
  };

  useEffect(() => { refresh(); }, [selectedMonth]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const onScroll = () => {
      const current = window.scrollY;
      const goingDown = current > lastScrollY.current && current > 60;
      header.style.transform = goingDown ? 'translateY(-100%)' : 'translateY(0)';
      lastScrollY.current = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleRedeem = (employeeId: string) => {
    const result = addRedemptionToMonth(employeeId, selectedMonth);
    addToast(result.message, result.success ? 'success' : 'error');
    refresh();
  };

  const handleReset = () => {
    resetMonth(selectedMonth);
    setShowReset(false);
    addToast(`${formatMonthYear(selectedMonth)} resetado!`, 'info');
    refresh();
  };

  const availableColor =
    stats.remaining === 0 ? '#ef4444' : stats.remaining <= 3 ? '#f59e0b' : '#10b981';

  const statCards = [
    { label: 'Disponíveis', value: stats.remaining, icon: <ShieldCheck size={18} />, color: availableColor },
    { label: 'Usados',        value: stats.total,   icon: <TrendingUp size={18} />,  color: '#a374f0' },
    { label: 'Limite mensal', value: MONTHLY_LIMIT, icon: <Calendar size={18} />,    color: '#555' },
    { label: 'Funcionários',  value: EMPLOYEES.length, icon: <Users size={18} />,    color: '#555' },
  ];

  return (
    <>
      <div className="grid-bg" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* Header */}
      <header
        ref={headerRef}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          backdropFilter: 'blur(12px)',
          background: 'rgba(8,8,8,0.85)',
          borderBottom: '1px solid rgba(133,71,228,0.15)',
          transform: 'translateY(0)',
          transition: 'transform 0.3s ease',
          willChange: 'transform',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <span ref={logoScope} style={{ fontSize: 24, display: 'inline-block' }}>🍔</span>
            <span className="font-grotesk" style={{
              fontSize: 20, fontWeight: 700,
              background: 'linear-gradient(90deg, #ffffff, #a374f0)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Burger Tracker</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Seletor de mês */}
            <MonthSelector
              months={availableMonths}
              selected={selectedMonth}
              onChange={setSelectedMonth}
            />

            <motion.button
              whileHover={{ borderColor: 'rgba(133,71,228,0.6)', color: '#a374f0' }}
              onClick={() => setShowReset(true)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 14px', borderRadius: 10,
                border: '1px solid rgba(133,71,228,0.2)', background: 'transparent',
                color: '#666', cursor: 'pointer', fontSize: 13, fontWeight: 500,
                transition: 'color 0.2s',
              }}
            >
              <RotateCcw size={13} />
              <span className="header-right-chip">Resetar mês</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '100px 24px 60px' }}>

        {/* Aviso mês passado */}
        <AnimatePresence>
          {!isCurrentMonth && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              style={{
                marginBottom: 20,
                padding: '10px 16px', borderRadius: 10,
                background: 'rgba(245,158,11,0.08)',
                border: '1px solid rgba(245,158,11,0.25)',
                color: '#f59e0b', fontSize: 13, fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              📅 Visualizando <strong>{formatMonthYear(selectedMonth)}</strong> — registros serão adicionados neste mês.
              <button
                onClick={() => setSelectedMonth(currentMonthYear)}
                style={{
                  marginLeft: 'auto', fontSize: 12, color: '#f59e0b',
                  background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)',
                  borderRadius: 6, padding: '2px 8px', cursor: 'pointer', fontWeight: 600,
                }}
              >
                Voltar ao atual
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero */}
        <div style={{ marginBottom: 40 }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 14px', borderRadius: 999,
              border: '1px solid rgba(133,71,228,0.35)',
              background: 'rgba(133,71,228,0.08)', marginBottom: 20,
            }}
          >
            <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#8547e4', display: 'inline-block' }} />
            <span style={{ fontSize: 13, color: '#a374f0', fontWeight: 500 }}>{formatMonthYear(selectedMonth)}</span>
          </motion.div>

          <h1 className="font-grotesk" style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 700, lineHeight: 1.1, marginBottom: 14 }}>
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              style={{ color: '#fff', display: 'block' }}
            >Controle de</motion.span>
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              style={{
                background: 'linear-gradient(135deg, #8547e4, #c4a0f8)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                display: 'block',
              }}
            >Hambúrgueres</motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ color: '#555', fontSize: 15 }}
          >
            15 hambúrgueres por mês · 9 funcionários · Histórico completo preservado
          </motion.p>
        </div>

        {/* Stat cards */}
        <div className="stats-grid">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.07, duration: 0.35 }}
              className="glass-card"
              style={{ padding: 20 }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 11, color: '#444', fontWeight: 600,
                marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>
                <span style={{ color: s.color, opacity: 0.8 }}>{s.icon}</span>
                {s.label}
              </div>
              <div className="font-grotesk" style={{ fontSize: 36, fontWeight: 700, color: s.color, lineHeight: 1 }}>
                {s.value}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          style={{ marginBottom: 32 }}
        >
          <ProgressBar total={stats.total} remaining={stats.remaining} />
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {[
            { key: 'employees', label: '🧑‍💼 Funcionários' },
            { key: 'history',   label: '📋 Histórico' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as typeof tab)}
              className={tab === t.key ? 'purple-btn' : ''}
              style={{
                padding: '10px 20px', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer',
                border: tab === t.key ? 'none' : '1px solid rgba(133,71,228,0.2)',
                background: tab === t.key ? undefined : 'transparent',
                color: tab === t.key ? 'white' : '#666',
              }}
            >{t.label}</button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {tab === 'employees' && (
            <motion.div
              key="employees"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="employee-grid"
            >
              {EMPLOYEES.map((emp, i) => (
                <EmployeeCard
                  key={emp.id}
                  employee={emp}
                  count={stats.byEmployee[emp.id] ?? 0}
                  disabled={stats.remaining === 0}
                  onRedeem={() => handleRedeem(emp.id)}
                  index={i}
                />
              ))}
            </motion.div>
          )}

          {tab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="glass-card"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              <HistoryTable redemptions={stats.redemptions} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showReset && (
          <ResetModal
            currentCount={stats.total}
            onConfirm={handleReset}
            onClose={() => setShowReset(false)}
          />
        )}
      </AnimatePresence>

      <Toast toasts={toasts} onRemove={removeToast} />
    </>
  );
}
