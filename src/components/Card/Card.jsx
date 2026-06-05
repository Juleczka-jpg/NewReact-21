import styles from './Button.module.css';


export default function Card() {
    return (
        <div className={styles.card} style={{ padding: '40px' }}>
            <h3>Tytuł karty</h3>
            <p>Opis.</p>
            <button className={styles.button}>
                Zielony Przycisk
            </button>
        </div>
    );
}