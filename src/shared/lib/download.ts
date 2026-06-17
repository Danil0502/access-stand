const getCookie = (name: string) =>
  document.cookie
    .split('; ')
    .find((c) => c.startsWith(name + '='))
    ?.split('=')[1];

export const downloadFromUrlInBackground = async (
  url: string,
  customFilename?: string,
  delayMs = 0,
  tries = 3
): Promise<void> => {
  if (delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));

  const xsrf = getCookie('XSRF-TOKEN') ? decodeURIComponent(getCookie('XSRF-TOKEN')!) : undefined;
  let lastErr: any;

  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const res = await fetch(url, {
        credentials: 'include',
        headers: xsrf ? { 'X-XSRF-TOKEN': xsrf } : undefined,
        cache: 'no-store',
      });

      if (!res.ok) {
        if (attempt < tries) {
          await new Promise((r) => setTimeout(r, 1000 * attempt));
          continue;
        }
        const text = await res.text().catch(() => '');
        throw new Error(`Download ${res.status} ${res.statusText}: ${text.slice(0, 200)}`);
      }

      const blob = await res.blob();
      const filename =
        customFilename ||
        (() => {
          try {
            const u = new URL(url);
            return decodeURIComponent(u.pathname.split('/').pop() || 'download');
          } catch {
            return 'download';
          }
        })();

      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
      return;
    } catch (e) {
      lastErr = e;
      if (attempt < tries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }

  try {
    const a = document.createElement('a');
    a.href = url;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch {}

  throw lastErr;
};