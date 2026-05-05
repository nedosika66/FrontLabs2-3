import { Link } from 'react-router-dom';

const HomeSessionCard = ({ roleLabel, user }) => {
    if (!user) {
        return (
            <article className="home-card">
                <h2>Сеанс</h2>
                <p>Ви не увійшли в систему.</p>
                <Link className="button-link home-card-action" to="/login">
                    Увійти
                </Link>
            </article>
        );
    }

    return (
        <article className="home-card">
            <h2>Ваш обліковий запис</h2>
            <p>
                Ви увійшли як
                {' '}
                <strong>{user.username}</strong>
                {' '}
                (
                {roleLabel}
                ).
            </p>
        </article>
    );
};

export default HomeSessionCard;
