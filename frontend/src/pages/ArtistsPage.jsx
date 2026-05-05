import ArtistList from '../components/ArtistList';
import useArtistsPage from '../hooks/useArtistsPage';

const ArtistsPage = () => {
    const {
        artists,
        errorMessage,
        loading,
        reload,
    } = useArtistsPage();

    if (loading) {
        return <p className="catalog-loading">Завантаження каталогу артистів…</p>;
    }

    return (
        <section className="catalog-page artists-page">
            <header className="catalog-page-header">
                <h1>Артисти</h1>
                <button onClick={reload} type="button">
                    Оновити
                </button>
            </header>
            {errorMessage ? (
                <p className="error" role="alert">
                    {errorMessage}
                </p>
            ) : null}
            <ArtistList artists={artists} />
        </section>
    );
};

export default ArtistsPage;
