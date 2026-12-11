import { FunctionComponent, useEffect, useState } from 'react';
import GitHubButton from 'react-github-btn';
import { sendEvent } from '../utils/analytics';

type PlatformId = 'win' | 'mac' | 'linux';

interface InstallerOption {
  label: string;
  meta: string;
  href: string;
  recommended?: boolean;
  external?: boolean;
  ctaLabel?: string;
}

interface PackageManagerOption {
  name: string;
  command: string;
  url: string;
  note?: string;
}

interface PlatformConfig {
  id: PlatformId;
  label: string;
  icon: string;
  installerSubtitle: string;
  primaryCaption: string;
  primaryHref: string;
  installers: InstallerOption[];
  packageManagers: PackageManagerOption[];
}

const buildPlatforms = (
  version: string
): Record<PlatformId, PlatformConfig> => ({
  win: {
    id: 'win',
    label: 'Windows',
    icon: 'icon-windows',
    installerSubtitle: 'Windows 10 & 11 installers.',
    primaryCaption: 'Standard installer (EXE · x64)',
    primaryHref: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.setup.${version}.exe`,
    installers: [
      {
        label: 'Windows Installer',
        meta: 'EXE · x64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.setup.${version}.exe`,
        recommended: true
      },
      {
        label: 'Windows Portable',
        meta: 'Portable EXE · x64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.portable.${version}.exe`
      },
      {
        label: 'Microsoft Store',
        meta: 'Store App · x64',
        href: 'https://apps.microsoft.com/detail/9pk8dmsn00jj',
        external: true,
        ctaLabel: 'Open Store'
      }
    ],
    packageManagers: [
      {
        name: 'Winget',
        command: 'winget install mockoon',
        url: 'https://apps.microsoft.com/detail/9pk8dmsn00jj'
      },
      {
        name: 'Chocolatey',
        command: 'choco install mockoon',
        url: 'https://community.chocolatey.org/packages/mockoon'
      },
      {
        name: 'Scoop',
        command: 'scoop install extras/mockoon',
        url: 'https://github.com/ScoopInstaller/Extras/blob/master/bucket/mockoon.json',
        note: 'First-time setup: scoop bucket add extras'
      }
    ]
  },
  mac: {
    id: 'mac',
    label: 'macOS',
    icon: 'icon-apple',
    installerSubtitle: 'macOS disk images (notarized).',
    primaryCaption: 'Universal installer (Intel & Apple Silicon)',
    primaryHref: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.setup.${version}.universal.dmg`,
    installers: [
      {
        label: 'macOS Universal',
        meta: 'DMG · Universal',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.setup.${version}.universal.dmg`,
        recommended: true
      },
      {
        label: 'macOS Apple Silicon',
        meta: 'DMG · arm64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.setup.${version}.arm64.dmg`
      },
      {
        label: 'macOS Intel',
        meta: 'DMG · x64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon.setup.${version}.x64.dmg`
      }
    ],
    packageManagers: [
      {
        name: 'Homebrew',
        command: 'brew install --cask mockoon',
        url: 'https://formulae.brew.sh/cask/mockoon'
      }
    ]
  },
  linux: {
    id: 'linux',
    label: 'Linux',
    icon: 'icon-linux',
    installerSubtitle: 'Packages for x86_64 and ARM64.',
    primaryCaption: 'Debian / Ubuntu package (DEB · x86_64)',
    primaryHref: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon-${version}.amd64.deb`,
    installers: [
      {
        label: 'Debian / Ubuntu (x86_64)',
        meta: 'DEB · amd64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon-${version}.amd64.deb`,
        recommended: true
      },
      {
        label: 'Fedora / RHEL (x86_64)',
        meta: 'RPM · x86_64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon-${version}.x86_64.rpm`
      },
      {
        label: 'AppImage (x86_64)',
        meta: 'AppImage · x86_64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon-${version}.x86_64.AppImage`
      },
      {
        label: 'Debian / Ubuntu (ARM64)',
        meta: 'DEB · arm64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon-${version}.arm64.deb`
      },
      {
        label: 'AppImage (ARM64)',
        meta: 'AppImage · arm64',
        href: `https://github.com/mockoon/mockoon/releases/download/v${version}/mockoon-${version}.arm64.AppImage`
      }
    ],
    packageManagers: [
      {
        name: 'Homebrew',
        command: 'brew install --cask mockoon',
        url: 'https://formulae.brew.sh/cask/mockoon'
      },
      {
        name: 'Snap Store',
        command: 'sudo snap install mockoon',
        url: 'https://snapcraft.io/mockoon'
      },
      {
        name: 'Arch Linux (AUR)',
        command: 'yay -S mockoon-bin',
        url: 'https://aur.archlinux.org/packages/mockoon-bin'
      }
    ]
  }
});

