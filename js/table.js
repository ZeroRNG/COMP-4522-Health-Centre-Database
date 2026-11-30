// makes a heading + table from an rpc result, used on my info and staff tools
// rowAction (optional): row => element, shown in an extra last column (buttons etc.)
export function showSection(container, title, { data, error }, rowAction) {
  const heading = document.createElement('h3');
  heading.textContent = title;
  container.appendChild(heading);

  if (error || !data.length) {
    const p = document.createElement('p');
    p.textContent = error ? 'Could not load: ' + error.message : 'Nothing to show.';
    container.appendChild(p);
    return;
  }

  const table = document.createElement('table');
  const header = table.createTHead().insertRow();
  for (const col of Object.keys(data[0])) {
    const th = document.createElement('th');
    th.textContent = col.replaceAll('_', ' ');
    header.appendChild(th);
  }
  if (rowAction) header.appendChild(document.createElement('th')).textContent = 'actions';

  const body = table.createTBody();
  for (const row of data) {
    const tr = body.insertRow();
    for (const value of Object.values(row)) tr.insertCell().textContent = value ?? '';
    if (rowAction) tr.insertCell().appendChild(rowAction(row));
  }

  // figure lets wide tables scroll
  const figure = document.createElement('figure');
  figure.appendChild(table);
  container.appendChild(figure);
}
