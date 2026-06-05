import styles from './Todo.module.css';
import { useState } from 'react'; 

export default function Todo() {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Odrobić lekcje', isCompleted: false },
        { id: 2, text: 'Zrobić pranie', isCompleted: false },
        { id: 3, text: 'Przeczytać rozdział książki', isCompleted: false },
    ]);

    const toggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className={styles.todoContainer}>
            <h2 className={styles.title}>Lista zadań</h2>
            <ul className={styles.list}>
                {tasks.map((task) => (
                    <li key={task.id} className={styles.item}>

                        <input
                            type="checkbox"
                            checked={task.isCompleted}
                            onChange={() => toggleComplete(task.id)}
                            className={styles.checkbox}
                        />

                       
                        <span className={`${styles.text} ${task.isCompleted ? styles.completed : ''}`}>
                            {task.text}
                        </span>

                        <button
                            onClick={() => deleteTask(task.id)}
                            className={styles.deleteButton}
                        >
                            Usuń
                        </button>

                    </li>
                ))}
            </ul>
        </div>
    );
}