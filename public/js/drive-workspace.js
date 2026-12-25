import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';

export const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.apps.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.install',
  'https://www.googleapis.com/auth/drive.meet.readonly',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.metadata.readonly',
  'https://www.googleapis.com/auth/drive.photos.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.scripts',
];

const DRIVE_FILES_API = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_ABOUT_API = 'https://www.googleapis.com/drive/v3/about';
const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3/files';

const helpers = window.DriveHelpers || {
  buildDriveFilesQuery: () => 'trashed = false',
  classifyDriveMime: () => ({ kind: 'file', badge: 'FILE' }),
  formatDriveBytes: (n) => (n ? `${n} B` : '—'),
  sanitizeDriveFileName: (s) => String(s || '').trim(),
};

const authLoadingEl = document.getElementById('driveAuthLoading');
const signedOutEl = document.getElementById('driveSignedOut');
const workspaceEl = document.getElementById('driveWorkspaceReady');
const authNoticeEl = document.getElementById('driveAuthNotice');
const signInBtn = document.getElementById('driveSignInBtn');
const signOutBtn = document.getElementById('driveSignOutBtn');
const refreshBtn = document.getElementById('driveRefreshBtn');
const saveCvBtn = document.getElementById('driveSaveCvBtn');
const uploadBtn = document.getElementById('driveUploadBtn');
const uploadInput = document.getElementById('driveUploadInput');
const newFolderBtn = document.getElementById('driveNewFolderBtn');
const searchInput = document.getElementById('driveSearchInput');
const typeFilterBtns = Array.from(document.querySelectorAll('.drive-type-btn[data-drive-filter]'));

const userAvatarEl = document.getElementById('driveUserAvatar');
const userFallbackEl = document.getElementById('driveUserFallback');
const userNameEl = document.getElementById('driveUserName');
const userEmailEl = document.getElementById('driveUserEmail');
const quotaTextEl = document.getElementById('driveQuotaText');

const errorBoxEl = document.getElementById('driveErrorBox');
const errorMsgEl = document.getElementById('driveErrorMsg');
const retryBtn = document.getElementById('driveRetryBtn');
const reauthBtn = document.getElementById('driveReauthBtn');
const skeletonListEl = document.getElementById('driveSkeletonList');
const emptyBoxEl = document.getElementById('driveEmptyBox');
const fileListEl = document.getElementById('driveFileList');

const confirmModal = document.getElementById('driveConfirmModal');
const confirmKicker = document.getElementById('driveConfirmKicker');
const confirmTitle = document.getElementById('driveConfirmTitle');
const confirmMessage = document.getElementById('driveConfirmMessage');
const confirmInputWrap = document.getElementById('driveConfirmInputWrap');
const confirmInputLabel = document.getElementById('driveConfirmInputLabel');
const confirmInput = document.getElementById('driveConfirmInput');
const confirmSubmit = document.getElementById('driveConfirmSubmit');
const confirmCancel = document.getElementById('driveConfirmCancel');
const confirmClose = document.getElementById('driveConfirmClose');

// Strictly in-memory OAuth access token cache (never stored in localStorage/sessionStorage)
let cachedAccessToken = null;
let isSigningIn = false;
let isCheckingAuth = true;
let needsAuth = true;
let activeUser = null;
let currentFilter = 'all';
let currentSearch = '';
let searchDebounceTimer = null;
let authInstance = null;
let providerInstance = null;
let pendingModalResolver = null;
let lastRenderedFiles = [];

function isEn() {
  return document.documentElement.lang === 'en';
}

function notifyToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__driveToastTimer);
  window.__driveToastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderAuthView() {
  if (!authLoadingEl || !signedOutEl || !workspaceEl) return;
  authLoadingEl.hidden = !isCheckingAuth;
  signedOutEl.hidden = isCheckingAuth || !needsAuth;
  workspaceEl.hidden = isCheckingAuth || needsAuth;
}

function setAuthNotice(message) {
  if (!authNoticeEl) return;
  if (!message) {
    authNoticeEl.hidden = true;
    authNoticeEl.textContent = '';
  } else {
    authNoticeEl.hidden = false;
    authNoticeEl.textContent = message;
  }
}

function setErrorBanner(message, { showReauth = false } = {}) {
  if (!errorBoxEl || !errorMsgEl) return;
  if (!message) {
    errorBoxEl.hidden = true;
    errorMsgEl.textContent = '';
    if (reauthBtn) reauthBtn.hidden = true;
    return;
  }
  errorBoxEl.hidden = false;
  errorMsgEl.textContent = message;
  if (reauthBtn) reauthBtn.hidden = !showReauth;
}

