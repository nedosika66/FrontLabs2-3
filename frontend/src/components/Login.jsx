const Login = ({
    username,
    password,
    errorMessage,
    submitting,
    onUsernameChange,
    onPasswordChange,
    onSubmit,
}) => (
    <form className="card" onSubmit={onSubmit}>
        <h1>Sign in</h1>
        {errorMessage ? (
            <p className="error" role="alert">
                {errorMessage}
            </p>
        ) : null}
        <label htmlFor="username">
            Username
            <input
                autoComplete="username"
                id="username"
                name="username"
                onChange={onUsernameChange}
                required
                type="text"
                value={username}
            />
        </label>
        <label htmlFor="password">
            Password
            <input
                autoComplete="current-password"
                id="password"
                name="password"
                onChange={onPasswordChange}
                required
                type="password"
                value={password}
            />
        </label>
        <button disabled={submitting} type="submit">
            {submitting ? 'Signing in…' : 'Sign in'}
        </button>
    </form>
);

export default Login;
