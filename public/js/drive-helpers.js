(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.DriveHelpers = api;
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  function escapeDriveQueryValue(value) {
    return String(value || '')
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'");
  }

  function buildDriveFilesQuery(options) {
    const opts = options || {};
    const clauses = ['trashed = false'];
    const search = typeof opts.search === 'string' ? opts.search.trim() : '';
    const filter = typeof opts.filter === 'string' ? opts.filter : 'all';

    if (search) {
      clauses.push(`name contains '${escapeDriveQueryValue(search)}'`);
    }

    if (filter === 'folders') {
      clauses.push("mimeType = 'application/vnd.google-apps.folder'");
    } else if (filter === 'docs') {
      clauses.push(
        "(mimeType = 'application/pdf' or mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'application/vnd.google-apps.presentation')"
      );
    } else if (filter === 'media') {
      clauses.push("(mimeType contains 'image/' or mimeType contains 'video/')");
    }

    return clauses.join(' and ');
  }

  function classifyDriveMime(mimeType) {
    const mime = String(mimeType || '').toLowerCase();
    if (mime === 'application/vnd.google-apps.folder') return { kind: 'folder', badge: 'FOLDER' };
    if (mime === 'application/pdf') return { kind: 'pdf', badge: 'PDF' };
    if (mime === 'application/vnd.google-apps.document') return { kind: 'doc', badge: 'DOC' };
    if (mime === 'application/vnd.google-apps.spreadsheet') return { kind: 'sheet', badge: 'SHEET' };
    if (mime === 'application/vnd.google-apps.presentation') return { kind: 'slide', badge: 'SLIDE' };
    if (mime.startsWith('image/')) return { kind: 'image', badge: 'IMAGE' };
    if (mime.startsWith('video/')) return { kind: 'video', badge: 'VIDEO' };
    return { kind: 'file', badge: 'FILE' };
  }

  function formatDriveBytes(bytes) {
    const n = Number(bytes);
    if (!Number.isFinite(n) || n <= 0) return '—';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const idx = Math.min(units.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
    const val = n / Math.pow(1024, idx);
    return `${val >= 10 || idx === 0 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
  }

  function sanitizeDriveFileName(name) {
    return String(name || '')
      .replace(/[\r\n\t]+/g, ' ')
      .trim()
      .slice(0, 180);
  }

  return {
    escapeDriveQueryValue,
    buildDriveFilesQuery,
    classifyDriveMime,
    formatDriveBytes,
    sanitizeDriveFileName,
  };
});
