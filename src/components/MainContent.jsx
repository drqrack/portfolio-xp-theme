import React from 'react';
import '../styles/xp-theme.css';

const MainContent = ({ onOpenIcon }) => {

  // desktop icons order and drag/reorder state
  const defaultIcons = [
    { id: 'explorer', name: 'Internet Explorer', src: '/xp-icons/explorer.png' },
    { id: 'documents', name: 'Documents', src: '/xp-icons/folderopen.jpg' },
    { id: 'mycomputer', name: 'My Computer', src: '/xp-icons/mycomputer.jpg' },
    { id: 'users', name: 'Users', src: '/xp-icons/users.png' },
    { id: 'resume', name: 'resume.txt', src: '/xp-icons/notepad.svg' },
  ];

  // Load saved icon order from localStorage or use defaults
  const [icons, setIcons] = React.useState(() => {
    try {
      const savedOrder = localStorage.getItem('desktopIconsOrder');
      if (savedOrder) {
        const orderIds = JSON.parse(savedOrder);
        // Reconstruct icons array based on saved order
        const orderedIcons = [];
        orderIds.forEach(id => {
          const icon = defaultIcons.find(i => i.id === id);
          if (icon) orderedIcons.push(icon);
        });
        // Add any new icons that weren't in saved order
        defaultIcons.forEach(icon => {
          if (!orderedIcons.find(i => i.id === icon.id)) {
            orderedIcons.push(icon);
          }
        });
        return orderedIcons;
      }
    } catch {
      // ignore localStorage errors
    }
    return defaultIcons;
  });

  // Persist icon order to localStorage when it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('desktopIconsOrder', JSON.stringify(icons.map((i) => i.id)));
    } catch {
      // ignore
    }
  }, [icons]);

  // Drag state for visual feedback
  const [draggedId, setDraggedId] = React.useState(null);

  return (
    <main className="main-area">
      <div className="desktop-icons" onDragOver={(e) => e.preventDefault()}>
        {icons.map((icon) => (
          <div
            key={icon.id}
            className={`desktop-icon ${draggedId === icon.id ? 'dragging' : ''}`}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', icon.id);
              e.dataTransfer.effectAllowed = 'move';
              setDraggedId(icon.id);
            }}
            onDragEnd={() => {
              setDraggedId(null);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
            }}
            onDrop={(e) => {
              e.preventDefault();
              const draggedIconId = e.dataTransfer.getData('text/plain');
              if (!draggedIconId || draggedIconId === icon.id) return;
              setIcons((prev) => {
                const fromIndex = prev.findIndex((p) => p.id === draggedIconId);
                const toIndex = prev.findIndex((p) => p.id === icon.id);
                if (fromIndex === -1 || toIndex === -1) return prev;
                const copy = prev.slice();
                const [moved] = copy.splice(fromIndex, 1);
                copy.splice(toIndex, 0, moved);
                return copy;
              });
              setDraggedId(null);
            }}
            onDoubleClick={() => onOpenIcon && onOpenIcon({ id: icon.id, name: icon.name, src: icon.src })}
          >
            <img src={icon.src} alt={icon.name} />
            <span>{icon.id === 'resume' ? <span className='font-bold'>{icon.name}</span> : icon.name}</span>
          </div>
        ))}
      </div>
    </main>
  );
};

export default MainContent;
