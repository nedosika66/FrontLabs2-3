import { formatDurationDisplay } from '../utils/formatDurationDisplay';

const SongRow = ({ song }) => (
    <tr>
        <td>{song.song_id}</td>
        <td>{song.title}</td>
        <td>{song.main_artist ?? '—'}</td>
        <td>{song.album ?? '—'}</td>
        <td>{song.release_year}</td>
        <td>{formatDurationDisplay(song.duration)}</td>
    </tr>
);

export default SongRow;
