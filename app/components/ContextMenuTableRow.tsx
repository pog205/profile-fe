import React, { useState, useRef } from 'react';
import { TableRow, Paper, MenuList, MenuItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import {
  Visibility as ViewIcon,
  Delete as DeleteIcon,
  ContentCopy as CopyIcon,
  GetApp as ExportIcon
} from '@mui/icons-material';

interface ContextMenuTableRowProps {
  children: React.ReactNode;
  onViewDetails: () => void;
  onDelete: () => void;
  onCopyId: () => void;
  onCopyEmail: () => void;
  onExport: () => void;
  className?: string;
}

export default function ContextMenuTableRow({
  children,
  onViewDetails,
  onDelete,
  onCopyId,
  onCopyEmail,
  onExport,
  className
}: ContextMenuTableRowProps) {
  const [contextMenu, setContextMenu] = useState<{
    mouseX: number;
    mouseY: number;
  } | null>(null);

  const tableRowRef = React.useRef<HTMLTableRowElement>(null);
const handleContextMenu = (event: React.MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();

  // Debug: Log để xem tọa độ
  console.log('Mouse position:', { 
    clientX: event.clientX, 
    clientY: event.clientY,
    pageX: event.pageX,
    pageY: event.pageY,
    scrollX: window.scrollX,
    scrollY: window.scrollY
  });

  // Sử dụng clientX/Y với fixed positioning
  const mouseX = event.clientX;
  const mouseY = event.clientY;

  setContextMenu({
    mouseX,
    mouseY,
  });
};
  const handleClose = () => {
    setContextMenu(null);
  };

  const handleAction = (action: () => void) => {
    action();
    handleClose();
  };

  return (
    <>
      <TableRow
        ref={tableRowRef}
        className={className}
        onContextMenu={handleContextMenu}
        sx={{
          cursor: 'context-menu',
          '&:hover': {
            backgroundColor: '#f5f5f5',
            '& .table-cell': {
              backgroundColor: 'inherit'
            }
          },
          transition: 'background-color 0.15s ease'
        }}
      >
        {children}
      </TableRow>
      
      {contextMenu !== null && (
        <>
          {/* Backdrop */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 9998,
            }}
            onClick={handleClose}
          />
          
          {/* Context Menu */}
          <Paper
            elevation={8}
            sx={{
              position: 'fixed',
              zIndex: 9999,
              left: contextMenu.mouseX,
              top: contextMenu.mouseY,
              width: 200,
              pointerEvents: 'auto',
              transform: 'none',
            }}
          >
            <MenuList
              autoFocusItem
              onKeyDown={(event) => {
                if (event.key === 'Tab' || event.key === 'Escape') {
                  event.preventDefault();
                  handleClose();
                }
              }}
            >
              <MenuItem onClick={() => handleAction(onViewDetails)}>
                <ListItemIcon>
                  <ViewIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>View Details</ListItemText>
              </MenuItem>
              
              <MenuItem onClick={() => handleAction(onDelete)}>
                <ListItemIcon>
                  <DeleteIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Delete User</ListItemText>
              </MenuItem>
              
              <Divider />
              
              <MenuItem onClick={() => handleAction(onCopyId)}>
                <ListItemIcon>
                  <CopyIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Copy User ID</ListItemText>
              </MenuItem>
              
              <MenuItem onClick={() => handleAction(onCopyEmail)}>
                <ListItemIcon>
                  <CopyIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Copy Email</ListItemText>
              </MenuItem>
              
              <Divider />
              
              <MenuItem onClick={() => handleAction(onExport)}>
                <ListItemIcon>
                  <ExportIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Export to JSON</ListItemText>
              </MenuItem>
            </MenuList>
          </Paper>
        </>
      )}
    </>
  );
}