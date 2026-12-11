const PAGE_CAPACITY = 25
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

export function registerPageCount(toolCount) {
  return Math.max(1, Math.ceil(Math.max(toolCount, MINIMUM_ROWS) / PAGE_CAPACITY))
}

export function worksheetXml(tools) {
  const pagesCount = registerPageCount(tools.length)
  const basePageSize = Math.floor(tools.length / pagesCount)
  const remainder = tools.length % pagesCount
  const today = excelDateSerial(new Date())
  const rows = []
  const merges = []
  const pageBreaks = []
  let nextToolIndex = 0
  let nextRow = 1

  for (let page = 0; page < pagesCount; page += 1) {
    const pageStart = nextRow
    const pageToolCount = tools.length === 0
      ? MINIMUM_ROWS
      : basePageSize + (page < remainder ? 1 : 0)
    const companyRow = pageStart + 1
    const approvalRow = pageStart + 3
    const dateRow = pageStart + 4
    const titleRow = pageStart + 6
    const headingRow = pageStart + 7
    const borderRow = pageStart + 8
    const firstToolRow = pageStart + 9
    const lastToolRow = firstToolRow + pageToolCount - 1
    const preparedRow = lastToolRow + 1
    const checkedRow = lastToolRow + 2

    rows.push(`<row r="${pageStart}" ht="5"/>`)
    rows.push(`<row r="${companyRow}" ht="31">${emptyCell(`A${companyRow}`, 9)}${textCell(`B${companyRow}`, 'UESA ULAANBAATAR LLC', 1)}</row>`)
    rows.push(`<row r="${pageStart + 2}" ht="8"/>`)
    rows.push(`<row r="${approvalRow}" ht="24">${textCell(`B${approvalRow}`, 'БАТЛАВ: Ерөнхий инженер ____________________ Ш.Эрхэмбаяр', 2)}</row>`)
    rows.push(`<row r="${dateRow}" ht="20">${textCell(`A${dateRow}`, 'Огноо:', 2)}${numberCell(`B${dateRow}`, today, 11)}</row>`)
    rows.push(`<row r="${pageStart + 5}" ht="6"/>`)
    rows.push(`<row r="${titleRow}" ht="24">${textCell(`A${titleRow}`, 'БАГАЖ ХЭРЭГСЛИЙН БҮРТГЭЛ', 3)}</row>`)
    rows.push(`<row r="${headingRow}" ht="26">${textCell(`A${headingRow}`, '№', 4)}${textCell(`B${headingRow}`, 'Багажны нэр', 4)}${textCell(`C${headingRow}`, 'Ширхэг', 4)}${textCell(`D${headingRow}`, 'Байгаа', 4)}</row>`)
    rows.push(`<row r="${borderRow}" ht="8">${emptyCell(`A${borderRow}`, 5)}${emptyCell(`B${borderRow}`, 5)}${emptyCell(`C${borderRow}`, 5)}${emptyCell(`D${borderRow}`, 5)}</row>`)

    for (let index = 0; index < pageToolCount; index += 1) {
      const row = firstToolRow + index
      const tool = tools[nextToolIndex]
      const cells = [
        tool ? numberCell(`A${row}`, nextToolIndex + 1, 6) : emptyCell(`A${row}`, 6),
        textCell(`B${row}`, tool ? (tool.nameEn && tool.nameMn ? `${tool.nameEn} / ${tool.nameMn}` : tool.nameEn || tool.nameMn || tool.name || '') : '', 7),
        textCell(`C${row}`, tool ? '1' : '', 8),
        textCell(`D${row}`, tool ? (tool.exists === false ? 'Үгүй' : 'Тийм') : '', 8),
      ]
      rows.push(`<row r="${row}" ht="20">${cells.join('')}</row>`)
      if (tool) nextToolIndex += 1
    }

    rows.push(`<row r="${preparedRow}" ht="24">${textCell(`A${preparedRow}`, 'Бэлтгэсэн: __________________ /гарын үсэг/    Шалгасан: __________________ /гарын үсэг/', 10)}</row>`)
    rows.push(`<row r="${checkedRow}" ht="24">${textCell(`A${checkedRow}`, 'Баталсан: __________________ /гарын үсэг/    Огноо: __________________', 10)}</row>`)

    merges.push(`A${companyRow}:A${pageStart + 3}`, `B${companyRow}:D${companyRow}`, `B${approvalRow}:D${approvalRow}`, `B${dateRow}:D${dateRow}`, `A${titleRow}:D${titleRow}`, `A${preparedRow}:D${preparedRow}`, `A${checkedRow}:D${checkedRow}`)
    nextRow = checkedRow + 1
    if (page < pagesCount - 1) pageBreaks.push(`<brk id="${checkedRow}" max="16383" man="1"/>`)
  }

  const lastRow = nextRow - 1
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="A1:D${lastRow}"/>
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="9" topLeftCell="A10" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols><col min="1" max="1" width="8" customWidth="1"/><col min="2" max="2" width="42" customWidth="1"/><col min="3" max="3" width="14" customWidth="1"/><col min="4" max="4" width="24" customWidth="1"/></cols>
  <sheetData>${rows.join('')}</sheetData>
  <mergeCells count="${merges.length}">${merges.map((merge) => `<mergeCell ref="${merge}"/>`).join('')}</mergeCells>
  <printOptions horizontalCentered="1"/>
  <pageMargins left="0.3" right="0.3" top="0.35" bottom="0.35" header="0.15" footer="0.15"/>
  <pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/>
  ${pageBreaks.length ? `<rowBreaks count="${pageBreaks.length}" manualBreakCount="${pageBreaks.length}">${pageBreaks.join('')}</rowBreaks>` : ''}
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
