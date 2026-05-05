import ArtistRow from './ArtistRow';

const ArtistList = ({ artists }) => (
    <div className="catalog-table-wrap">
        <table className="data-table data-table-burgundy">
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Псевдонім</th>
                    <th scope="col">Імʼя</th>
                    <th scope="col">Рік народження</th>
                    <th scope="col">Місто</th>
                    <th scope="col">Країна</th>
                    <th scope="col">Слухачі</th>
                </tr>
            </thead>
            <tbody>
                {artists.map((artist) => (
                    <ArtistRow key={artist.artist_id} artist={artist} />
                ))}
            </tbody>
        </table>
    </div>
);

export default ArtistList;
