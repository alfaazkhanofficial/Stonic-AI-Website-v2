/**
 * Internal website route used by all site-wide download calls-to-action.
 * The Download page's own installer button intentionally uses the direct
 * release installer URL instead of this route.
 */
export const ARIAL_DOWNLOAD_PAGE_URL = '/download';

export const ARIAL_INSTALLER_NAME = 'ARIAL.Setup.3.1.26.exe';
export const ARIAL_RELEASE_VERSION = 'v3.1.26';
export const ARIAL_REPO_URL = 'https://github.com/alfaazkhanofficial/Arial';
export const ARIAL_RELEASES_URL = 'https://github.com/alfaazkhanofficial/Arial/releases';
export const ARIAL_RELEASE_TAG_URL = 'https://github.com/alfaazkhanofficial/Arial/releases/latest';
export const ARIAL_INSTALLER_DOWNLOAD_URL =
  'https://github.com/alfaazkhanofficial/Arial/releases/latest/download/ARIAL.Setup.3.1.26.exe';

export interface ArialLatestReleaseInfo {
  version: string;
  tagUrl: string;
  installerName: string;
  downloadUrl: string;
}

export async function fetchLatestArialRelease(): Promise<ArialLatestReleaseInfo> {
  const fallback: ArialLatestReleaseInfo = {
    version: ARIAL_RELEASE_VERSION,
    tagUrl: ARIAL_RELEASE_TAG_URL,
    installerName: ARIAL_INSTALLER_NAME,
    downloadUrl: ARIAL_INSTALLER_DOWNLOAD_URL,
  };

  try {
    const res = await fetch('https://api.github.com/repos/alfaazkhanofficial/Arial/releases/latest', {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'arial-ai-website',
      },
      next: { revalidate: 300 },
    });
    if (!res.ok) return fallback;

    const data = (await res.json()) as {
      tag_name?: string;
      html_url?: string;
      assets?: Array<{ name?: string; browser_download_url?: string }>;
    };
    const exeAsset = (data.assets || []).find(
      (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.exe') && typeof a.browser_download_url === 'string'
    );

    return {
      version: data.tag_name || fallback.version,
      tagUrl: data.html_url || fallback.tagUrl,
      installerName: exeAsset?.name || fallback.installerName,
      downloadUrl: exeAsset?.browser_download_url || fallback.downloadUrl,
    };
  } catch {
    return fallback;
  }
}
