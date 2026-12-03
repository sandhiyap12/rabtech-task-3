
function MainContent() {
  return (
    <main id="main-content">
      <section aria-labelledby="dashboard-title">
        <h1 id="dashboard-title">Dashboard</h1>

        <article>
          <h2>Welcome</h2>
          <p>Welcome to the Enterprise Dashboard.</p>
        </article>

        <section aria-labelledby="overview-title">
          <h2 id="overview-title">Overview</h2>
          <p>View your dashboard information here.</p>
        </section>

        <section aria-labelledby="users-title">
          <h2 id="users-title">User Details</h2>

          <table>
            <caption>Registered Users</caption>
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Rahul</td>
                <td>Admin</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Priya</td>
                <td>User</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section aria-labelledby="contact-title">
          <h2 id="contact-title">Contact Form</h2>

          <form>
            <fieldset>
              <legend>User Information</legend>

              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                required
              />

              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                required
              />

              <button type="submit">Submit</button>
            </fieldset>
          </form>
        </section>
      </section>
    </main>
  );
}

export default MainContent;
