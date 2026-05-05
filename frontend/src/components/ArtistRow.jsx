const ArtistRow = ({ artist }) => (
    <tr>
        <td>{artist.artist_id}</td>
        <td>{artist.nickname}</td>
        <td>{artist.real_name}</td>
        <td>{artist.birth_year}</td>
        <td>{artist.city ?? '—'}</td>
        <td>{artist.country ?? '—'}</td>
        <td>{artist.listeners}</td>
    </tr>
);

export default ArtistRow;
