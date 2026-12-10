const MINIMUM_ROWS = 15

function escapeXml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;')
}

function textCell(address, value, style = 0) {
  return `<c r="${address}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escapeXml(value)}</t></is></c>`
}

function emptyCell(address, style) {
  return `<c r="${address}" s="${style}"/>`
}

function numberCell(address, value, style) {
  return `<c r="${address}" s="${style}"><v>${value}</v></c>`
}

function excelDateSerial(date) {
  const utcDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.floor((utcDate - Date.UTC(1899, 11, 30)) / 86400000)
}

export function worksheetXml(tools) {
  const count = Math.max(MINIMUM_ROWS, tools.length)
  const firstRow = 10
  const lastRow = firstRow + count - 1
  const approvalRow = lastRow + 4
  const rows = [
    '<row r="1" ht="8"/>',
    `<row r="2" ht="31">${emptyCell('A2', 9)}${textCell('B2', 'UESA ULAANBAATAR LLC', 1)}</row>`,
    '<row r="3" ht="30"/>',
    `<row r="4" ht="30">${textCell('B4', 'БАТЛАВ: Ерөнхий инженер ........................................ Ш.Эрхэмбаяр', 2)}</row>`,
    `<row r="5" ht="22">${textCell('A5', 'Огноо:', 2)}${numberCell('B5', excelDateSerial(new Date()), 11)}</row>`,
    '<row r="6" ht="10"/>',
    `<row r="7" ht="25">${textCell('A7', 'БАГАЖ ХЭРЭГСЛИЙН БҮРТГЭЛ', 3)}</row>`,
    `<row r="8" ht="30">${textCell('A8', '№', 4)}${textCell('B8', 'Багажны нэр', 4)}${textCell('C8', 'Ширхэг', 4)}${textCell('D8', 'Байгаа', 4)}</row>`,
    `<row r="9" ht="11">${emptyCell('A9', 5)}${emptyCell('B9', 5)}${emptyCell('C9', 5)}${emptyCell('D9', 5)}</row>`,
  ]
  for (let index = 0; index < count; index += 1) {
    const row = firstRow + index
    const tool = tools[index]
    const cells = [
      numberCell(`A${row}`, index + 1, 6),
      textCell(`B${row}`, tool?.name ?? '', 7),
      textCell(`C${row}`, tool ? '1' : '', 8),
      textCell(`D${row}`, tool ? (tool.exists === false ? 'Үгүй' : 'Тийм') : '', 8),
    ]
    rows.push(`<row r="${row}" ht="22">${cells.join('')}</row>`)
  }
  rows.push(`<row r="${approvalRow}" ht="28">${textCell(`A${approvalRow}`, 'БАТАЛСАН: .................................................................................. /          /', 10)}</row>`)
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="A1:D${approvalRow}"/>
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="9" topLeftCell="A10" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols><col min="1" max="1" width="8" customWidth="1"/><col min="2" max="2" width="42" customWidth="1"/><col min="3" max="3" width="14" customWidth="1"/><col min="4" max="4" width="24" customWidth="1"/></cols>
  <sheetData>${rows.join('')}</sheetData>
  <mergeCells count="6"><mergeCell ref="A2:A4"/><mergeCell ref="B2:D2"/><mergeCell ref="B4:D4"/><mergeCell ref="B5:D5"/><mergeCell ref="A7:D7"/><mergeCell ref="A${approvalRow}:D${approvalRow}"/></mergeCells>
  <printOptions horizontalCentered="1"/>
  <pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>
  <pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/>
  <drawing r:id="rId1"/>
</worksheet>`
}

export function stylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy&quot; оны &quot;mm&quot; сарын &quot;dd&quot; өдөр&quot;"/></numFmts>
  <fonts count="6"><font><sz val="10"/><name val="Arial"/><family val="2"/></font><font><b/><u/><sz val="12"/><name val="Arial"/><family val="2"/></font><font><b/><sz val="10"/><name val="Arial"/><family val="2"/></font><font><b/><sz val="14"/><name val="Arial"/><family val="2"/></font><font><b/><sz val="9"/><color rgb="FF080D2B"/><name val="Arial"/><family val="2"/></font><font><b/><sz val="10"/><name val="Arial"/><family val="2"/></font></fonts>
  <fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD0C4D9"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF4B183"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF182238"/><bgColor indexed="64"/></patternFill></fill></fills>
  <borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF111111"/></left><right style="thin"><color rgb="FF111111"/></right><top style="thin"><color rgb="FF111111"/></top><bottom style="thin"><color rgb="FF111111"/></bottom><diagonal/></border><border><left/><right/><top/><bottom style="medium"><color rgb="FF111111"/></bottom><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="12">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="2" xfId="0" applyFont="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1"/>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="164" fontId="2" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`
}
