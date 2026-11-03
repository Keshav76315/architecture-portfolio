import './LoginPage.css';

export default function LoginPage() {
  return (
    <div className="login-page" id="admin-login-page">
      <div className="login-page__card">
        <h1 className="login-page__title">STUDIO ECLECEA</h1>
        <p className="login-page__subtitle label-md">Admin Portal</p>

        <form className="login-page__form" onSubmit={(e) => e.preventDefault()}>
          <div className="login-page__field">
            <label className="input-label" htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              className="input-field"
              placeholder="architecture@studioeclecea.com"
              required
            />
          </div>
          <div className="login-page__field">
            <label className="input-label" htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              className="input-field"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary login-page__btn" id="login-submit">
            Login
          </button>
        </form>

        <p className="login-page__note label-md">Encrypted Access Only</p>
      </div>
    </div>
  );
}
