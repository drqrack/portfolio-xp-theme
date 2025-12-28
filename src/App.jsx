import React from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';

function App() {
  // Track opened windows/icons that appear in the taskbar and on the desktop when opened
  const [openIcons, setOpenIcons] = React.useState([]);
  const zBase = React.useRef(1000);

  const getNextZ = () => ++zBase.current;

  const handleOpenIcon = (icon) => {
    // icon: { id, name, src }
    setOpenIcons((prev) => {
      const found = prev.find((p) => p.id === icon.id);
      if (found) {
        // bring to front and show
        return prev.map((p) => (p.id === icon.id ? { ...p, visible: true, z: getNextZ() } : p));
      }
      const newIcon = {
        ...icon,
        visible: true,
        z: getNextZ(),
        left: 120 + prev.length * 30,
        top: 120 + prev.length * 30,
      };
      return [...prev, newIcon];
    });
  };

  const handleCloseIcon = (id) => {
    // remove from taskbar (and also close window)
    setOpenIcons((prev) => prev.filter((p) => p.id !== id));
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
    setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, left, top } : p)));
  };

  const handleMaximizeWindow = (id) => {
    setMaximizedWindow(prev => prev === id ? null : id);
  };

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

  const handleActivateIcon = (id) => {
    setOpenIcons((prev) => prev.map((p) => (p.id === id ? { ...p, visible: true, z: getNextZ() } : p)));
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
            </div>
            <div className="resume-content">
              <h1>Christian Kofi Appiah</h1>
              <div>Software Engineer | Web Developer</div>

              <div className="contact-info">
                📧 christiankofiappiah.dev@gmail.com
                🔗 linkedin.com/in/christiankofiappiah
                📂 github.com/drqrack
                🌐 christiankofiappiah.dev
              </div>

              <h2>Professional Summary</h2>
              <div className="section">
                Passionate software engineer with expertise in web development and a strong foundation in modern JavaScript frameworks.
                Committed to creating efficient, scalable, and user-friendly applications.
              </div>

              <h2>Technical Skills</h2>
              <div className="section">
                <ul>
                  <li><strong>Languages:</strong> JavaScript, TypeScript, Python, Java</li>
                  <li><strong>Frontend:</strong> React, Next.js, Vue.js, HTML5, CSS3</li>
                  <li><strong>Backend:</strong> Node.js, Express, Django</li>
                  <li><strong>Database:</strong> MongoDB, PostgreSQL, MySQL</li>
                  <li><strong>Tools:</strong> Git, Docker, AWS, Vercel</li>
                  <li><strong>Testing:</strong> Jest, React Testing Library</li>
                </ul>
              </div>

              <h2>Professional Experience</h2>
              <div className="section">
                <div className="job-title">Software Engineer | ABC Technology</div>
                <div className="job-period">2023 - Present</div>
                <ul>
                  <li>Developed and maintained scalable web applications</li>
                  <li>Implemented responsive designs and modern UI components</li>
                  <li>Collaborated with cross-functional teams</li>
                  <li>Optimized application performance</li>
                </ul>

                <div className="job-title">Full Stack Developer | XYZ Solutions</div>
                <div className="job-period">2022 - 2023</div>
                <ul>
                  <li>Built RESTful APIs and microservices</li>
                  <li>Integrated third-party services and APIs</li>
                  <li>Implemented user authentication and authorization</li>
                  <li>Managed database design and optimization</li>
                </ul>
              </div>

              <h2>Education</h2>
              <div className="section">
                <div className="job-title">BSc in Computer Science</div>
                <div>University of Mines and Technology</div>
                <div className="job-period">2019 - 2023</div>
              </div>

              <h2>Certifications</h2>
              <div className="section">
                <ul>
                  <li>AWS Certified Developer - Associate</li>
                  <li>MongoDB Certified Developer</li>
                  <li>React Advanced Concepts</li>
                </ul>
              </div>
            </div>
          </>
        );

      case 'explorer':
        return (
          <div className="explorer-content">
            <div className="explorer-toolbar">
              <button>🔙 Back</button>
              <button>🔜 Forward</button>
              <button>🔄 Refresh</button>
              <button>🏠 Home</button>
            </div>
            <div className="explorer-address-bar">
              <span>Address:</span>
              <input type="text" value="https://christiankofiappiah.dev" readOnly />
              <button>Go</button>
            </div>
            <div className="explorer-body">
              <h2>🌐 My Portfolio Projects</h2>
              <div className="project-grid">
                <div className="project-card" onClick={() => window.open('https://github.com/drqrack', '_blank')}>
                  <img src="/xp-icons/folderopen.jpg" alt="Project" />
                  <div className="project-info">
                    <h3>GitHub Profile</h3>
                    <p>View all my open source projects and contributions</p>
                  </div>
                </div>
                <div className="project-card">
                  <img src="/xp-icons/explorer.png" alt="Project" />
                  <div className="project-info">
                    <h3>Portfolio Website</h3>
                    <p>This Windows XP themed portfolio you're viewing now!</p>
                  </div>
                </div>
                <div className="project-card">
                  <img src="/xp-icons/folderopen.jpg" alt="Project" />
                  <div className="project-info">
                    <h3>E-Commerce Platform</h3>
                    <p>Full-stack shopping platform with React & Node.js</p>
                  </div>
                </div>
                <div className="project-card">
                  <img src="/xp-icons/folderopen.jpg" alt="Project" />
                  <div className="project-info">
                    <h3>Task Management App</h3>
                    <p>Collaborative task manager with real-time updates</p>
                  </div>
                </div>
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
              <div className="folder-item">
                <img src="/xp-icons/folderopen.jpg" alt="Folder" />
                <span>Projects</span>
              </div>
              <div className="folder-item">
                <img src="/xp-icons/folderopen.jpg" alt="Folder" />
                <span>Certifications</span>
              </div>
              <div className="folder-item">
                <img src="/xp-icons/notepad.svg" alt="File" />
                <span>resume.pdf</span>
              </div>
              <div className="folder-item">
                <img src="/xp-icons/notepad.svg" alt="File" />
                <span>cover_letter.docx</span>
              </div>
              <div className="folder-item">
                <img src="/xp-icons/folderopen.jpg" alt="Folder" />
                <span>Screenshots</span>
              </div>
              <div className="folder-item">
                <img src="/xp-icons/notepad.svg" alt="File" />
                <span>notes.txt</span>
              </div>
            </div>
          </div>
        );

      case 'mycomputer':
        return (
          <div className="mycomputer-content">
            <div className="system-info-header">
              <h2>💻 System Information</h2>
            </div>
            <div className="drives-section">
              <h3>Hard Disk Drives</h3>
              <div className="drive-grid">
                <div className="drive-item">
                  <img src="/xp-icons/mycomputer.jpg" alt="Drive" />
                  <div className="drive-info">
                    <span className="drive-name">Local Disk (C:)</span>
                    <div className="drive-bar">
                      <div className="drive-used" style={{ width: '65%' }}></div>
                    </div>
                    <span className="drive-space">45 GB free of 128 GB</span>
                  </div>
                </div>
                <div className="drive-item">
                  <img src="/xp-icons/mycomputer.jpg" alt="Drive" />
                  <div className="drive-info">
                    <span className="drive-name">Data (D:)</span>
                    <div className="drive-bar">
                      <div className="drive-used" style={{ width: '30%' }}></div>
                    </div>
                    <span className="drive-space">350 GB free of 500 GB</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="links-section">
              <h3>🔗 Quick Links</h3>
              <div className="quick-links">
                <a href="https://github.com/drqrack" target="_blank" rel="noopener noreferrer" className="quick-link">
                  📂 GitHub
                </a>
                <a href="https://linkedin.com/in/christiankofiappiah" target="_blank" rel="noopener noreferrer" className="quick-link">
                  💼 LinkedIn
                </a>
                <a href="mailto:christiankofiappiah.dev@gmail.com" className="quick-link">
                  ✉️ Email Me
                </a>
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
                <h2>Christian Kofi Appiah</h2>
                <p className="profile-title">Software Engineer | Web Developer</p>
                <p className="profile-location">📍 Ghana</p>
              </div>
            </div>
            <div className="about-section">
              <h3>About Me</h3>
              <p>
                I'm a passionate software engineer with a love for building beautiful,
                functional web applications. I specialize in React, Node.js, and modern
                JavaScript frameworks. When I'm not coding, you can find me exploring
                new technologies or contributing to open source projects.
              </p>
            </div>
            <div className="interests-section">
              <h3>Interests</h3>
              <div className="interest-tags">
                <span className="tag">🖥️ Web Development</span>
                <span className="tag">⚛️ React</span>
                <span className="tag">🟢 Node.js</span>
                <span className="tag">☁️ Cloud Computing</span>
                <span className="tag">🎮 Gaming</span>
                <span className="tag">📚 Learning</span>
              </div>
            </div>
            <div className="social-section">
              <h3>Connect With Me</h3>
              <div className="social-links">
                <a href="https://github.com/drqrack" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://linkedin.com/in/christiankofiappiah" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div style={{ padding: '20px', color: '#000' }}>
            <h3>{w.name}</h3>
            <p>This window is under construction.</p>
            <p style={{ fontSize: 12, color: '#666' }}>Double-clicked from desktop.</p>
          </div>
        );
    }
  };

  return (
    <div>
      <Header openIcons={openIcons} onCloseIcon={handleCloseIcon} onActivateIcon={handleActivateIcon} />
      <MainContent onOpenIcon={handleOpenIcon} />

      {/* Render windows for opened icons */}
      {openIcons.map((w) => (
        <div
          key={w.id}
          className={`window draggable-window ${maximizedWindow === w.id ? 'maximized' : ''}`}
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
          >
            <span>{w.name}</span>
            <div className="window-controls">
              <button className="minimize" onClick={() => handleMinimizeWindow(w.id)}>_</button>
              <button className="maximize" onClick={() => handleMaximizeWindow(w.id)}>□</button>
              <button className="close" onClick={() => handleCloseIcon(w.id)}>×</button>
            </div>
          </div>
          <div className={`window-content ${w.id === 'resume' ? 'resume-window' : ''}`}>
            {renderWindowContent(w)}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;