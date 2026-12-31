export type PaidBy = "Ana" | "Miguel";

export type SplitType = "shared" | "ana-personal" | "miguel-personal";

export type ReceivedBy = "Ana" | "Miguel" | "Shared";

export interface Expense {
  id: string;
  title: string;
  amountCentavos: number;
  category: string;
  paidBy: PaidBy;
  split: SplitType;
  account: string;
  date: string; // YYYY-MM-DD
}

export interface Income {
  id: string;
  source: string;
  amountCentavos: number;
  receivedBy: ReceivedBy;
  date: string; // YYYY-MM-DD
}

export interface Goal {
  id: string;
  title: string;
  kind:
    | "Emergency fund"
    | "Sinking fund"
    | "MP2 (Pag-IBIG)"
    | "Travel"
    | "Big purchase";
  targetCentavos: number;
  savedCentavos: number;
  dueDate: string; // YYYY-MM-DD
}

export interface Investment {
  id: string;
  name: string;
  kind: "PSE stock" | "UITF / mutual fund" | "MP2" | "Crypto" | "Other";
  investedCentavos: number;
  currentCentavos: number;
}

export interface CardAccount {
  id: string;
  nickname: string;
  bank: string;
  last4: string;
  balanceCentavos: number;
  creditLimitCentavos?: number;
  owner: "Ana" | "Miguel" | "Shared";
}