const cliCommands = [
  {
    name: 'NPM',
    command: 'npm install -g @mockoon/cli',
    url: 'https://www.npmjs.com/package/@mockoon/cli'
  },
  {
    name: 'Docker',
    command: 'docker pull mockoon/cli:latest',
    url: 'https://hub.docker.com/r/mockoon/cli'
  }
];

const CommandSnippet: FunctionComponent<{
  name: string;
  command: string;
  url?: string;
  note?: string;
}> = function ({ name, command, url, note }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(command)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div>
      <div className='d-flex align-items-center justify-content-between mb-2'>
        <h3 className='h6 fw-semibold text-gray-900 mb-0'>{name}</h3>
        {url && (
          <a
            href={url}
            target='_blank'
            rel='noopener'
            className='fs-xs text-gray-600 text-decoration-none'
          >
            Package page <i className='icon-open ms-1' aria-hidden='true'></i>
          </a>
        )}
      </div>
      <div className='d-flex align-items-center justify-content-between gap-3 rounded-3 border border-gray-300 bg-light px-3 py-2'>
        <span className='font-monospace fs-sm text-gray-800 user-select-all text-break'>
          {command}
        </span>
        <button
          type='button'
          onClick={handleCopy}
          className='btn btn-xs btn-outline-white bg-white shadow-sm flex-shrink-0'
          aria-label={`Copy ${name} install command`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      {note && <p className='fs-xs text-gray-600 mt-1 mb-0'>{note}</p>}
    </div>
  );
};

const platformOrder: PlatformId[] = ['win', 'mac', 'linux'];

