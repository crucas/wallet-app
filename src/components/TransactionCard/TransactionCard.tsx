import styles from './TransactionCard.module.css';
import { Transaction } from '../../api/fetchUserInfo';
import { FC } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import getRandomDarkColor from '../../utils/getRandomDarkColor';
import getTransactionIcon from '../../utils/getTransactionIcon';
import formatTransactionDate from '../../utils/formatTransactionDate';
import { useNavigate } from 'react-router-dom';

interface TransactionCardProps {
    transaction: Transaction;
}

const TransactionCard: FC<TransactionCardProps> = ({ transaction }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/transaction/${transaction.id}`);
    };

    return (
        <div className={styles.card} onClick={handleClick}>
            <div className={styles.iconWrapper} style={{ backgroundColor: getRandomDarkColor() }}>
                <FontAwesomeIcon icon={getTransactionIcon(transaction.type)} size="xl" />
            </div>

            <div className={styles.contentWrapper}>
                <div className={styles.mainRow}>
                    <span className={styles.title}>{transaction.name}</span>
                    <span className={styles.amount}>
                        {transaction.type === "Payment" && '+'}
                        ${transaction.amount.toFixed(2)}
                    </span>
                </div>

                <div className={styles.descriptionRow}>
                    <div className={styles.description}>
                        {transaction.status === "Pending" && <span className={styles.pending}>Pending - </span>}
                        {transaction.description || transaction.name}
                    </div>
                </div>

                <div className={styles.date}>
                    {transaction.authorizedUser && `${transaction.authorizedUser} - `}
                    {formatTransactionDate(transaction.date)}
                </div>
            </div>
            <div className={styles.chevronWrapper}>
                <span className={styles.chevron}>›</span>
            </div>
        </div>
    );
};

export default TransactionCard;