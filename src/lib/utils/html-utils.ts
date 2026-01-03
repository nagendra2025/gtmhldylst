// HTML generation utilities ported from Java backend

import type { HolidayDto, CountryDto } from '../types/calendarific';

export enum PageMode {
  TODAY = 'TODAY',
  HOLIDAYS = 'HOLIDAYS',
}

function escapeHtml(s: string | null | undefined): string {
  if (!s) return '';
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function countryNameFromCode(code: string): string {
  if (!code || code.trim() === '') {
    return '';
  }
  try {
    // Use Intl API to get country name from ISO code
    const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
    return regionNames.of(code.toUpperCase()) || code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

export function buildHtmlTable(
  list: HolidayDto[],
  cntry: string,
  yyyy: number,
  typ: string | null,
  mode: PageMode
): string {
  let cntryName = cntry || '';
  const typValue = typ || '';
  let hldysCnt = 0;

  if (list.length !== 0) {
    cntryName = list[0].countryName;
    const uniqueDates = new Set(list.map((h) => h.date));
    hldysCnt = uniqueDates.size;
  } else {
    cntryName = countryNameFromCode(cntry);
  }

  const sb: string[] = [];

  if (mode === PageMode.TODAY) {
    sb.push(`<h2>${escapeHtml(cntryName)} Today In The Year ${yyyy}</h2>`);
  } else if (mode === PageMode.HOLIDAYS) {
    sb.push(
      `<h2>${hldysCnt} ${escapeHtml(typValue)} Holidays of ${escapeHtml(cntryName)} In The Year ${yyyy}</h2>`
    );
  }

  sb.push(
    "<table border='1' cellpadding='6' cellspacing='0' style='border-collapse:collapse;font-family:Arial;'>"
  );

  // Header row
  sb.push(
    "<tr style='background:#f2f2f2;'><th>Date</th><th>Day</th><th>Purpose</th><th>Type</th></tr>"
  );

  // Data rows
  for (const h of list) {
    sb.push('<tr>');
    sb.push(`<td>${escapeHtml(h.date)}</td>`);
    sb.push(`<td>${escapeHtml(h.name)}</td>`);
    sb.push(`<td>${escapeHtml(h.description)}</td>`);
    sb.push(`<td>${escapeHtml(h.types.join(', '))}</td>`);
    sb.push('</tr>');
  }

  sb.push('</table>');

  if (list.length === 0) {
    sb.push('<h3>No special holiday today !!!</h3>');
  }

  return sb.join('');
}

export function buildErrorTable(cntry: string, message: string, yyyy: number): string {
  const sb: string[] = [];

  sb.push(`<h2>${escapeHtml(cntry.toUpperCase())} Today In The Year ${yyyy}</h2>`);

  sb.push(
    "<table border='1' cellpadding='6' cellspacing='0' style='border-collapse:collapse;font-family:Arial;'>"
  );

  sb.push("<tr style='background:#f2f2f2;'><th>Status</th><th>Message</th></tr>");

  sb.push(
    `<tr><td style='color:red;font-weight:bold;'>Error</td><td>${escapeHtml(message)}</td></tr>`
  );

  sb.push('</table>');

  return sb.join('');
}

export function build8ColCountryTable(countries: CountryDto[]): string {
  const sb: string[] = [];

  sb.push(`<html>
<head>
  <style>
    body { font-family: Arial; padding: 20px; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 6px; vertical-align: top; }
    th { background: #f2f2f2; }
    .gap { width: 10px; background: #fff; border-left: none; border-right: none; }
    .code { width: 70px; text-align: center; font-weight: bold; }
  </style>
</head>
<body>
<h2>Country Codes (ISO-3166)</h2>
<table>
  <tr>
    <th>Country</th><th>Code</th><th class="gap"></th>
    <th>Country</th><th>Code</th><th class="gap"></th>
    <th>Country</th><th>Code</th>
  </tr>`);

  for (let i = 0; i < countries.length; i += 3) {
    sb.push('<tr>');
    appendPair(sb, countries, i);
    sb.push("<td class='gap'></td>");
    appendPair(sb, countries, i + 1);
    sb.push("<td class='gap'></td>");
    appendPair(sb, countries, i + 2);
    sb.push('</tr>');
  }

  sb.push(`</table>
</body>
</html>`);

  return sb.join('');
}

function appendPair(sb: string[], countries: CountryDto[], idx: number): void {
  if (idx >= countries.length) {
    sb.push("<td></td><td class='code'></td>");
    return;
  }
  const c = countries[idx];
  sb.push(`<td>${escapeHtml(c.country_name)}</td>`);
  sb.push(`<td class='code'>${escapeHtml(c.iso3166)}</td>`);
}

