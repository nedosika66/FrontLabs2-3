import SongList from '../components/SongList';
import useSongsPage from '../hooks/useSongsPage';

const SongsPage = () => {
    const {
        errorMessage,
        loading,
        reload,
        songs,
    } = useSongsPage();

    if (loading) {
        return <p className="catalog-loading">Завантаження каталогу пісень…</p>;
    }

    return (
        <section className="catalog-page songs-page">
            <header className="catalog-page-header">
                <h1>Пісні</h1>
                <button onClick={reload} type="button">
                    Оновити
                </button>
            </header>
            {errorMessage ? (
                <p className="error" role="alert">
                    {errorMessage}
                </p>
            ) : null}
            <SongList songs={songs} />
        </section>
    );
};

export default SongsPage;
