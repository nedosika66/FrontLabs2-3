import UserRow from './UserRow';

const UserTable = ({ users }) => (
    <table className="data-table">
        <thead>
            <tr>
                <th scope="col">ID</th>
                <th scope="col">Username</th>
                <th scope="col">Email</th>
                <th scope="col">Staff</th>
                <th scope="col">Superuser</th>
                <th scope="col">Active</th>
                <th scope="col">Actions</th>
            </tr>
        </thead>
        <tbody>
            {users.map((item) => (
                <UserRow key={item.id} user={item} />
            ))}
        </tbody>
    </table>
);

export default UserTable;
