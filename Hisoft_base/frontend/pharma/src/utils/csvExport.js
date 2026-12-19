/**
 * Converts array of objects to CSV format and initiates browser download.
 * @param {Array<Object>} data - Array of objects to export
 * @param {string} filename - Output filename (e.g. 'leads_report.csv')
 * @param {Array<{key: string, label: string}>} columns - Optional column mapping [{key: 'name', label: 'Customer Name'}]
 */
export const exportToCSV = (data, filename = 'export.csv', columns = null) => {
  if (!data || !data.length) {
    alert("No data available to export.");
    return;
  }

  // Determine headers and key mapping
  let keys = [];
  let headers = [];

  if (columns && columns.length) {
    keys = columns.map(col => col.key);
    headers = columns.map(col => col.label);
  } else {
    keys = Object.keys(data[0]);
    headers = keys.map(k => k.replace(/_/g, ' ').toUpperCase());
  }

  // Format header row
  const csvRows = [];
  csvRows.push(headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','));

  // Format data rows
  data.forEach(row => {
    const values = keys.map(key => {
      let val = row[key];
      if (val === null || val === undefined) {
        val = '';
      } else if (typeof val === 'object') {
        val = JSON.stringify(val);
      }
      return `"${String(val).replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(','));
  });

  const csvContent = "\uFEFF" + csvRows.join("\n"); // UTF-8 BOM for Excel compatibility
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
