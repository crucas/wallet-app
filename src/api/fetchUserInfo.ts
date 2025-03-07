export interface UserInfo {
  balance: Balance;
  transactions: Transaction[];
}

export interface Balance {
  cardBalance: number;
  cardLimit: number;
  dailyPoints: number;
}

export interface Transaction {
  id: number;
  name: string;
  description: string;
  amount: number;
  commission?: number;
  type: "Payment" | "Credit";
  status: "Pending" | "Approved";
  authorizedUser?: string;
  date: string;
}

const fetchTransactions = async (): Promise<UserInfo> => {
  const response = await fetch("/data.json");
  const data = await response.json();
  return data;
};

export default fetchTransactions;
