import React from 'react';
import '../styles/xp-theme.css';

const MainContent = ({
  icons,
  clipboard,
  pendingRenameId,
  onOpenIcon,
  onReorderIcons,
  onDeleteIcon,
  onCopyIcon,
  onCutIcon,
  onPasteIcon,
  onRenameIcon,
  onCreateFolder,
  onCreateFile,
  onSortIcons,
  onShowProperties,
  onOpenDisplayProperties,
  onConsumePendingRename,
}) => {
  // Drag state for visual feedback
  const [draggedId, setDraggedId] = React.useState(null);
  const [selectedId, setSelectedId] = React.useState(null);
  const [contextMenu, setContextMenu] = React.useState(null); // { x, y, targetId } | null
  const [submenu, setSubmenu] = React.useState(null); // 'new' | 'arrange' | null
  const [renamingId, setRenamingId] = React.useState(null);
  const [renameValue, setRenameValue] = React.useState('');
  const contextMenuRef = React.useRef(null);
  const renameInputRef = React.useRef(null);

  const closeContextMenu = () => {
    setContextMenu(null);
    setSubmenu(null);
  };

  // Close the context menu on any click outside it (including clicks on windows,
  // the taskbar, or the start menu), not just clicks on the desktop background.
  React.useEffect(() => {
    if (!contextMenu) return undefined;
    const handleOutsideClick = (event) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(event.target)) {
        closeContextMenu();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [contextMenu]);

  const startRename = (icon) => {
    setSelectedId(icon.id);
    setRenamingId(icon.id);
    setRenameValue(icon.name);
    closeContextMenu();
  };

  const commitRename = () => {
    if (renamingId) {
      const trimmed = renameValue.trim();
      if (trimmed) onRenameIcon && onRenameIcon(renamingId, trimmed);
      onConsumePendingRename && onConsumePendingRename();
    }
    setRenamingId(null);
  };

  const cancelRename = () => {
    setRenamingId(null);
    onConsumePendingRename && onConsumePendingRename();
  };

  // Newly-created folders/files start in rename mode immediately, like real XP.
  React.useEffect(() => {
    if (pendingRenameId && icons.find((i) => i.id === pendingRenameId)) {
      const icon = icons.find((i) => i.id === pendingRenameId);
      setSelectedId(icon.id);
      setRenamingId(icon.id);
      setRenameValue(icon.name);
    }
  }, [pendingRenameId, icons]);

  React.useEffect(() => {
    if (renamingId && renameInputRef.current) {
      renameInputRef.current.focus();
      renameInputRef.current.select();
    }
  }, [renamingId]);

  // Keyboard shortcuts: Delete, Ctrl+C / Ctrl+X / Ctrl+V — only when not typing
  // into a text field elsewhere on the page.
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (!selectedId) return;
      if (e.key === 'Delete') {
        const icon = icons.find((i) => i.id === selectedId);
        if (icon && icon.id !== 'recyclebin') {
          onDeleteIcon && onDeleteIcon(selectedId);
          setSelectedId(null);
        }
      } else if (e.ctrlKey && e.key.toLowerCase() === 'c') {
        onCopyIcon && onCopyIcon(selectedId);
      } else if (e.ctrlKey && e.key.toLowerCase() === 'x') {
        const icon = icons.find((i) => i.id === selectedId);
        if (icon && icon.id !== 'recyclebin') onCutIcon && onCutIcon(selectedId);
      } else if (e.ctrlKey && e.key.toLowerCase() === 'v') {
        onPasteIcon && onPasteIcon();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, icons, onDeleteIcon, onCopyIcon, onCutIcon, onPasteIcon]);

  const openProperties = (icon) => {
    onShowProperties && onShowProperties(icon);
    closeContextMenu();
  };

  const openDisplayProperties = () => {
    onOpenDisplayProperties && onOpenDisplayProperties();
    closeContextMenu();
  };

  return (
    <main
      className="main-area"
      onClick={() => {
        setSelectedId(null);
        closeContextMenu();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        setSelectedId(null);
        setContextMenu({ x: e.clientX, y: e.clientY, targetId: null });
      }}
    >
      <div className="desktop-icons" onDragOver={(e) => e.preventDefault()}>
        {icons.map((icon) => {
          const isCut = clipboard && clipboard.mode === 'cut' && clipboard.id === icon.id;
          return (
            <div
              key={icon.id}
              className={`desktop-icon ${draggedId === icon.id ? 'dragging' : ''} ${selectedId === icon.id ? 'selected' : ''} ${isCut ? 'cut-pending' : ''}`}
              draggable={renamingId !== icon.id}
              onClick={(e) => {
                e.stopPropagation();
                if (renamingId && renamingId !== icon.id) commitRename();
                setSelectedId(icon.id);
                closeContextMenu();
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (renamingId && renamingId !== icon.id) commitRename();
                setSelectedId(icon.id);
                setContextMenu({ x: e.clientX, y: e.clientY, targetId: icon.id });
              }}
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
                const fromIndex = icons.findIndex((p) => p.id === draggedIconId);
                const toIndex = icons.findIndex((p) => p.id === icon.id);
                if (fromIndex === -1 || toIndex === -1) return;
                const copy = icons.slice();
                const [moved] = copy.splice(fromIndex, 1);
                copy.splice(toIndex, 0, moved);
                onReorderIcons && onReorderIcons(copy);
                setDraggedId(null);
              }}
              onDoubleClick={() => renamingId !== icon.id && onOpenIcon && onOpenIcon(icon)}
            >
              <img src={icon.src} alt={icon.name} />
              {renamingId === icon.id ? (
                <input
                  ref={renameInputRef}
                  className="desktop-icon-rename-input"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitRename();
                    if (e.key === 'Escape') cancelRename();
                  }}
                  onBlur={commitRename}
                />
              ) : (
                <span>{icon.kind === 'app' && (icon.id === 'resume' || icon.id === 'testimonials') ? <span className="font-bold">{icon.name}</span> : icon.name}</span>
              )}
            </div>
          );
        })}
      </div>

      {contextMenu && (
        <div
          ref={contextMenuRef}
          className="context-menu"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          {contextMenu.targetId ? (
            (() => {
              const icon = icons.find((i) => i.id === contextMenu.targetId);
              if (!icon) return null;
              const canDelete = icon.id !== 'recyclebin';
              const canCut = icon.id !== 'recyclebin';
              return (
                <>
                  <div
                    className="context-menu-item"
                    onClick={() => { onOpenIcon && onOpenIcon(icon); closeContextMenu(); }}
                  >
                    Open
                  </div>
                  <div className="context-menu-item" onClick={() => startRename(icon)}>Rename</div>
                  <div className="context-menu-separator" />
                  <div
                    className={`context-menu-item ${!canCut ? 'disabled' : ''}`}
                    onClick={() => { if (canCut) { onCutIcon && onCutIcon(icon.id); closeContextMenu(); } }}
                  >
                    Cut
                  </div>
                  <div className="context-menu-item" onClick={() => { onCopyIcon && onCopyIcon(icon.id); closeContextMenu(); }}>Copy</div>
                  <div className="context-menu-separator" />
                  <div
                    className={`context-menu-item ${!canDelete ? 'disabled' : ''}`}
                    onClick={() => { if (canDelete) { onDeleteIcon && onDeleteIcon(icon.id); closeContextMenu(); } }}
                  >
                    Delete
                  </div>
                  <div className="context-menu-separator" />
                  <div className="context-menu-item" onClick={() => openProperties(icon)}>Properties</div>
                </>
              );
            })()
          ) : (
            <>
              <div
                className="context-menu-item has-submenu"
                onMouseEnter={() => setSubmenu('new')}
              >
                New
                {submenu === 'new' && (
                  <div className="context-submenu">
                    <div
                      className="context-menu-item"
                      onClick={() => { onCreateFolder && onCreateFolder(); closeContextMenu(); }}
                    >
                      📁 Folder
                    </div>
                    <div
                      className="context-menu-item"
                      onClick={() => { onCreateFile && onCreateFile(); closeContextMenu(); }}
                    >
                      📄 Text Document
                    </div>
                  </div>
                )}
              </div>
              <div className="context-menu-separator" />
              <div
                className={`context-menu-item ${!clipboard ? 'disabled' : ''}`}
                onClick={() => { if (clipboard) { onPasteIcon && onPasteIcon(); closeContextMenu(); } }}
              >
                Paste
              </div>
              <div className="context-menu-separator" />
              <div
                className="context-menu-item has-submenu"
                onMouseEnter={() => setSubmenu('arrange')}
              >
                Arrange Icons By
                {submenu === 'arrange' && (
                  <div className="context-submenu">
                    <div className="context-menu-item" onClick={() => { onSortIcons && onSortIcons('name'); closeContextMenu(); }}>Name</div>
                    <div className="context-menu-item" onClick={() => { onSortIcons && onSortIcons('date'); closeContextMenu(); }}>Date Modified</div>
                  </div>
                )}
              </div>
              <div className="context-menu-item" onClick={closeContextMenu}>Refresh</div>
              <div className="context-menu-separator" />
              <div className="context-menu-item" onClick={openDisplayProperties}>Properties</div>
            </>
          )}
        </div>
      )}
    </main>
  );
};

export default MainContent;
