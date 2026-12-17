const ExcelJS = require('exceljs');
const path = require('node:path');

async function readWorksheet(sheetName, fileName = 'TestData.xlsx') {
  const workbook = new ExcelJS.Workbook();
  const filePath = path.join(__dirname, '..', 'test-data', fileName);
  await workbook.xlsx.readFile(filePath);

  const worksheet = workbook.getWorksheet(sheetName);
  if (!worksheet) {
    throw new Error(`Worksheet "${sheetName}" was not found in ${fileName}.`);
  }

  const headers = worksheet.getRow(1).values.slice(1);
  const rows = [];

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;

    const record = {};
    headers.forEach((header, index) => {
      if (header) record[String(header).trim()] = row.getCell(index + 1).text;
    });
    rows.push(record);
  });

  return rows;
}

module.exports = { readWorksheet };