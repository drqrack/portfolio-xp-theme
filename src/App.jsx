import React from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import { contact, summary, profile, services, skills, resumeSkills, experience, education, training, projects, testimonials } from './data/portfolioData';

const RUN_COMMANDS = {
  notepad: 'open-resume',
  'resume.txt': 'open-resume',
  iexplore: 'open-explorer',
  explorer: 'open-documents',
  'explorer.exe': 'open-documents',
  mycomputer: 'open-mycomputer',
  control: 'open-control-panel',
  'control.exe': 'open-control-panel',
  mail: 'open-email',
  outlook: 'open-email',
};

const PROPERTY_TYPE_LABEL = {
  app: 'System Item',
  folder: 'File Folder',
  file: 'Text Document',
};

function App() {
  // Track opened windows/icons that appear in the taskbar and on the desktop when opened
  const [openIcons, setOpenIcons] = React.useState([]);
  const zBase = React.useRef(10);

  const getNextZ = () => ++zBase.current;

  // ---------------- Desktop icons (apps, folders, files) ----------------
  const DEFAULT_ICONS = [
    { id: 'explorer', name: 'Internet Explorer', src: '/xp-icons/explorer.png', kind: 'app', createdAt: 1 },
    { id: 'documents', name: 'My Documents', src: '/xp-icons/folderopen.jpg', kind: 'app', createdAt: 2 },
    { id: 'mycomputer', name: 'My Computer', src: '/xp-icons/mycomputer.jpg', kind: 'app', createdAt: 3 },
    { id: 'users', name: 'About Me', src: '/xp-icons/users.png', kind: 'app', createdAt: 4 },
    { id: 'resume', name: 'resume.txt', src: '/xp-icons/notepad.svg', kind: 'app', createdAt: 5 },
    { id: 'testimonials', name: 'testimonials.txt', src: '/xp-icons/testimonials.svg', kind: 'app', createdAt: 6 },
    { id: 'recyclebin', name: 'Recycle Bin', src: '/xp-icons/recyclebin.svg', kind: 'app', createdAt: 7 },
  ];

  const [desktopIcons, setDesktopIcons] = React.useState(() => {
    try {
      const saved = localStorage.getItem('xpDesktopIcons');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_ICONS;
  });

  const [recycleBin, setRecycleBin] = React.useState(() => {
    try {
      const saved = localStorage.getItem('xpRecycleBin');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('xpDesktopIcons', JSON.stringify(desktopIcons));
    } catch {
      // ignore
    }
  }, [desktopIcons]);

  React.useEffect(() => {
    try {
      localStorage.setItem('xpRecycleBin', JSON.stringify(recycleBin));
    } catch {
      // ignore
    }
  }, [recycleBin]);

  // Swap the Recycle Bin icon between empty/full artwork as its contents change.
  React.useEffect(() => {
    const nextSrc = recycleBin.length > 0 ? '/xp-icons/recyclebin-full.svg' : '/xp-icons/recyclebin.svg';
    setDesktopIcons((prev) => {
      const bin = prev.find((i) => i.id === 'recyclebin');
      if (!bin || bin.src === nextSrc) return prev;
      return prev.map((i) => (i.id === 'recyclebin' ? { ...i, src: nextSrc } : i));
    });
  }, [recycleBin]);

  const [clipboard, setClipboard] = React.useState(null); // { id, mode: 'copy' | 'cut' } | null
  const [pendingRenameId, setPendingRenameId] = React.useState(null);
  const [propertiesIcon, setPropertiesIcon] = React.useState(null);

  const handleReorderIcons = (next) => setDesktopIcons(next);

  // Note: each state update below is a separate, independent setState call —
  // never nest a setState call inside another state updater's callback. React
  // may invoke updater callbacks more than once (e.g. under StrictMode in
  // dev), and a nested setState as a side effect would then fire multiple
  // times too, silently duplicating items.
  const handleDeleteIcon = (id) => {
    const icon = desktopIcons.find((i) => i.id === id);
    if (!icon) return;
    setRecycleBin((prev) => [...prev, { ...icon, deletedAt: Date.now() }]);
    setDesktopIcons((prev) => prev.filter((i) => i.id !== id));
    setClipboard((c) => (c && c.id === id ? null : c));
    setOpenIcons((prev) => prev.filter((p) => p.id !== id));
  };

  const handleRestoreFromBin = (id) => {
    const icon = recycleBin.find((i) => i.id === id);
    if (!icon) return;
    // eslint-disable-next-line no-unused-vars
    const { deletedAt, ...rest } = icon;
    setDesktopIcons((prev) => [...prev, rest]);
    setRecycleBin((prev) => prev.filter((i) => i.id !== id));
  };

  const handlePermanentDelete = (id) => {
    setRecycleBin((prev) => prev.filter((i) => i.id !== id));
    setOpenIcons((prev) => prev.filter((p) => p.id !== id));
  };

  const handleEmptyBin = () => {
    setOpenIcons((prev) => prev.filter((p) => !recycleBin.find((b) => b.id === p.id)));
    setRecycleBin([]);
  };

  const handleCopyIcon = (id) => setClipboard({ id, mode: 'copy' });
  const handleCutIcon = (id) => setClipboard({ id, mode: 'cut' });

  const handlePasteIcon = () => {
    if (!clipboard) return;
    if (clipboard.mode === 'cut') {
      // Pasting a cut item back onto the same desktop is effectively a no-op move.
      setClipboard(null);
      return;
    }
    const source = desktopIcons.find((i) => i.id === clipboard.id);
    if (!source) return;
    const newIcon = {
      ...source,
      id: `${source.id}-copy-${Date.now()}`,
      name: source.name.startsWith('Copy of ') ? source.name : `Copy of ${source.name}`,
      createdAt: Date.now(),
    };
    setDesktopIcons((prev) => [...prev, newIcon]);
  };

  const handleRenameIcon = (id, newName) => {
    setDesktopIcons((prev) => prev.map((i) => (i.id === id ? { ...i, name: newName } : i)));
    setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, name: newName } : p)));
  };

  const handleCreateFolder = () => {
    const id = `folder-${Date.now()}`;
    setDesktopIcons((prev) => [...prev, { id, name: 'New Folder', src: '/xp-icons/folderopen.jpg', kind: 'folder', createdAt: Date.now() }]);
    setPendingRenameId(id);
  };

  const handleCreateFile = () => {
    const id = `file-${Date.now()}`;
    setDesktopIcons((prev) => [...prev, { id, name: 'New Text Document.txt', src: '/xp-icons/notepad.svg', kind: 'file', content: '', createdAt: Date.now() }]);
    setPendingRenameId(id);
  };

  const handleSortIcons = (mode) => {
    setDesktopIcons((prev) => {
      const copy = [...prev];
      if (mode === 'name') copy.sort((a, b) => a.name.localeCompare(b.name));
      else if (mode === 'date') copy.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      return copy;
    });
  };

  const handleUpdateFileContent = (id, content) => {
    setDesktopIcons((prev) => prev.map((i) => (i.id === id ? { ...i, content } : i)));
  };

  const WINDOW_META = {
    resume: { name: 'resume.txt', src: '/xp-icons/notepad.svg' },
    testimonials: { name: 'testimonials.txt', src: '/xp-icons/testimonials.svg' },
    explorer: { name: 'Internet Explorer', src: '/xp-icons/explorer.png' },
    documents: { name: 'My Documents', src: '/xp-icons/folderopen.jpg' },
    mycomputer: { name: 'My Computer', src: '/xp-icons/mycomputer.jpg' },
    users: { name: 'About Me', src: '/xp-icons/users.png' },
    recyclebin: { name: 'Recycle Bin', src: '/xp-icons/recyclebin.svg' },
    pictures: { name: 'My Pictures', src: '/xp-icons/pictures.svg' },
    music: { name: 'My Music', src: '/xp-icons/music.svg' },
    network: { name: 'My Network Places', src: '/xp-icons/network-places.svg' },
    email: { name: 'New Message', src: '/xp-icons/mail.svg' },
    'control-panel': { name: 'Display Properties', src: '/xp-icons/controlpanel.svg' },
    help: { name: 'Help and Support', src: '/xp-icons/help.svg' },
  };

  const handleOpenIcon = (icon) => {
    // icon: { id, name, src }
    setOpenIcons((prev) => {
      const found = prev.find((p) => p.id === icon.id);
      if (found) {
        // bring to front and show
        return prev.map((p) => (p.id === icon.id ? { ...p, visible: true, z: getNextZ() } : p));
      }
      const cascade = prev.length % 6;
      // On narrow screens the window fills nearly the whole viewport (see the
      // mobile breakpoint in xp-theme.css), so anchor it flush instead of
      // cascading it off-screen.
      const isNarrow = window.innerWidth <= 560;
      const maxLeft = Math.max(8, window.innerWidth - 240);
      const maxTop = Math.max(8, window.innerHeight - 220);
      const newIcon = {
        ...icon,
        visible: true,
        z: getNextZ(),
        left: isNarrow ? 8 : Math.min(120 + cascade * 30, maxLeft),
        top: isNarrow ? 8 : Math.min(90 + cascade * 30, maxTop),
      };
      return [...prev, newIcon];
    });
  };

  const openById = (id) => {
    const meta = WINDOW_META[id];
    if (!meta) return;
    handleOpenIcon({ id, name: meta.name, src: meta.src });
  };

  const handleCloseIcon = (id) => {
    // remove from taskbar (and also close window)
    setOpenIcons((prev) => prev.filter((p) => p.id !== id));
    setMaximizedWindow((prev) => (prev === id ? null : prev));
  };

  const handleMinimizeWindow = (id) => {
    setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, visible: false } : p)));
  };

  const handleBringToFront = (id) => {
    setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, z: getNextZ() } : p)));
  };

  const [maximizedWindow, setMaximizedWindow] = React.useState(null);

  const handleMoveWindow = (id, left, top) => {
    if (maximizedWindow === id) return; // Don't move if maximized
    const clampedLeft = Math.min(Math.max(left, -200), window.innerWidth - 80);
    const clampedTop = Math.min(Math.max(top, 0), window.innerHeight - 60);
    setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, left: clampedLeft, top: clampedTop } : p)));
  };

  const handleMaximizeWindow = (id) => {
    setMaximizedWindow((prev) => (prev === id ? null : id));
  };

  // active (topmost, visible) window id, for taskbar highlighting
  const activeId = React.useMemo(() => {
    const visible = openIcons.filter((o) => o.visible);
    if (visible.length === 0) return null;
    return visible.reduce((a, b) => (b.z > a.z ? b : a)).id;
  }, [openIcons]);

  // Drag handling for windows (so they can be moved by dragging the header)
  const dragRef = React.useRef(null);

  const startWindowDrag = (e, id) => {
    e.preventDefault();
    const target = openIcons.find((o) => o.id === id);
    if (!target) return;
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: target.left || 100,
      origTop: target.top || 100,
    };

    const onMouseMove = (moveEvent) => {
      if (!dragRef.current) return;
      const dx = moveEvent.clientX - dragRef.current.startX;
      const dy = moveEvent.clientY - dragRef.current.startY;
      handleMoveWindow(dragRef.current.id, dragRef.current.origLeft + dx, dragRef.current.origTop + dy);
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      dragRef.current = null;
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  // Clicking a taskbar entry: if it's already the active, visible window, minimize it.
  // Otherwise show it and bring it to front (classic XP taskbar toggle behavior).
  const handleTaskbarClick = (id) => {
    const win = openIcons.find((o) => o.id === id);
    if (!win) return;
    if (win.visible && activeId === id) {
      handleMinimizeWindow(id);
    } else {
      setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, visible: true, z: getNextZ() } : p)));
    }
  };

  // ---------------- Display Properties (desktop theme) ----------------
  const THEMES = ['luna-blue', 'olive-green', 'silver'];
  const [theme, setTheme] = React.useState(() => {
    try {
      return localStorage.getItem('xpTheme') || 'luna-blue';
    } catch {
      return 'luna-blue';
    }
  });
  React.useEffect(() => {
    try {
      localStorage.setItem('xpTheme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // ---------------- Run dialog ----------------
  const [isRunOpen, setIsRunOpen] = React.useState(false);
  const [runValue, setRunValue] = React.useState('');
  const [runError, setRunError] = React.useState('');

  const submitRun = () => {
    const cmd = runValue.trim().toLowerCase();
    const action = RUN_COMMANDS[cmd];
    if (action) {
      handleStartAction(action);
      setIsRunOpen(false);
      setRunValue('');
      setRunError('');
    } else {
      setRunError(`Windows cannot find '${runValue}'. Make sure you typed the name correctly, and then try again.`);
    }
  };

  // ---------------- Log off / shutdown ----------------
  // sessionState: 'desktop' | 'logging-off' | 'welcome' | 'shutting-down' | 'off' | 'standby'
  const [sessionState, setSessionState] = React.useState('desktop');
  const [showLogoffDialog, setShowLogoffDialog] = React.useState(false);
  const [showShutdownDialog, setShowShutdownDialog] = React.useState(false);

  React.useEffect(() => {
    if (sessionState === 'logging-off') {
      const t = setTimeout(() => setSessionState('welcome'), 1400);
      return () => clearTimeout(t);
    }
    if (sessionState === 'shutting-down') {
      const t = setTimeout(() => setSessionState('off'), 1400);
      return () => clearTimeout(t);
    }
  }, [sessionState]);

  const handleStartAction = (action) => {
    switch (action) {
      case 'open-explorer': openById('explorer'); break;
      case 'open-email': openById('email'); break;
      case 'open-documents': openById('documents'); break;
      case 'open-pictures': openById('pictures'); break;
      case 'open-music': openById('music'); break;
      case 'open-mycomputer': openById('mycomputer'); break;
      case 'open-control-panel': openById('control-panel'); break;
      case 'open-help': openById('help'); break;
      case 'open-network': openById('network'); break;
      case 'open-resume': openById('resume'); break;
      case 'open-run': setIsRunOpen(true); setRunValue(''); setRunError(''); break;
      case 'log-off': setShowLogoffDialog(true); break;
      case 'shutdown': setShowShutdownDialog(true); break;
      default: break;
    }
  };

  // Render window content based on icon type
  const renderWindowContent = (w) => {
    switch (w.id) {
      case 'resume':
        return (
          <>
            <div className="resume-toolbar">
              <button onClick={() => window.print()}>
                <img src="/xp-icons/notepad.svg" alt="" />
                Print
              </button>
              <button onClick={() => {
                const content = document.querySelector('.resume-content').innerText;
                navigator.clipboard.writeText(content);
              }}>
                <img src="/xp-icons/notepad.svg" alt="" />
                Copy
              </button>
              <button onClick={() => window.open(contact.resumePdf, '_blank')}>
                <img src="/xp-icons/notepad.svg" alt="" />
                Open PDF
              </button>
            </div>
            <div className="resume-content">
              <h1>{contact.legalName}</h1>
              <div className="resume-subtitle">{contact.title}</div>

              <div className="contact-info">
                📧 {contact.email} &nbsp; 📞 {contact.phone} &nbsp; 📍 {contact.location}
                <br />
                🔗 {contact.linkedin} &nbsp; 📂 {contact.github}
              </div>

              <h2>Profile</h2>
              <div className="section">{profile}</div>

              <h2>Technical Skills</h2>
              <div className="section">
                <ul>
                  {resumeSkills.technical.map((s) => (
                    <li key={s.label}><strong>{s.label}:</strong> {s.detail}</li>
                  ))}
                </ul>
              </div>

              <h2>Soft Skills</h2>
              <div className="section">
                <ul>
                  {resumeSkills.soft.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>

              <h2>Professional Experience</h2>
              <div className="section">
                {experience.map((job, i) => (
                  <div key={i} style={{ marginBottom: 14 }}>
                    <div className="job-title">{job.title} | {job.company}</div>
                    <div className="job-period">{job.period}{job.location ? ` · ${job.location}` : ''}</div>
                    <ul>
                      {job.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              <h2>Education</h2>
              <div className="section">
                {education.map((ed, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div className="job-title">{ed.program}</div>
                    <div className="edu-school">{ed.school}</div>
                    {ed.period && <div className="job-period">{ed.period}{ed.location ? ` · ${ed.location}` : ''}</div>}
                    {ed.detail && <div className="edu-detail">{ed.detail}</div>}
                  </div>
                ))}
              </div>

              <h2>Training</h2>
              <div className="section">
                {training.map((t, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div className="job-title">{t.name}</div>
                    <div className="edu-school">{t.provider}</div>
                    <div className="job-period">{t.period}{t.location ? ` · ${t.location}` : ''}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'testimonials':
        return (
          <div className="notepad-content">
            <pre>
{`What people say about working with ${contact.name}:\n\n` +
  testimonials.map((t) => `"${t.quote}"\n    — ${t.author}\n`).join('\n')}
            </pre>
          </div>
        );

      case 'explorer':
        return (
          <div className="explorer-content">
            <div className="explorer-toolbar">
              <button>🔙 Back</button>
              <button>🔜 Forward</button>
              <button onClick={() => window.location.reload()}>🔄 Refresh</button>
              <button onClick={() => window.open(contact.portfolio, '_blank')}>🏠 Home</button>
            </div>
            <div className="explorer-address-bar">
              <span>Address:</span>
              <input type="text" value={contact.portfolio} readOnly />
              <button onClick={() => window.open(contact.portfolio, '_blank')}>Go</button>
            </div>
            <div className="explorer-body">
              <h2>🌐 Projects</h2>
              <div className="project-grid">
                {projects.map((p) => (
                  <div
                    key={p.name}
                    className="project-card"
                    onClick={() => p.link && window.open(p.link, '_blank')}
                    style={{ cursor: p.link ? 'pointer' : 'default', opacity: p.link ? 1 : 0.7 }}
                  >
                    <img src="/xp-icons/folderopen.jpg" alt="Project" />
                    <div className="project-info">
                      <h3>{p.name}</h3>
                      <p>{p.category}{p.link ? ` · ${p.link.replace('https://', '')}` : ' · link coming soon'}</p>
                      {p.tech && <p className="project-tech">{p.tech}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="documents-content">
            <div className="folder-toolbar">
              <span>📁 My Documents</span>
            </div>
            <div className="folder-grid">
              <div className="folder-item" onClick={() => openById('explorer')}>
                <img src="/xp-icons/folderopen.jpg" alt="Folder" />
                <span>Projects</span>
              </div>
              <div className="folder-item" onClick={() => openById('testimonials')}>
                <img src="/xp-icons/testimonials.svg" alt="File" />
                <span>testimonials.txt</span>
              </div>
              <div className="folder-item" onClick={() => window.open(contact.resumePdf, '_blank')}>
                <img src="/xp-icons/notepad.svg" alt="File" />
                <span>Resume.pdf</span>
              </div>
              <div className="folder-item" onClick={() => openById('resume')}>
                <img src="/xp-icons/notepad.svg" alt="File" />
                <span>resume.txt</span>
              </div>
              <div className="folder-item" onClick={() => openById('users')}>
                <img src="/xp-icons/users.png" alt="Folder" />
                <span>About Me</span>
              </div>
              <div className="folder-item" onClick={() => openById('pictures')}>
                <img src="/xp-icons/pictures.svg" alt="Folder" />
                <span>Screenshots</span>
              </div>
            </div>
          </div>
        );

      case 'mycomputer':
        return (
          <div className="mycomputer-content">
            <div className="system-info-header">
              <h2>💻 Skill Set</h2>
            </div>
            <div className="drives-section">
              <h3>Core Competencies</h3>
              <div className="drive-grid">
                {skills.map((s) => (
                  <div className="drive-item" key={s.name}>
                    <img src="/xp-icons/mycomputer.jpg" alt="Drive" />
                    <div className="drive-info">
                      <span className="drive-name">{s.name} ({s.detail})</span>
                      <div className="drive-bar">
                        <div className="drive-used" style={{ width: `${s.level}%` }}></div>
                      </div>
                      <span className="drive-space">{s.level}% proficiency</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="links-section">
              <h3>🔗 Quick Links</h3>
              <div className="quick-links">
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="quick-link">📂 GitHub</a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="quick-link">💼 LinkedIn</a>
                <a href={`mailto:${contact.email}`} className="quick-link">✉️ Email Me</a>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="users-content">
            <div className="profile-header">
              <img src="/xp-icons/users.png" alt="Profile" className="profile-avatar" />
              <div className="profile-info">
                <h2>{contact.name}</h2>
                <p className="profile-title">{contact.title}</p>
                <p className="profile-location">📍 {contact.location}</p>
              </div>
            </div>
            <div className="about-section">
              <h3>About Me</h3>
              <p>{summary}</p>
            </div>
            <div className="interests-section">
              <h3>What I Do</h3>
              <div className="interest-tags">
                {services.map((s) => (
                  <span className="tag" key={s.name} title={s.detail}>{s.name}</span>
                ))}
              </div>
            </div>
            <div className="social-section">
              <h3>Connect With Me</h3>
              <div className="social-links">
                <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={contact.portfolio} target="_blank" rel="noopener noreferrer">Portfolio</a>
              </div>
            </div>
          </div>
        );

      case 'music':
        return (
          <div className="users-content">
            <div className="about-section">
              <h3>🎵 Sound Production</h3>
              <p>{services.find((s) => s.name === 'Sound Production')?.detail}</p>
            </div>
            <div className="about-section">
              <h3>Studio Feedback</h3>
              <p style={{ fontStyle: 'italic' }}>
                "{testimonials.find((t) => t.author.startsWith('Hydra'))?.quote}"
                <br />— {testimonials.find((t) => t.author.startsWith('Hydra'))?.author}
              </p>
            </div>
          </div>
        );

      case 'pictures':
        return (
          <div className="documents-content">
            <div className="folder-toolbar"><span>🖼️ My Pictures</span></div>
            <div style={{ padding: 30, textAlign: 'center', color: '#666' }}>
              This folder is empty.
              <br />
              <span style={{ fontSize: 11 }}>Check the Projects folder in Internet Explorer for live work.</span>
            </div>
          </div>
        );

      case 'network':
        return (
          <div className="documents-content">
            <div className="folder-toolbar"><span>🌐 My Network Places</span></div>
            <div className="folder-grid">
              <div className="folder-item" onClick={() => window.open(contact.github, '_blank')}>
                <img src="/xp-icons/network-places.svg" alt="GitHub" />
                <span>GitHub</span>
              </div>
              <div className="folder-item" onClick={() => window.open(contact.linkedin, '_blank')}>
                <img src="/xp-icons/network-places.svg" alt="LinkedIn" />
                <span>LinkedIn</span>
              </div>
              <div className="folder-item" onClick={() => window.open(contact.portfolio, '_blank')}>
                <img src="/xp-icons/network-places.svg" alt="Portfolio" />
                <span>Portfolio</span>
              </div>
            </div>
          </div>
        );

      case 'email': {
        return <EmailCompose contact={contact} />;
      }

      case 'control-panel':
        return (
          <div className="mycomputer-content">
            <div className="system-info-header"><h2>🎨 Display Properties</h2></div>
            <div className="links-section">
              <h3>Color Scheme</h3>
              <div className="quick-links">
                {THEMES.map((t) => (
                  <button
                    key={t}
                    className={`theme-swatch theme-swatch-${t} ${theme === t ? 'active' : ''}`}
                    onClick={() => setTheme(t)}
                  >
                    {t === 'luna-blue' ? 'Windows XP (Blue)' : t === 'olive-green' ? 'Olive Green' : 'Silver'}
                  </button>
                ))}
              </div>
            </div>
            <div className="links-section">
              <h3>System</h3>
              <p style={{ fontSize: 12 }}>
                Installed components: React, Vite, Tailwind CSS.<br />
                Logged in as: {contact.name}
              </p>
            </div>
          </div>
        );

      case 'help':
        return (
          <div className="documents-content" style={{ padding: 20, color: '#000' }}>
            <h2 style={{ color: '#003399' }}>Help and Support</h2>
            <p>This desktop is a Windows XP-styled portfolio for {contact.name}.</p>
            <ul>
              <li>Double-click a desktop icon to open it.</li>
              <li>Drag icons to rearrange them; drag window title bars to move windows.</li>
              <li>Right-click the desktop for options like Arrange Icons and Properties.</li>
              <li>Use the Start Menu's Run... to type a command, e.g. "notepad".</li>
            </ul>
            <p>Need to reach {contact.name} directly? Email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
          </div>
        );

      case 'recyclebin':
        return (
          <div className="documents-content">
            <div className="folder-toolbar recyclebin-toolbar">
              <span>🗑️ Recycle Bin</span>
              {recycleBin.length > 0 && (
                <button className="empty-bin-button" onClick={handleEmptyBin}>Empty Recycle Bin</button>
              )}
            </div>
            {recycleBin.length === 0 ? (
              <div style={{ padding: 30, textAlign: 'center', color: '#666' }}>
                The Recycle Bin is empty.
              </div>
            ) : (
              <div className="folder-grid">
                {recycleBin.map((item) => (
                  <div className="folder-item recyclebin-item" key={item.id}>
                    <img src={item.src} alt={item.name} />
                    <span>{item.name}</span>
                    <div className="recyclebin-item-actions">
                      <button onClick={() => handleRestoreFromBin(item.id)} title="Restore">↺</button>
                      <button onClick={() => handlePermanentDelete(item.id)} title="Delete Permanently">×</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        if (w.kind === 'folder') {
          return (
            <div className="documents-content">
              <div className="folder-toolbar"><span>📁 {w.name}</span></div>
              <div style={{ padding: 30, textAlign: 'center', color: '#666' }}>
                This folder is empty.
              </div>
            </div>
          );
        }
        if (w.kind === 'file') {
          const liveIcon = desktopIcons.find((i) => i.id === w.id);
          return (
            <textarea
              className="notepad-content notepad-editable"
              value={liveIcon ? liveIcon.content : ''}
              onChange={(e) => handleUpdateFileContent(w.id, e.target.value)}
              spellCheck={false}
            />
          );
        }
        return (
          <div style={{ padding: '20px', color: '#000' }}>
            <h3>{w.name}</h3>
            <p>This window is under construction.</p>
          </div>
        );
    }
  };

  return (
    <div className={`xp-root theme-${theme}`}>
      {sessionState === 'desktop' && (
        <>
          <Header
            openIcons={openIcons}
            activeId={activeId}
            onCloseIcon={handleCloseIcon}
            onActivateIcon={handleTaskbarClick}
            onAction={handleStartAction}
          />
          <MainContent
            icons={desktopIcons}
            clipboard={clipboard}
            pendingRenameId={pendingRenameId}
            onOpenIcon={handleOpenIcon}
            onReorderIcons={handleReorderIcons}
            onDeleteIcon={handleDeleteIcon}
            onCopyIcon={handleCopyIcon}
            onCutIcon={handleCutIcon}
            onPasteIcon={handlePasteIcon}
            onRenameIcon={handleRenameIcon}
            onCreateFolder={handleCreateFolder}
            onCreateFile={handleCreateFile}
            onSortIcons={handleSortIcons}
            onShowProperties={setPropertiesIcon}
            onOpenDisplayProperties={() => openById('control-panel')}
            onConsumePendingRename={() => setPendingRenameId(null)}
          />

          {/* Render windows for opened icons */}
          {openIcons.map((w) => (
            <div
              key={w.id}
              className={`window draggable-window ${maximizedWindow === w.id ? 'maximized' : ''} ${w.id === 'resume' ? 'resume-window' : ''}`}
              style={{
                display: w.visible ? 'block' : 'none',
                left: maximizedWindow === w.id ? 0 : w.left,
                top: maximizedWindow === w.id ? 0 : w.top,
                zIndex: w.z,
                position: 'absolute'
              }}
              onMouseDown={() => handleBringToFront(w.id)}
            >
              <div
                className="window-header window-drag-handle"
                onMouseDown={(e) => maximizedWindow !== w.id && startWindowDrag(e, w.id)}
                onDoubleClick={() => handleMaximizeWindow(w.id)}
              >
                <span className="window-title">
                  <img src={w.src} alt="" style={{ width: 14, height: 14, marginRight: 6 }} />
                  {w.name}
                </span>
                <div className="window-controls">
                  <button className="minimize" aria-label="Minimize" onClick={() => handleMinimizeWindow(w.id)}>_</button>
                  <button className="maximize" aria-label={maximizedWindow === w.id ? 'Restore' : 'Maximize'} onClick={() => handleMaximizeWindow(w.id)}>{maximizedWindow === w.id ? '❐' : '□'}</button>
                  <button className="close" aria-label="Close" onClick={() => handleCloseIcon(w.id)}>×</button>
                </div>
              </div>
              <div className="window-content">
                {renderWindowContent(w)}
              </div>
            </div>
          ))}

          {/* Run dialog */}
          {isRunOpen && (
            <div className="modal-overlay" onClick={() => setIsRunOpen(false)}>
              <div className="run-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="run-dialog-header">Run</div>
                <div className="run-dialog-body">
                  <img src="/xp-icons/notepad.svg" alt="" />
                  <div style={{ flex: 1 }}>
                    <p>Type the name of a program, and Windows will open it for you.</p>
                    <div className="run-dialog-input-row">
                      <label>Open:</label>
                      <input
                        autoFocus
                        type="text"
                        value={runValue}
                        onChange={(e) => setRunValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && submitRun()}
                      />
                    </div>
                    {runError && <p className="run-dialog-error">{runError}</p>}
                  </div>
                </div>
                <div className="run-dialog-footer">
                  <button onClick={submitRun}>OK</button>
                  <button onClick={() => setIsRunOpen(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}

          {/* Log off dialog */}
          {showLogoffDialog && (
            <div className="modal-overlay" onClick={() => setShowLogoffDialog(false)}>
              <div className="session-dialog" onClick={(e) => e.stopPropagation()}>
                <p>Are you sure you want to log off?</p>
                <div className="session-dialog-actions">
                  <button onClick={() => { setShowLogoffDialog(false); setSessionState('logging-off'); }}>Log Off</button>
                  <button onClick={() => setShowLogoffDialog(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}

          {/* Shutdown dialog */}
          {showShutdownDialog && (
            <div className="modal-overlay" onClick={() => setShowShutdownDialog(false)}>
              <div className="session-dialog" onClick={(e) => e.stopPropagation()}>
                <p>What do you want the computer to do?</p>
                <div className="session-dialog-actions">
                  <button onClick={() => { setShowShutdownDialog(false); setSessionState('standby'); }}>Stand By</button>
                  <button onClick={() => { setShowShutdownDialog(false); setSessionState('shutting-down'); }}>Turn Off</button>
                  <button onClick={() => { setShowShutdownDialog(false); setSessionState('shutting-down'); setTimeout(() => window.location.reload(), 1600); }}>Restart</button>
                  <button onClick={() => setShowShutdownDialog(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}

          {/* Icon properties dialog */}
          {propertiesIcon && (
            <div className="modal-overlay" onClick={() => setPropertiesIcon(null)}>
              <div className="properties-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="properties-dialog-header">
                  <img src={propertiesIcon.src} alt="" />
                  {propertiesIcon.name} Properties
                </div>
                <div className="properties-dialog-body">
                  <div className="properties-row"><span>Name:</span><span>{propertiesIcon.name}</span></div>
                  <div className="properties-row"><span>Type:</span><span>{PROPERTY_TYPE_LABEL[propertiesIcon.kind] || 'System Item'}</span></div>
                  <div className="properties-row"><span>Location:</span><span>Desktop</span></div>
                  {propertiesIcon.kind !== 'app' && propertiesIcon.createdAt && (
                    <div className="properties-row"><span>Created:</span><span>{new Date(propertiesIcon.createdAt).toLocaleString()}</span></div>
                  )}
                </div>
                <div className="properties-dialog-footer">
                  <button onClick={() => setPropertiesIcon(null)}>OK</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {sessionState === 'logging-off' && (
        <div className="transition-screen"><span>Logging off...</span></div>
      )}

      {sessionState === 'welcome' && (
        <div className="welcome-screen" onClick={() => setSessionState('desktop')}>
          <img src="/xp-icons/users.png" alt="" className="welcome-avatar" />
          <div className="welcome-name">{contact.name}</div>
          <div className="welcome-hint">Click your name to log back in</div>
        </div>
      )}

      {sessionState === 'shutting-down' && (
        <div className="transition-screen"><span>Windows is shutting down...</span></div>
      )}

      {sessionState === 'off' && (
        <div className="shutdown-screen" onClick={() => setSessionState('desktop')}>
          <span>It's now safe to turn off your computer.</span>
          <span className="shutdown-hint">(click anywhere to turn back on)</span>
        </div>
      )}

      {sessionState === 'standby' && (
        <div className="standby-screen" onClick={() => setSessionState('desktop')} />
      )}
    </div>
  );
}

function EmailCompose({ contact }) {
  const [subject, setSubject] = React.useState("Let's work together");
  const [body, setBody] = React.useState('Hi Chris,\n\n');

  const send = () => {
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="email-content">
      <div className="email-row"><label>To:</label><input type="text" value={contact.email} readOnly /></div>
      <div className="email-row"><label>Subject:</label><input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} /></div>
      <textarea className="email-body" value={body} onChange={(e) => setBody(e.target.value)} />
      <div className="email-actions">
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}

export default App;
