export interface Employee {
  id: string;
  name: string;
  avatar: number;
}

export interface Redemption {
  id: string;
  employeeId: string;
  employeeName: string;
  timestamp: number;
  monthYear: string;
}

export interface AppData {
  months: Record<string, {
    monthYear: string;
    redemptions: Redemption[];
  }>;
}
