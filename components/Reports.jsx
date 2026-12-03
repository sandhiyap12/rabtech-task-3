
function Reports() {
  return (
    <main id="main-content">
      <section aria-labelledby="reports-heading">
        <h1 id="reports-heading">Reports Page</h1>
        <p>View dashboard reports here.</p>

        <table>
          <caption>Monthly Reports</caption>
          <thead>
            <tr>
              <th scope="col">Report ID</th>
              <th scope="col">Report Name</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>101</td>
              <td>Sales Report</td>
              <td>Completed</td>
            </tr>
            <tr>
              <td>102</td>
              <td>User Report</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Reports;
