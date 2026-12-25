import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const code = fs.readFileSync(path.resolve('public/js/drive-helpers.js'), 'utf8');
const hostRoot = {};
new Function('globalThis', 'window', code)(hostRoot, hostRoot);
const {
  escapeDriveQueryValue,
  buildDriveFilesQuery,
  classifyDriveMime,
  formatDriveBytes,
  sanitizeDriveFileName,
} = hostRoot.DriveHelpers;

test('escapes single quotes and backslashes for Google Drive q parameter', () => {
  assert.equal(escapeDriveQueryValue("O'Brien \\ CV"), "O\\'Brien \\\\ CV");
});

test('builds Drive files query with trashed guard, search term, and category filter', () => {
  assert.equal(buildDriveFilesQuery({ filter: 'all', search: '' }), 'trashed = false');
  assert.equal(
    buildDriveFilesQuery({ filter: 'folders', search: "Lab 'A'" }),
    "trashed = false and name contains 'Lab \\'A\\'' and mimeType = 'application/vnd.google-apps.folder'"
  );
  assert.match(buildDriveFilesQuery({ filter: 'docs' }), /application\/pdf/);
  assert.match(buildDriveFilesQuery({ filter: 'media' }), /image\//);
});

test('classifies Drive MIME types and formats file sizes accurately', () => {
  assert.deepEqual(classifyDriveMime('application/vnd.google-apps.folder'), { kind: 'folder', badge: 'FOLDER' });
  assert.deepEqual(classifyDriveMime('application/pdf'), { kind: 'pdf', badge: 'PDF' });
  assert.deepEqual(classifyDriveMime('image/webp'), { kind: 'image', badge: 'IMAGE' });
  assert.equal(formatDriveBytes(0), '—');
  assert.equal(formatDriveBytes(1536), '1.5 KB');
  assert.equal(formatDriveBytes(5 * 1024 * 1024), '5.0 MB');
});

test('sanitizes Drive filenames safely', () => {
  assert.equal(sanitizeDriveFileName('  CV-Nur\n\t2026.pdf  '), 'CV-Nur 2026.pdf');
});
