import React from 'react';
import '../styles/xp-theme.css';

const MainContent = () => {
  const [isWindowOpen, setIsWindowOpen] = React.useState(false);

  const handleDoubleClick = () => {
    setIsWindowOpen(true);
  };

  const handleClose = () => {
    setIsWindowOpen(false);
  };

  return (
    <main className="main-area">
      {!isWindowOpen && (
        <div className="desktop-icon items-center justify-center" onDoubleClick={handleDoubleClick}>
          <img src="/xp-icons/notepad.svg" alt="Portfolio File" />
          <span className='font-bold'>portfolio.txt</span>
        </div>
      )}

      {isWindowOpen && (
        <div className="window">
          <div className="window-header">
            <span>portfolio.txt - Notepad</span>
            <div className="window-controls">
              <button className="minimize">_</button>
              <button className="maximize">□</button>
              <button className="close" onClick={handleClose}>×</button>
            </div>
          </div>
          <div className="window-content notepad-content">
            <pre>
              Chris's Portfolio
              ================
              Software Engineer | Web Developer

              Skills
              ------
              * React
              * JavaScript
              * Node.js
              * Responsive Design
              * Portfolio Design

              Education
              ---------
              University of Mines and Technology — BSc in Computer Science

              Experience
              ---------
              * Software Engineer — ABC Tech Co.
              * Freelance Developer — 2023–Present
            </pre>
          </div>
        </div>
      )}
    </main>
  );
};

export default MainContent;