function renderUserBar(user) {
  if (!user) return;
  const name = user.displayName || (isEn() ? 'Google Drive User' : 'Pengguna Google Drive');
  const email = user.email || '';
  if (userNameEl) userNameEl.textContent = name;
  if (userEmailEl) userEmailEl.textContent = email;

  if (user.photoURL && userAvatarEl && userFallbackEl) {
    userAvatarEl.src = user.photoURL;
    userAvatarEl.alt = name;
    userAvatarEl.hidden = false;
    userFallbackEl.hidden = true;
  } else if (userAvatarEl && userFallbackEl) {
    userAvatarEl.hidden = true;
    userFallbackEl.hidden = false;
    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0].toUpperCase())
      .join('');
    userFallbackEl.textContent = initials || 'GD';
  }
}

async function driveFetch(url, options = {}) {
  if (!cachedAccessToken) {
    const err = new Error('Missing access token');
    err.status = 401;
    throw err;
  }
  const headers = new Headers(options.headers || {});
  headers.set('Authorization', `Bearer ${cachedAccessToken}`);
  const res = await fetch(url, { ...options, headers });

  if (res.status === 401) {
    cachedAccessToken = null;
    needsAuth = true;
    isCheckingAuth = false;
    setAuthNotice(
      isEn()
        ? 'Your Google Drive session expired. Please sign in with Google again.'
        : 'Sesi Google Drive Anda telah berakhir. Silakan masuk kembali dengan Google.'
    );
    renderAuthView();
    const err = new Error('Unauthorized');
    err.status = 401;
    throw err;
  }
  return res;
}

async function loadDriveQuota() {
  if (!quotaTextEl) return;
  try {
    const res = await driveFetch(`${DRIVE_ABOUT_API}?fields=storageQuota`);
    if (!res.ok) return;
    const data = await res.json();
    const quota = data && data.storageQuota;
    if (quota && quota.usage && quota.limit) {
      quotaTextEl.textContent = `${helpers.formatDriveBytes(quota.usage)} / ${helpers.formatDriveBytes(quota.limit)}`;
    } else if (quota && quota.usage) {
      quotaTextEl.textContent = `${helpers.formatDriveBytes(quota.usage)} ${isEn() ? 'used' : 'terpakai'}`;
    }
  } catch (_) {
    // Non-blocking quota readout
  }
}

function formatModifiedDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(isEn() ? 'en-US' : 'id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch (_) {
    return '';
  }
}

function renderDriveFiles(files) {
  lastRenderedFiles = Array.isArray(files) ? files : [];
  if (!fileListEl || !emptyBoxEl) return;

  fileListEl.innerHTML = '';
  if (lastRenderedFiles.length === 0) {
    emptyBoxEl.hidden = false;
    return;
  }
  emptyBoxEl.hidden = true;

  lastRenderedFiles.forEach((file) => {
    const row = document.createElement('div');
    row.className = 'drive-file-row';
    row.setAttribute('role', 'listitem');

    const { badge, kind } = helpers.classifyDriveMime(file.mimeType);
    const badgeEl = document.createElement('span');
    badgeEl.className = 'drive-file-badge';
    badgeEl.textContent = badge;

    const infoEl = document.createElement('div');
    infoEl.className = 'drive-file-info';
    const nameEl = document.createElement('span');
    nameEl.className = 'drive-file-name';
    nameEl.textContent = file.name || 'Untitled';

    const metaParts = [];
    if (kind !== 'folder' && file.size) metaParts.push(helpers.formatDriveBytes(file.size));
    const mod = formatModifiedDate(file.modifiedTime);
    if (mod) metaParts.push(mod);
    const metaEl = document.createElement('span');
    metaEl.className = 'drive-file-meta mono';
    metaEl.textContent = metaParts.join(' · ') || badge;
    infoEl.append(nameEl, metaEl);

    const actionsEl = document.createElement('div');
    actionsEl.className = 'drive-file-actions';

    if (file.webViewLink) {
      const openLink = document.createElement('a');
      openLink.className = 'drive-row-btn';
      openLink.href = file.webViewLink;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.textContent = isEn() ? 'Open ↗' : 'Buka ↗';
      actionsEl.appendChild(openLink);
    }

    if (kind !== 'folder') {
      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'drive-row-btn';
      dlBtn.textContent = isEn() ? 'Download' : 'Unduh';
      dlBtn.addEventListener('click', () => handleDownloadFile(file));
      actionsEl.appendChild(dlBtn);
    }

    const renameBtn = document.createElement('button');
    renameBtn.type = 'button';
    renameBtn.className = 'drive-row-btn';
    renameBtn.textContent = isEn() ? 'Rename' : 'Ubah Nama';
    renameBtn.addEventListener('click', () => handleRenameFile(file));
    actionsEl.appendChild(renameBtn);

    const trashBtn = document.createElement('button');
    trashBtn.type = 'button';
    trashBtn.className = 'drive-row-btn danger';
    trashBtn.textContent = isEn() ? 'Trash' : 'Hapus';
    trashBtn.addEventListener('click', () => handleTrashFile(file));
    actionsEl.appendChild(trashBtn);

    row.append(badgeEl, infoEl, actionsEl);
    fileListEl.appendChild(row);
  });
}

