
type Data = Array<Record<string, string | number>>
type SortBy = string

function drawTable(data: Data, sortBy: SortBy): string {
  const sorted = data.toSorted((a, b) => {
    if (a[sortBy] <= b[sortBy]) return -1;
    if (a[sortBy] >= b[sortBy]) return 1;
    return 0;
  });

  const columns = Object.keys(data[0]);

  const headers = columns.map((_, i) =>
    String.fromCharCode(65 + i)
  );

  const widths = columns.map((col, i) => {
    const maxContent = Math.max(
      headers[i].length,
      ...sorted.map(row => String(row[col]).length)
    );
    return maxContent;
  });

  const buildSeparator = () => {
    return `+${widths.map(w => '-'.repeat(w + 2)).join('+')}+`;
  }

  const buildRow = (values: String[]) => {
    return `${values.map((val, i) => `| ${val}${' '.repeat(widths[i] - String(val).length)} `).join('')}|
`;
  }

  let table = '';
  table += buildSeparator() + '\n';
  table += buildRow(headers);
  table += buildSeparator() + '\n';

  for (const row of sorted) {
    table += buildRow(columns.map(c => String(row[c])));
  }

  table += buildSeparator();
  console.log(table)
  return table;
}


// Mira el ejemplo para ver cómo debes dibujar la tabla:

console.log(drawTable(
  [
    { name: 'Charlie', city: 'New York' },
    { name: 'Alice', city: 'London' },
    { name: 'Bob', city: 'Paris' }
  ],
  'name'
))
// +--------+---------+
// +---------+----------+
// | A       | B        |
// +---------+----------+
// | Alice   | London   |
// | Bob     | Paris    |
// | Charlie | New York |
// +---------+----------+

console.log(drawTable(
  [
    { gift: 'Book', quantity: 5 },
    { gift: 'Music CD', quantity: 1 },
    { gift: 'Doll', quantity: 10 }
  ],
  'quantity'
))
// +----------+----+
// | A        | B  |
// +----------+----+
// | Music CD | 1  |
// | Book     | 5  |
// | Doll     | 10 |
// +----------+----+

console.log(drawTable([
  { a: 2, b: 'Y', c: 'X' },
  { a: 1, b: 'Z', c: 'W' },
  { a: 3, b: 'A', c: 'B' }
], 'a'))