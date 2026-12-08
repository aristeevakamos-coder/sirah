// Sirah: Permainan Rahsia — shared ranking stored in a Google Sheet.
// Paste this whole file into Extensions > Apps Script of a new Google Sheet,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// Copy the web app URL (ends with /exec) into config.js as SIRAH_API.

const SHEET = 'players';
const COLS = ['key', 'name', 'pinHash', 'total', 'week', 'weekPts', 'streak', 'last', 'freezes', 'doc', 'updated'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange('A:K').setNumberFormat('@');
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function findRow_(sh, key) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  const keys = sh.getRange(2, 1, n, 1).getValues();
  for (let i = 0; i < keys.length; i++) if (String(keys[i][0]) === key) return i + 2;
  return 0;
}

function write_(sh, row, key, d) {
  const vals = [key, String(d.name || '').slice(0, 24), String(d.pinHash || ''), String(d.total || 0), String(d.week || ''), String(d.weekPts || 0),
    String(d.streak || 0), String(d.last || ''), String(d.freezes || 0), JSON.stringify(d), new Date().toISOString()];
  if (row) sh.getRange(row, 1, 1, vals.length).setValues([vals]);
  else sh.appendRow(vals);
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function validDoc_(d) {
  return d && typeof d === 'object' && typeof d.name === 'string' && d.name.trim().length > 0 && typeof d.pinHash === 'string' && d.pinHash.length >= 8
    && JSON.stringify(d).length < 20000 && (Number(d.total) || 0) >= 0 && (Number(d.total) || 0) < 1000000;
}

function doGet() {
  return out_({ ok: true });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const sh = sheet_();
    const key = String(b.key || '');
    if (b.action === 'ping') return out_({ ok: true });

    if (b.action === 'login') {
      const r = findRow_(sh, key);
      if (r) {
        const row = sh.getRange(r, 1, 1, COLS.length).getValues()[0];
        if (String(row[2]) !== String(b.pinHash)) return out_({ ok: false, err: 'pin' });
        return out_({ ok: true, player: JSON.parse(row[9]) });
      }
      if (!validDoc_(b.doc) || b.doc.pinHash !== b.pinHash || !/^p[0-9a-f]{2,120}$/.test(key)) return out_({ ok: false, err: 'bad' });
      write_(sh, 0, key, b.doc);
      return out_({ ok: true, player: b.doc, created: true });
    }

    if (b.action === 'get') {
      const r = findRow_(sh, key);
      if (!r) return out_({ ok: true, player: null });
      const row = sh.getRange(r, 1, 1, COLS.length).getValues()[0];
      if (String(row[2]) !== String(b.pinHash)) return out_({ ok: false, err: 'pin' });
      return out_({ ok: true, player: JSON.parse(row[9]) });
    }

    if (b.action === 'save') {
      const r = findRow_(sh, key);
      if (!r) return out_({ ok: false, err: 'missing' });
      const row = sh.getRange(r, 1, 1, 3).getValues()[0];
      if (!validDoc_(b.doc) || String(row[2]) !== String(b.doc.pinHash)) return out_({ ok: false, err: 'pin' });
      write_(sh, r, key, b.doc);
      return out_({ ok: true });
    }

    if (b.action === 'board') {
      const n = sh.getLastRow() - 1;
      const rows = n > 0 ? sh.getRange(2, 1, n, COLS.length).getValues() : [];
      let list = rows.map((x) => ({ key: String(x[0]), name: String(x[1]), total: Number(x[3]) || 0, week: String(x[4]), weekPts: Number(x[5]) || 0, streak: Number(x[6]) || 0, last: String(x[7]), freezes: Number(x[8]) || 0 }));
      if (b.period === 'week') list = list.filter((p) => p.week === String(b.week)).sort((a, c) => c.weekPts - a.weekPts);
      else list.sort((a, c) => c.total - a.total);
      return out_({ ok: true, list: list.slice(0, 50) });
    }

    return out_({ ok: false, err: 'action' });
  } catch (err) {
    return out_({ ok: false, err: 'server' });
  } finally {
    lock.releaseLock();
  }
}