async function fetchDriveFiles() {
  if (!cachedAccessToken || needsAuth) return;
  setErrorBanner('');
  if (skeletonListEl) skeletonListEl.hidden = false;
  if (emptyBoxEl) emptyBoxEl.hidden = true;
  if (fileListEl) fileListEl.innerHTML = '';

  try {
    const q = helpers.buildDriveFilesQuery({ filter: currentFilter, search: currentSearch });
    const params = new URLSearchParams({
      pageSize: '25',
      orderBy: 'folder,modifiedTime desc',
      fields: 'files(id,name,mimeType,size,modifiedTime,webViewLink)',
      q,
    });
    const res = await driveFetch(`${DRIVE_FILES_API}?${params.toString()}`);
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody?.error?.message || `HTTP ${res.status}`);
    }
    const data = await res.json();
    renderDriveFiles(data.files || []);
  } catch (err) {
    if (err && err.status === 401) return;
    setErrorBanner(
      isEn()
        ? `Unable to load Google Drive files: ${err.message || 'Network error'}`
        : `Gagal memuat berkas Google Drive: ${err.message || 'Kesalahan jaringan'}`,
      { showReauth: true }
    );
  } finally {
    if (skeletonListEl) skeletonListEl.hidden = true;
  }
}

function openDriveConfirmModal({ kicker, title, message, submitLabel, defaultValue, inputLabel, withInput = false }) {
  return new Promise((resolve) => {
    if (!confirmModal) {
      resolve(null);
      return;
    }
    pendingModalResolver = resolve;
    if (confirmKicker) confirmKicker.textContent = kicker || 'GOOGLE DRIVE';
    if (confirmTitle) confirmTitle.textContent = title;
    if (confirmMessage) confirmMessage.textContent = message;
    if (confirmSubmit) confirmSubmit.textContent = submitLabel || (isEn() ? 'Confirm' : 'Konfirmasi');

    if (confirmInputWrap && confirmInput) {
      confirmInputWrap.hidden = !withInput;
      if (withInput) {
        if (confirmInputLabel) confirmInputLabel.textContent = inputLabel || (isEn() ? 'Name' : 'Nama');
        confirmInput.value = defaultValue || '';
      } else {
        confirmInput.value = '';
      }
    }

    confirmModal.classList.add('open');
    confirmModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (withInput && confirmInput) {
        confirmInput.focus();
        confirmInput.select();
      } else {
        confirmSubmit?.focus();
      }
    }, 20);
  });
}

function closeDriveConfirmModal(result) {
  if (!confirmModal) return;
  confirmModal.classList.remove('open');
  confirmModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const res = pendingModalResolver;
  pendingModalResolver = null;
  if (res) res(result);
}

confirmCancel?.addEventListener('click', () => closeDriveConfirmModal(null));
confirmClose?.addEventListener('click', () => closeDriveConfirmModal(null));
confirmModal?.addEventListener('click', (e) => {
  if (e.target === confirmModal) closeDriveConfirmModal(null);
});
confirmSubmit?.addEventListener('click', () => {
  if (confirmInputWrap && !confirmInputWrap.hidden && confirmInput) {
    const clean = helpers.sanitizeDriveFileName(confirmInput.value);
    if (!clean) {
      confirmInput.focus();
      return;
    }
    closeDriveConfirmModal({ confirmed: true, value: clean });
  } else {
    closeDriveConfirmModal({ confirmed: true });
  }
});
confirmInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    confirmSubmit?.click();
  }
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && confirmModal?.classList.contains('open')) {
    closeDriveConfirmModal(null);
  }
});

