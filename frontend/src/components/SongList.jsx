import SongRow from './SongRow';

const SongList = ({ songs }) => (
    <div className="catalog-table-wrap">
        <table className="data-table data-table-burgundy">
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Назва</th>
                    <th scope="col">Виконавець</th>
                    <th scope="col">Альбом</th>
                    <th scope="col">Рік</th>
                    <th scope="col">Тривалість</th>
                </tr>
            </thead>
            <tbody>
                {songs.map((song) => (
                    <SongRow key={song.song_id} song={song} />
                ))}
            </tbody>
        </table>
    </div>
);

export default SongList;
