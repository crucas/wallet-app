import { calculateDailyPoints } from "../../utils/calculatePoints";
import { useUserContext } from "../../context/UserContext";
import TransactionCard from "../../components/TransactionCard/TransactionCard";
import styles from './TransactionsList.module.css';
import { numberToKNotation } from "../../utils/numberToKNotation";
import { getCurrentDayOfSeason } from "../../utils/getCurrentDayOfSeason";

function TransactionsList() {
    const { balance, transactions, isLoading } = useUserContext();

    if (isLoading) return <p>Loading...</p>;

    const today = new Date();

    const dayOfSeason = getCurrentDayOfSeason(today);
    const dailyPoints = calculateDailyPoints(dayOfSeason);
    return (
        <div>
            <div className={styles.headerContainer}>
                <div className={styles.balanceColumn}>
                    <div className={styles.headerInfoWrapper}>
                        <h3 className={styles.header}>Card Balance</h3>
                        <span className={styles.cardBalanceAmount}>
                            ${(balance?.cardBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className={styles.secondaryText}>
                            ${((balance?.cardLimit || 0) - (balance?.cardBalance || 0)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Available
                        </span>
                    </div>
                    <div className={styles.headerInfoWrapper}>
                        <h3 className={styles.header}>Daily Points</h3>
                        <span className={styles.secondaryText}>{numberToKNotation(dailyPoints)}</span>
                    </div>
                </div>
                <div className={styles.headerInfoWrapper}>
                    <h3 className={styles.header}>No Payment Due</h3>
                    <p className={styles.secondaryText}>You've paid your {today.toLocaleString('en-US', { month: 'long' })} balance.</p>
                    <div className={styles.paymentDueTick}>✓</div>
                </div>
            </div>

            <h2 className={styles.latestTransactions}>Latest Transactions</h2>
            <ul className={styles.transactionsList}>
                {transactions?.map((t) => (
                    <li key={t.id}><TransactionCard transaction={t} /></li>
                ))}
            </ul>
        </div>
    );
}

export default TransactionsList;