async function handleDownloadFile(file) {
  try {
    notifyToast(isEn() ? `Downloading ${file.name}...` : `Mengunduh ${file.name}...`);
    let url = `${DRIVE_FILES_API}/${encodeURIComponent(file.id)}?alt=media`;
    let outName = file.name || 'drive-file';

    if (file.mimeType === 'application/vnd.google-apps.document') {
      url = `${DRIVE_FILES_API}/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent('application/pdf')}`;
      outName = `${outName}.pdf`;
    } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
      url = `${DRIVE_FILES_API}/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent(
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      )}`;
      outName = `${outName}.xlsx`;
    } else if (file.mimeType === 'application/vnd.google-apps.presentation') {
      url = `${DRIVE_FILES_API}/${encodeURIComponent(file.id)}/export?mimeType=${encodeURIComponent('application/pdf')}`;
      outName = `${outName}.pdf`;
    }

    const res = await driveFetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = outName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 6000);
    notifyToast(isEn() ? 'File downloaded' : 'Berkas berhasil diunduh');
  } catch (err) {
    if (err && err.status === 401) return;
    notifyToast(isEn() ? 'Unable to download this file' : 'Gagal mengunduh berkas ini');
  }
}

async function handleRenameFile(file) {
  const confirmation = await openDriveConfirmModal({
    kicker: 'GOOGLE DRIVE · RENAME',
    title: isEn() ? 'Confirm File Rename' : 'Konfirmasi Ubah Nama Berkas',
    message: isEn()
      ? `Update the name of "${file.name}" in your Google Drive?`
      : `Ubah nama berkas "${file.name}" di Google Drive Anda?`,
    submitLabel: isEn() ? 'Confirm Rename' : 'Simpan Nama Baru',
    withInput: true,
    inputLabel: isEn() ? 'New file name' : 'Nama berkas baru',
    defaultValue: file.name || '',
  });
  if (!confirmation || !confirmation.confirmed || !confirmation.value || confirmation.value === file.name) {
    return;
  }

  try {
    const res = await driveFetch(`${DRIVE_FILES_API}/${encodeURIComponent(file.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: confirmation.value }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    notifyToast(isEn() ? 'File renamed in Google Drive' : 'Nama berkas diperbarui di Google Drive');
    await fetchDriveFiles();
  } catch (err) {
    if (err && err.status === 401) return;
    setErrorBanner(
      isEn() ? `Rename failed: ${err.message}` : `Gagal mengubah nama berkas: ${err.message}`
    );
  }
}

async function handleTrashFile(file) {
  const confirmation = await openDriveConfirmModal({
    kicker: 'GOOGLE DRIVE · MOVE TO TRASH',
    title: isEn() ? 'Move File to Trash?' : 'Pindahkan Berkas ke Sampah?',
    message: isEn()
      ? `Are you sure you want to move "${file.name}" to Google Drive Trash? You can restore it later from Drive Trash.`
      : `Apakah Anda yakin ingin memindahkan "${file.name}" ke Sampah Google Drive? Anda masih dapat memulihkannya dari Sampah Drive.`,
    submitLabel: isEn() ? 'Confirm Move to Trash' : 'Pindahkan ke Sampah',
    withInput: false,
  });
  if (!confirmation || !confirmation.confirmed) return;

  try {
    const res = await driveFetch(`${DRIVE_FILES_API}/${encodeURIComponent(file.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ trashed: true }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    notifyToast(isEn() ? 'Moved to Google Drive Trash' : 'Berkas dipindahkan ke Sampah Google Drive');
    await fetchDriveFiles();
    await loadDriveQuota();
  } catch (err) {
    if (err && err.status === 401) return;
    setErrorBanner(
      isEn() ? `Move to trash failed: ${err.message}` : `Gagal memindahkan ke sampah: ${err.message}`
    );
  }
}

async function uploadBlobToDrive(name, blob, mimeType) {
  const metadata = { name: helpers.sanitizeDriveFileName(name) || 'upload.bin' };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', blob, metadata.name);

  const res = await driveFetch(`${DRIVE_UPLOAD_API}?uploadType=multipart&fields=id,name`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `HTTP ${res.status}`);
  }
  return res.json();
}

async function handleSaveCvToDrive() {
  const lang = isEn() ? 'en' : 'id';
  const fileName = lang === 'en' ? 'CV-Nur-Abdullah-Kholiq-EN.pdf' : 'CV-Nur-Abdullah-Kholiq.pdf';
  if (saveCvBtn) saveCvBtn.disabled = true;
  try {
    notifyToast(isEn() ? 'Saving CV PDF to Google Drive...' : 'Menyimpan CV PDF ke Google Drive...');
    let cvRes = await fetch(`public/cv/${encodeURIComponent(fileName)}`).catch(() => null);
    if (!cvRes || !cvRes.ok || !(cvRes.headers.get('content-type') || '').toLowerCase().includes('pdf')) {
      cvRes = await fetch(`/cv/download?lang=${lang}`, { credentials: 'include' });
    }
    if (!cvRes.ok) throw new Error(`HTTP ${cvRes.status}`);
    const pdfBlob = await cvRes.blob();
    await uploadBlobToDrive(fileName, pdfBlob, 'application/pdf');
    notifyToast(isEn() ? `Saved ${fileName} to Drive` : `${fileName} tersimpan di Google Drive`);
    await fetchDriveFiles();
    await loadDriveQuota();
  } catch (err) {
    if (err && err.status === 401) return;
    setErrorBanner(
      isEn() ? `Failed to save CV to Drive: ${err.message}` : `Gagal menyimpan CV ke Drive: ${err.message}`
    );
  } finally {
    if (saveCvBtn) saveCvBtn.disabled = false;
  }
}

async function handleLocalFileUpload(file) {
  if (!file) return;
  if (uploadBtn) uploadBtn.disabled = true;
  try {
    notifyToast(isEn() ? `Uploading ${file.name}...` : `Mengunggah ${file.name}...`);
    await uploadBlobToDrive(file.name, file, file.type || 'application/octet-stream');
    notifyToast(isEn() ? `Uploaded ${file.name}` : `${file.name} berhasil diunggah`);
    await fetchDriveFiles();
    await loadDriveQuota();
  } catch (err) {
    if (err && err.status === 401) return;
    setErrorBanner(isEn() ? `Upload failed: ${err.message}` : `Unggahan gagal: ${err.message}`);
  } finally {
    if (uploadBtn) uploadBtn.disabled = false;
    if (uploadInput) uploadInput.value = '';
  }
}

async function handleCreateFolder() {
  const confirmation = await openDriveConfirmModal({
    kicker: 'GOOGLE DRIVE · NEW FOLDER',
    title: isEn() ? 'Create Folder in Google Drive' : 'Buat Folder di Google Drive',
    message: isEn()
      ? 'Enter a name for the new folder to create in your Google Drive root.'
      : 'Masukkan nama folder baru yang akan dibuat di Google Drive Anda.',
    submitLabel: isEn() ? 'Create Folder' : 'Buat Folder',
    withInput: true,
    inputLabel: isEn() ? 'Folder name' : 'Nama folder',
    defaultValue: isEn() ? 'Clinical Pharmacy Portfolio' : 'Portofolio Farmasi Klinis',
  });
  if (!confirmation || !confirmation.confirmed || !confirmation.value) return;

  try {
    const res = await driveFetch(DRIVE_FILES_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: confirmation.value,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    notifyToast(isEn() ? `Created folder "${confirmation.value}"` : `Folder "${confirmation.value}" dibuat`);
    await fetchDriveFiles();
  } catch (err) {
    if (err && err.status === 401) return;
    setErrorBanner(
      isEn() ? `Failed to create folder: ${err.message}` : `Gagal membuat folder: ${err.message}`
    );
  }
}

async function handleGoogleSignIn() {
  if (!authInstance || !providerInstance || isSigningIn) return;
  isSigningIn = true;
  if (signInBtn) signInBtn.disabled = true;
  setAuthNotice('');

  try {
    const result = await signInWithPopup(authInstance, providerInstance);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential || !credential.accessToken) {
      throw new Error(
        isEn()
          ? 'Failed to get Google Drive access token from sign-in.'
          : 'Gagal memperoleh token akses Google Drive.'
      );
    }
    cachedAccessToken = credential.accessToken;
    activeUser = result.user;
    needsAuth = false;
    isCheckingAuth = false;
    renderAuthView();
    renderUserBar(activeUser);
    await Promise.all([fetchDriveFiles(), loadDriveQuota()]);
  } catch (err) {
    cachedAccessToken = null;
    needsAuth = true;
    isCheckingAuth = false;
    renderAuthView();
    const code = err && err.code ? String(err.code) : '';
    if (code === 'auth/popup-blocked') {
      setAuthNotice(
        isEn()
          ? 'Pop-up was blocked by your browser. Please allow pop-ups and try again.'
          : 'Jendela pop-up diblokir browser. Izinkan pop-up lalu coba lagi.'
      );
    } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      setAuthNotice(
        isEn()
          ? 'Sign-in was cancelled. Click Sign in with Google when ready to connect.'
          : 'Proses masuk dibatalkan. Klik Sign in with Google saat siap menghubungkan.'
      );
    } else {
      setAuthNotice(
        isEn()
          ? `Unable to sign in with Google (${err.message || 'Please try again'}).`
          : `Gagal masuk dengan Google (${err.message || 'Silakan coba lagi'}).`
      );
    }
  } finally {
    isSigningIn = false;
    if (signInBtn) signInBtn.disabled = false;
  }
}

