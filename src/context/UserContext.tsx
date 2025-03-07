import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import fetchTransactions, { Transaction, Balance } from '../api/fetchUserInfo';

interface UserContextType {
    balance: Balance | null;
    transactions: Transaction[] | null;
    isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [balance, setBalance] = useState<Balance | null>(null);
    const [transactions, setTransactions] = useState<Transaction[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userResponse = await fetchTransactions();
                setBalance(userResponse.balance);
                setTransactions(userResponse.transactions);
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    const value = {
        balance,
        transactions,
        isLoading,
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export function useUserContext() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('context error');
    }
    return context;
} 