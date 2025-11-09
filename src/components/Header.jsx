import React from 'react';
import '../styles/xp-theme.css';

const Header = () => {
  return (
    <div id="taskbar">
      <div className="taskbar-left">
        <div id="start-button">
          <img src="/xp-icons/start.svg" alt="" />
          Start
        </div>
        <div className="quick-launch">
          <div className="taskbar-icon">
            <img src="/xp-icons/mycomputer.svg" alt="" />
            <span>My Computer</span>
          </div>
          <div className="taskbar-icon">
            <img src="/xp-icons/ie.svg" alt="" />
            <span>Internet Explorer</span>
          </div>
        </div>
      </div>
      <div className="taskbar-middle">
        {/* This is where running applications would appear */}
      </div>
      <div className="system-tray">
        <img src="/xp-icons/volume.svg" alt="Volume" />
        <img src="/xp-icons/network.svg" alt="Network" />
        <div className="clock">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default Header;
