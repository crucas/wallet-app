import { FC, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Transaction } from '../../api/fetchUserInfo';
import styles from './TransactionDetails.module.css';
import { useUserContext } from '../../context/UserContext';

const TransactionDetails: FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { transactions } = useUserContext();
    const [transaction, setTransaction] = useState<Transaction | null>(null);

    useEffect(() => {
        if (!id || !transactions) {
            return;
        }

        const transactionId = parseInt(id, 10);
        const foundTransaction = transactions.find(t => t.id === transactionId);

        if (foundTransaction) {
            setTransaction(foundTransaction);
        } else {
            navigate('/');
        }
    }, [id, transactions, navigate]);

    if (!transaction) {
        return <div className={styles.loading}>Loading...</div>;
    }

    return (
        <div className={styles.container}>
            <button
                className={styles.backButton}
                onClick={() => navigate('/')}
            >
                ‹
            </button>
            <div className={styles.header}>
                <div className={styles.amount}>
                    {transaction.type === "Payment" && '+'}
                    ${transaction.amount.toFixed(2)}
                </div>
                <div className={styles.merchantName}>
                    {transaction.name}
                </div>
                <div className={styles.datetime}>
                    {new Date(transaction.date).toLocaleDateString('en-US', {
                        month: 'numeric',
                        day: 'numeric',
                        year: '2-digit'
                    })}, {new Date(transaction.date).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                    })}
                </div>
            </div>

            <div className={styles.details}>
                <div>
                    <span className={styles.label}>Status: {transaction.status}</span>
                </div>
                {transaction.description && (
                    <div>
                        {transaction.authorizedUser && (
                            <span className={styles.value}>{transaction.authorizedUser} - </span>
                        )}
                        <span className={styles.value}>{transaction.description}</span>
                    </div>
                )}

                <div className={styles.totalRow}>
                    <span className={styles.label}>Total</span>
                    <span className={styles.totalAmount}>
                        {transaction.type === "Payment" && '+'}
                        ${transaction.amount.toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TransactionDetails;


