
function Users() {
  return (
    <main id="main-content">
      <section aria-labelledby="users-heading">
        <h1 id="users-heading">Users Page</h1>
        <p>Manage registered users here.</p>

        <table>
          <caption>User Information</caption>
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
    </main>
  );
}

export default Users;
