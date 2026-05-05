import { Link } from 'react-router-dom';

const UserRow = ({ user }) => (
    <tr>
        <td>{user.id}</td>
        <td>{user.username}</td>
        <td>{user.email}</td>
        <td>{user.is_staff ? 'Yes' : 'No'}</td>
        <td>{user.is_superuser ? 'Yes' : 'No'}</td>
        <td>{user.is_active ? 'Yes' : 'No'}</td>
        <td>
            <Link to={`/users/${user.id}`}>View</Link>
        </td>
    </tr>
);

export default UserRow;
