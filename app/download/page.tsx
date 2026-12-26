import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icons';
import { ARIAL_REPO_URL, fetchLatestArialRelease } from '@/lib/release';

export const metadata: Metadata = { title: 'Download' };
export const revalidate = 300;

export default async function Download() {
  const release = await fetchLatestArialRelease();

  return (
    <main className="inner-page download-page">
      <section className="page-hero">
        <span className="section-kicker">DEPLOYMENT / WINDOWS</span>
        <h1>
          Your next workflow
          <br />
          <em>starts here.</em>
        </h1>
        <p>Download the Windows installer directly, then follow the setup steps below.</p>
        <div className="page-hero-meta">
          <span>
            <i className="status-dot" /> OFFICIAL RELEASE CHANNEL
          </span>
          <span>WINDOWS</span>
        </div>
      </section>
      <section className="download-card">
        <div className="download-card-top">
          <div className="download-icon">
            <Icon name="windows" size={31} />
          </div>
          <div>
            <span className="section-kicker">ARIAL AI / DESKTOP</span>
            <h2>ARIAL AI for Windows</h2>
            <p>Desktop AI assistant · Installer and release notes</p>
          </div>
          <span className="release-pill">
            <i /> Windows installer
          </span>
        </div>
        <div className="download-card-grid">
          <div>
            <span>PLATFORM</span>
            <b>Windows</b>
          </div>
          <div>
            <span>PACKAGE</span>
            <b>Windows installer (.exe)</b>
          </div>
          <div>
            <span>RELEASE TAG</span>
            <b>
              <a href={release.tagUrl} target="_blank" rel="noreferrer">
                {release.version}
              </a>
            </b>
          </div>
        </div>
        <a className="button button-primary download-main" href={release.downloadUrl} download={release.installerName}>
          <Icon name="download" size={19} /> Download installer <Icon name="arrow" size={16} />
        </a>
        <p className="download-disclaimer">
          Your browser will download {release.installerName} directly. You will stay on the ARIAL AI site.
        </p>
      </section>
      <section className="install-steps">
        <div className="steps-heading">
          <span className="section-kicker">GETTING STARTED</span>
          <h2>From download to first run.</h2>
          <p>Follow the release-specific instructions and requirements.</p>
        </div>
        <div className="steps-grid">
          <article>
            <span>01</span>
            <Icon name="download" size={22} />
            <h3>Get the installer</h3>
            <p>Click Download installer above. Your browser should begin downloading the Windows .exe file directly.</p>
          </article>
          <article>
            <span>02</span>
            <Icon name="shield" size={22} />
            <h3>Review the release</h3>
            <p>Check the version notes, requirements, and any configuration or provider credentials needed.</p>
          </article>
          <article>
            <span>03</span>
            <Icon name="monitor" size={22} />
            <h3>Install and configure</h3>
            <p>Run the installer, follow its setup instructions, then configure optional AI or voice providers if required.</p>
          </article>
        </div>
      </section>
      <section className="note-panel">
        <Icon name="shield" size={22} />
        <div>
          <b>Download safely</b>
          <p>
            The installer is served directly from the official ARIAL GitHub Releases channel. Run it only if you trust
            the publisher, and review Windows security prompts before proceeding.
          </p>
        </div>
      </section>
      <section className="download-bottom">
        <h2>Need the source or release notes?</h2>
        <p>Explore the repository for code, documentation, and current project details.</p>
        <Link className="button button-secondary" href={ARIAL_REPO_URL} target="_blank" rel="noreferrer">
          <Icon name="github" size={17} /> Open GitHub repository <Icon name="external" size={15} />
        </Link>
      </section>
    </main>
  );
}
