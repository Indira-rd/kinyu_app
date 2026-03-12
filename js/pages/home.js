import { apiGetLendings } from "../api/apiGetLendings.js";
function renderLendingRow(lending) {
  return `<tr>
    <td>${lending.who}</td>
    <td>${lending.type}</td>
    <td>${lending.details}</td>
    <td><a href="/details#${lending.id}">View</a></td>
  </tr>`;
}
function lendingTable(lendings) {
  const lendingRows = lendings.map(renderLendingRow);
  const lendingRowHtml = lendingRows.join("");
  return `
        <table>
            <thead>
            <tr>
                <th>Who</th>
                <th>Type</th>
                <th>Details</th>
                <th>Action</th>
                </tr>
            </thead>
            <tbody>
            ${lendingRowHtml}
            </tbody>
        </table>
    `;
}

function errorBanner(error) {
  return `<hgroup>
        <h2>Error Occured</h2>
        <p>${error.message}</p>
    </hgroup>`;
}
export default async function render() {
  const { error, data } = await apiGetLendings();
  if (error) {
    document.getElementById("app").innerHTML = errorBanner(error);
    return;
  }

  document.getElementById("app").innerHTML = lendingTable(data);
}
