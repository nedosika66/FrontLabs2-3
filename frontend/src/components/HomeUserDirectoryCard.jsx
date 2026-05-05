import { Link } from 'react-router-dom';

const HomeUserDirectoryCard = ({
    canViewUserDirectoryNav,
    isAuthenticated,
}) => {
    if (canViewUserDirectoryNav) {
        return (
            <article className="home-card home-card-accent">
                <h2>Користувачі</h2>
                <p>
                    Створюйте облікові записи, змінюйте ролі та керуйте доступом без
                    виходу з Музичної Лабораторії.
                </p>
                <Link className="button-link home-card-action" to="/users">
                    Відкрити каталог
                </Link>
            </article>
        );
    }

    if (isAuthenticated) {
        return (
            <article className="home-card">
                <h2>Користувачі</h2>
                <p>
                    Каталог облікових записів доступний лише для персоналу або
                    суперкористувачів. Зверніться до адміністратора, якщо потрібні права.
                </p>
            </article>
        );
    }

    return (
        <article className="home-card">
            <h2>Користувачі</h2>
            <p>
                Увійдіть як персонал, щоб керувати обліковими записами. Для входу
                використайте картку «Сеанс».
            </p>
        </article>
    );
};

export default HomeUserDirectoryCard;
