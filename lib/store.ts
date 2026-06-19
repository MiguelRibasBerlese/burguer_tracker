import { AppData, Employee, Redemption } from './types';

export const EMPLOYEES: Employee[] = [
  { id: '1', name: 'Bela', avatar: 0 },
  { id: '2', name: 'Lucas', avatar: 1 },
  { id: '3', name: 'Soluço', avatar: 2 },
  { id: '4', name: 'Miguel', avatar: 3 },
  { id: '5', name: 'Gustavo', avatar: 4 },
  { id: '6', name: 'Sofia', avatar: 5 },
  { id: '7', name: 'Matheus', avatar: 6 },
  { id: '8', name: 'Joaquim', avatar: 7 },
  { id: '9', name: 'Stephanie', avatar: 8 },
];

export const MONTHLY_LIMIT = 15;

const STORAGE_KEY = 'burger-tracker-v1';

export function getCurrentMonthYear(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function formatMonthYear(my: string): string {
  const [year, month] = my.split('-');
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export function formatDate(ts: number): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts));
}

export function loadData(): AppData {
  if (typeof window === 'undefined') return { months: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { months: {} };
    return JSON.parse(raw) as AppData;
  } catch {
    return { months: {} };
  }
}

export function saveData(data: AppData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getCurrentMonthRedemptions(): Redemption[] {
  const data = loadData();
  const my = getCurrentMonthYear();
  return data.months[my]?.redemptions ?? [];
}

export function addRedemption(employeeId: string): { success: boolean; message: string } {
  const data = loadData();
  const my = getCurrentMonthYear();

  if (!data.months[my]) {
    data.months[my] = { monthYear: my, redemptions: [] };
  }

  const current = data.months[my].redemptions.length;
  if (current >= MONTHLY_LIMIT) {
    return { success: false, message: 'Limite mensal de hambúrgueres atingido!' };
  }

  const employee = EMPLOYEES.find(e => e.id === employeeId);
  if (!employee) return { success: false, message: 'Funcionário não encontrado.' };

  const redemption: Redemption = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    employeeId,
    employeeName: employee.name,
    timestamp: Date.now(),
    monthYear: my,
  };

  data.months[my].redemptions.push(redemption);
  saveData(data);
  return { success: true, message: `Hambúrguer registrado para ${employee.name}!` };
}

export function resetCurrentMonth(): void {
  const data = loadData();
  const my = getCurrentMonthYear();
  if (data.months[my]) {
    data.months[my].redemptions = [];
  }
  saveData(data);
}

export function getStats(monthYear: string) {
  const data = loadData();
  const redemptions = data.months[monthYear]?.redemptions ?? [];
  const total = redemptions.length;
  const remaining = Math.max(0, MONTHLY_LIMIT - total);
  const byEmployee: Record<string, number> = {};
  for (const r of redemptions) {
    byEmployee[r.employeeId] = (byEmployee[r.employeeId] ?? 0) + 1;
  }
  return { total, remaining, byEmployee, redemptions };
}

export function getAllMonths(): string[] {
  const data = loadData();
  return Object.keys(data.months).sort((a, b) => b.localeCompare(a));
}

// Retorna meses disponíveis para seleção: atual + todos com dados, sem duplicatas, ordenados
export function getAvailableMonths(): string[] {
  const current = getCurrentMonthYear();
  const withData = getAllMonths();
  const set = new Set([current, ...withData]);
  return Array.from(set).sort((a, b) => b.localeCompare(a));
}

// Reseta um mês específico
export function resetMonth(monthYear: string): void {
  const data = loadData();
  if (data.months[monthYear]) {
    data.months[monthYear].redemptions = [];
  }
  saveData(data);
}

// Adiciona redemption em um mês específico
export function addRedemptionToMonth(employeeId: string, monthYear: string): { success: boolean; message: string } {
  const data = loadData();
  if (!data.months[monthYear]) {
    data.months[monthYear] = { monthYear, redemptions: [] };
  }
  const current = data.months[monthYear].redemptions.length;
  if (current >= MONTHLY_LIMIT) {
    return { success: false, message: 'Limite mensal de hambúrgueres atingido!' };
  }
  const employee = EMPLOYEES.find(e => e.id === employeeId);
  if (!employee) return { success: false, message: 'Funcionário não encontrado.' };
  data.months[monthYear].redemptions.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    employeeId,
    employeeName: employee.name,
    timestamp: Date.now(),
    monthYear,
  });
  saveData(data);
  return { success: true, message: `Hambúrguer registrado para ${employee.name}!` };
}
