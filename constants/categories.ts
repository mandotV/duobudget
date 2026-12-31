export const expenseCategories = [
  "Groceries",
  "Dining",
  "Transport",
  "Bills & Utilities",
  "Shopping",
  "Health",
  "Home",
  "Entertainment",
  "Other",
] as const;

export type ExpenseCategory = (typeof expenseCategories)[number];

export const paymentAccounts = [
  "GCash",
  "Maya",
  "BDO",
  "SeaBank",
  "BPI",
  "Cash",
] as const;

export type PaymentAccount = (typeof paymentAccounts)[number];

export const monthlyBudgetLimitsCentavos: Record<ExpenseCategory, number> = {
  Groceries: 1_200_000,
  Dining: 600_000,
  Transport: 400_000,
  "Bills & Utilities": 1_000_000,
  Shopping: 500_000,
  Health: 300_000,
  Home: 400_000,
  Entertainment: 300_000,
  Other: 300_000,
};