const DownloadSection: FunctionComponent<{ version: string }> = function ({
  version
}) {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('win');
  const [showSupport, setShowSupport] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    if (ua.includes('mac')) {
      setSelectedPlatform('mac');
    } else if (ua.includes('linux') && !ua.includes('android')) {
      setSelectedPlatform('linux');
    } else if (ua.includes('win')) {
      setSelectedPlatform('win');
    }
  }, []);

  const platforms = buildPlatforms(version);
  const current = platforms[selectedPlatform];

  const postDownload = (platform: PlatformId) => {
    sendEvent('event', 'download', platform);

    setTimeout(() => {
      setShowSupport(true);
    }, 500);
  };

  return (
    <div>
      <section
        id='download-section'
        className='pt-8 pt-lg-10 pb-8 bg-gradient-light-white border-bottom border-gray-300'
      >
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-12 col-lg-8 text-center'>
              <span className='badge rounded-pill text-bg-primary-subtle px-3 py-2 mb-4'>
                Desktop &amp; CLI
              </span>
              <h1 className='display-4 fw-bold mb-3'>
                Download <span className='text-primary'>Mockoon</span>
              </h1>
              <p className='lead text-gray-700 mb-6'>
                Available for Windows, macOS, and Linux. Free, open-source, and
                local-first—no account required.
              </p>

              <div>
                <a
                  className='btn btn-primary lift d-inline-flex align-items-center gap-2 px-5 shadow-sm'
                  href={current.primaryHref}
                  rel='noopener'
                  onClick={() => postDownload(current.id)}
                >
                  <i className={current.icon} aria-hidden='true'></i>
                  <span>Download for {current.label}</span>
                </a>
                <p className='fs-sm text-gray-600 mt-3 mb-0'>
                  {current.primaryCaption} · Version {version} ·{' '}
                  <a className='text-gray-700' href={`/releases/${version}/`}>
                    Release notes
                  </a>
                </p>
              </div>

              {showSupport && (
                <div
                  className='card border border-gray-300 shadow-light-lg p-5 mt-6 text-center fade-in mx-auto'
                  style={{ maxWidth: '560px' }}
                >
                  <h4 className='fw-bold mb-2'>
                    🚀 Thanks for downloading Mockoon!
                  </h4>
                  <p className='fs-sm text-gray-700 mb-4'>
                    Mockoon is proudly <strong>free</strong> and{' '}
                    <strong>open-source</strong>, maintained independently. Your
                    support helps fund ongoing development and maintenance.
                  </p>
                  <div className='d-flex justify-content-center gap-4 flex-wrap'>
                    <GitHubButton
                      href='https://github.com/mockoon/mockoon'
                      data-size='large'
                      data-show-count='true'
                      aria-label='Star mockoon/mockoon on GitHub'
                    >
                      Star
                    </GitHubButton>
                    <GitHubButton
                      href='https://github.com/sponsors/mockoon'
                      data-icon='octicon-heart'
                      data-size='large'
                      aria-label='Sponsor @mockoon on GitHub'
                    >
                      Sponsor
                    </GitHubButton>
                  </div>
                </div>
              )}

              <div
                className='d-flex justify-content-center align-items-stretch gap-3 mt-7'
                role='tablist'
                aria-label='Select operating system'
              >
                {platformOrder.map((id) => {
                  const item = platforms[id];
                  const isActive = id === selectedPlatform;

                  return (
                    <button
                      key={id}
                      type='button'
                      role='tab'
                      aria-selected={isActive}
                      onClick={() => setSelectedPlatform(id)}
                      className={`d-flex flex-column align-items-center justify-content-center gap-2 rounded-4 px-4 py-3 bg-white ${
                        isActive
                          ? 'border border-2 border-primary shadow text-primary'
                          : 'border border-gray-300 shadow-sm text-gray-700 lift'
                      }`}
                      style={{
                        minWidth: '104px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease-in-out'
                      }}
                    >
                      <i className={`${item.icon} fs-2`} aria-hidden='true'></i>
                      <span className='fs-xs fw-semibold'>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-7 py-md-9 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '880px' }}>
          <div className='row g-5'>
            <div className='col-12 col-md-4'>
              <h2 className='h4 fw-bold mb-1'>Mockoon Desktop</h2>
              <p className='fs-sm text-gray-600 mb-3'>
                {current.installerSubtitle}
              </p>
              <div className='d-flex flex-column gap-1 fs-xs'>
                <a
                  href='/tutorials/getting-started/'
                  className='text-decoration-none'
                >
                  5-minute getting started tutorial →
                </a>
                <a
                  href='https://github.com/mockoon/mockoon/releases'
                  target='_blank'
                  rel='noopener'
                  className='text-gray-600 text-decoration-none'
                >
                  Previous releases on GitHub{' '}
                  <i className='icon-open ms-1' aria-hidden='true'></i>
                </a>
              </div>
            </div>

            <div className='col-12 col-md-8'>
              <div>
                {current.installers.map((installer, index) => (
                  <div
                    key={installer.label}
                    className={`d-flex align-items-center justify-content-between gap-3 py-3 ${
                      index < current.installers.length - 1
                        ? 'border-bottom border-gray-300'
                        : ''
                    }`}
                  >
                    <div className='d-flex align-items-center flex-wrap gap-2'>
                      <span className='fw-medium text-gray-900 fs-sm'>
                        {installer.label}
                      </span>
                      {installer.recommended && (
                        <span className='badge rounded-pill text-bg-primary-subtle'>
                          Recommended
                        </span>
                      )}
                    </div>
                    <div className='d-flex align-items-center gap-3 flex-shrink-0'>
                      <span className='fs-xs text-gray-600 d-none d-sm-inline'>
                        {installer.meta}
                      </span>
                      <a
                        href={installer.href}
                        target={installer.external ? '_blank' : undefined}
                        rel='noopener'
                        onClick={() => postDownload(current.id)}
                        className={`btn btn-xs px-3 shadow-sm ${
                          installer.recommended
                            ? 'btn-primary'
                            : 'btn-outline-white bg-white'
                        }`}
                      >
                        {installer.ctaLabel ?? 'Download'}
                        {installer.external && (
                          <i className='icon-open ms-1' aria-hidden='true'></i>
                        )}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-7 py-md-9 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '880px' }}>
          <div className='row g-5'>
            <div className='col-12 col-md-4'>
              <h2 className='h4 fw-bold mb-1'>Package managers</h2>
              <p className='fs-sm text-gray-600 mb-0'>
                Install via CLI on {current.label}.
              </p>
            </div>

            <div className='col-12 col-md-8'>
              <div className='d-flex flex-column gap-4'>
                {current.packageManagers.map((pm) => (
                  <CommandSnippet
                    key={pm.name}
                    name={pm.name}
                    command={pm.command}
                    url={pm.url}
                    note={pm.note}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-7 py-md-9 border-bottom border-gray-300'>
        <div className='container' style={{ maxWidth: '880px' }}>
          <div className='row g-5'>
            <div className='col-12 col-md-4'>
              <h2 className='h4 fw-bold mb-1'>Mockoon CLI</h2>
              <p className='fs-sm text-gray-600 mb-2'>
                Run mock APIs in CI/CD pipelines, containers, and headless
                environments.
              </p>
              <a
                href='/cli/'
                className='fs-xs fw-semibold text-decoration-none'
              >
                Learn more about Mockoon CLI →
              </a>
            </div>

            <div className='col-12 col-md-8'>
              <div className='d-flex flex-column gap-4'>
                {cliCommands.map((cmd) => (
                  <CommandSnippet
                    key={cmd.name}
                    name={cmd.name}
                    command={cmd.command}
                    url={cmd.url}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DownloadSection;
