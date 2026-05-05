const Logout = ({ disabled, onLogout }) => (
    <button
        disabled={disabled}
        onClick={onLogout}
        type="button"
    >
        Sign out
    </button>
);

export default Logout;