async function handleSignOut() {
  if (!authInstance) return;
  try {
    await signOut(authInstance);
  } finally {
    cachedAccessToken = null;
    activeUser = null;
    needsAuth = true;
    isCheckingAuth = false;
    if (fileListEl) fileListEl.innerHTML = '';
    if (quotaTextEl) quotaTextEl.textContent = '';
    setErrorBanner('');
    setAuthNotice('');
    renderAuthView();
  }
}

async function initDriveWorkspace() {
  renderAuthView();
  try {
    const h = window.location.hostname || '';
    const isExpressHost =
      (h === 'localhost' && window.location.port === '3000') ||
      h.includes('ais-dev') ||
      h.includes('ais-pre');
    const primaryCfgUrl = isExpressHost ? '/api/firebase-config' : 'firebase-applet-config.json';
    const fallbackCfgUrl = isExpressHost ? 'firebase-applet-config.json' : '/api/firebase-config';
    let cfgRes = await fetch(primaryCfgUrl, { cache: 'no-store' }).catch(() => null);
    if (!cfgRes || !cfgRes.ok) {
      cfgRes = await fetch(fallbackCfgUrl, { cache: 'no-store' });
    }
    if (!cfgRes.ok) throw new Error(`HTTP ${cfgRes.status}`);
    const firebaseConfig = await cfgRes.json();

    const app = initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    providerInstance = new GoogleAuthProvider();
    SCOPES.forEach((scope) => providerInstance.addScope(scope));

    onAuthStateChanged(authInstance, (user) => {
      if (user) {
        if (cachedAccessToken) {
          activeUser = user;
          needsAuth = false;
          isCheckingAuth = false;
          renderAuthView();
          renderUserBar(user);
          fetchDriveFiles();
          loadDriveQuota();
        } else if (!isSigningIn) {
          cachedAccessToken = null;
          activeUser = null;
          needsAuth = true;
          isCheckingAuth = false;
          renderAuthView();
        }
      } else {
        cachedAccessToken = null;
        activeUser = null;
        needsAuth = true;
        isCheckingAuth = false;
        renderAuthView();
      }
    });
  } catch (err) {
    isCheckingAuth = false;
    needsAuth = true;
    renderAuthView();
    setAuthNotice(
      isEn()
        ? 'Unable to initialize Google Drive sign-in configuration.'
        : 'Gagal memuat konfigurasi masuk Google Drive.'
    );
  }
}

signInBtn?.addEventListener('click', handleGoogleSignIn);
signOutBtn?.addEventListener('click', handleSignOut);
refreshBtn?.addEventListener('click', () => {
  fetchDriveFiles();
  loadDriveQuota();
});
retryBtn?.addEventListener('click', fetchDriveFiles);
reauthBtn?.addEventListener('click', handleGoogleSignIn);
saveCvBtn?.addEventListener('click', handleSaveCvToDrive);
uploadBtn?.addEventListener('click', () => uploadInput?.click());
uploadInput?.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (file) handleLocalFileUpload(file);
});
newFolderBtn?.addEventListener('click', handleCreateFolder);

typeFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.driveFilter || 'all';
    typeFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    fetchDriveFiles();
  });
});

searchInput?.addEventListener('input', () => {
  currentSearch = searchInput.value || '';
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(fetchDriveFiles, 280);
});

const langObserver = new MutationObserver(() => {
  if (!needsAuth && lastRenderedFiles.length > 0) {
    renderDriveFiles(lastRenderedFiles);
  }
});
langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

initDriveWorkspace();
