
function Settings() {
  return (
    <main id="main-content">
      <section aria-labelledby="settings-heading">
        <h1 id="settings-heading">Settings Page</h1>
        <p>Manage your dashboard settings here.</p>

        <form>
          <fieldset>
            <legend>Account Settings</legend>

            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              required
            />

            <label htmlFor="notifications">
              Enable Notifications:
            </label>
            <input
              type="checkbox"
              id="notifications"
              name="notifications"
            />

            <button type="submit">Save Settings</button>
          </fieldset>
        </form>
      </section>
    </main>
  );
}

export default Settings;
