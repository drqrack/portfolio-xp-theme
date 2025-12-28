import React, { useState, useEffect, useRef } from 'react';
import '../styles/xp-theme.css';

const Header = ({ openIcons = [], onCloseIcon, onActivateIcon }) => {
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const startMenuRef = useRef(null);
  const startButtonRef = useRef(null);

  // Live clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Click outside to close Start Menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isStartMenuOpen &&
        startMenuRef.current &&
        !startMenuRef.current.contains(event.target) &&
        startButtonRef.current &&
        !startButtonRef.current.contains(event.target)
      ) {
        setIsStartMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isStartMenuOpen]);

  const toggleStartMenu = () => {
    setIsStartMenuOpen(!isStartMenuOpen);
  };

  const startMenuItems = [
    { id: 'internet', name: 'Internet Explorer', icon: '/xp-icons/explorer.png', highlight: true },
    { id: 'email', name: 'E-mail', icon: '/xp-icons/notepad.svg', highlight: true },
    { id: 'separator1', separator: true },
    { id: 'my-documents', name: 'My Documents', icon: '/xp-icons/folderopen.jpg' },
    { id: 'my-pictures', name: 'My Pictures', icon: '/xp-icons/folderopen.jpg' },
    { id: 'my-music', name: 'My Music', icon: '/xp-icons/folderopen.jpg' },
    { id: 'my-computer', name: 'My Computer', icon: '/xp-icons/mycomputer.jpg' },
    { id: 'separator2', separator: true },
    { id: 'control-panel', name: 'Control Panel', icon: '/xp-icons/mycomputer.jpg' },
    { id: 'help', name: 'Help and Support', icon: '/xp-icons/notepad.svg' },
  ];

  return (
    <>
      {/* Start Menu */}
      {isStartMenuOpen && (
        <div className="start-menu" ref={startMenuRef}>
          <div className="start-menu-header">
            <img src="/xp-icons/users.png" alt="User" className="user-avatar" />
            <span className="user-name">Christian</span>
          </div>
          <div className="start-menu-content">
            <div className="start-menu-left">
              {startMenuItems.map((item) =>
                item.separator ? (
                  <div key={item.id} className="start-menu-separator" />
                ) : (
                  <div
                    key={item.id}
                    className={`start-menu-item ${item.highlight ? 'highlight' : ''}`}
                    onClick={() => setIsStartMenuOpen(false)}
                  >
                    <img src={item.icon} alt={item.name} />
                    <span>{item.name}</span>
                  </div>
                )
              )}
            </div>
            <div className="start-menu-right">
              <div className="start-menu-item" onClick={() => setIsStartMenuOpen(false)}>
                <img src="/xp-icons/folderopen.jpg" alt="My Documents" />
                <span>My Documents</span>
              </div>
              <div className="start-menu-item" onClick={() => setIsStartMenuOpen(false)}>
                <img src="/xp-icons/mycomputer.jpg" alt="My Computer" />
                <span>My Computer</span>
              </div>
              <div className="start-menu-item" onClick={() => setIsStartMenuOpen(false)}>
                <img src="/xp-icons/network.svg" alt="Network" />
                <span>My Network Places</span>
              </div>
              <div className="start-menu-separator" />
              <div className="start-menu-item" onClick={() => setIsStartMenuOpen(false)}>
                <img src="/xp-icons/notepad.svg" alt="Run" />
                <span>Run...</span>
              </div>
            </div>
          </div>
          <div className="start-menu-footer">
            <div className="start-menu-footer-item">
              <span>🔒 Log Off</span>
            </div>
            <div className="start-menu-footer-item shutdown">
              <span>⏻ Turn Off Computer</span>
            </div>
          </div>
        </div>
      )}

      <div id="taskbar">
        <div className="taskbar-left">
          <div
            id="start-button"
            ref={startButtonRef}
            onClick={toggleStartMenu}
            className={isStartMenuOpen ? 'active' : ''}
          >
            <img src="/xp-icons/startbutton.jpg" alt="Start" width="20" height="20" />
            Start
          </div>

          {/* Opened icons will appear to the right of the start button */}
          <div className="taskbar-opened">
            {openIcons.map((icon) => (
              <div key={icon.id} className="taskbar-icon" onClick={() => onActivateIcon && onActivateIcon(icon.id)}>
                <img src={icon.src} alt={icon.name} />
                <span>{icon.name}</span>
                <button
                  type="button"
                  className="icon-close"
                  aria-label={`Close ${icon.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseIcon && onCloseIcon(icon.id);
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="taskbar-middle">
          {/* This is where running applications would appear (kept for layout) */}
        </div>

        <div className="system-tray">
          <img src="/xp-icons/volume.svg" alt="Volume" />
          <img src="/xp-icons/network.svg" alt="Network" />
          <div className="clock">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
