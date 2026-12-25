import { useState, useEffect, useCallback } from 'react';
import {
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Typography,
  Box,
  Divider,
  Button,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import * as notificationService from '../../services/notificationService';
import { useAuth } from '../../contexts/AuthContext';

const GOLD = '#F0B429';
const NAVY = '#0A0F2C';

function NotificationMenu() {
  const { currentUser } = useAuth();
  const [anchor, setAnchor] = useState(null);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);

  const refresh = useCallback(async () => {
    if (!currentUser) return;
    try {
      const [list, count] = await Promise.all([
        notificationService.getNotifications(),
        notificationService.getUnreadCount(),
      ]);
      setItems(list.slice(0, 15));
      setUnread(count);
    } catch {
      setItems([]);
      setUnread(0);
    }
  }, [currentUser]);

  useEffect(() => {
    const initial = setTimeout(refresh, 0);
    const t = setInterval(refresh, 60000);
    return () => {
      clearTimeout(initial);
      clearInterval(t);
    };
  }, [refresh]);

  const open = Boolean(anchor);

  const handleMarkRead = async (id) => {
    await notificationService.markAsRead(id);
    refresh();
  };

  const handleMarkAll = async () => {
    await notificationService.markAllAsRead();
    refresh();
  };

  return (
    <>
      <IconButton onClick={(e) => setAnchor(e.currentTarget)} sx={{ color: '#8A94A6' }}>
        <Badge badgeContent={unread} color="warning" max={99}>
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        PaperProps={{ sx: { width: 320, maxHeight: 400, borderRadius: '12px' } }}
      >
        <Box sx={{ px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '0.95rem' }}>
            Notifications
          </Typography>
          {unread > 0 && (
            <Button size="small" onClick={handleMarkAll} sx={{ fontSize: '0.7rem', color: GOLD }}>
              Tout marquer lu
            </Button>
          )}
        </Box>
        <Divider />
        {items.length === 0 ? (
          <MenuItem disabled>
            <Typography sx={{ fontSize: '0.85rem', color: '#8A94A6' }}>Aucune notification</Typography>
          </MenuItem>
        ) : (
          items.map((n) => (
            <MenuItem
              key={n.id}
              onClick={() => handleMarkRead(n.id)}
              sx={{
                whiteSpace: 'normal',
                alignItems: 'flex-start',
                py: 1.5,
                backgroundColor: n.lu ? 'transparent' : 'rgba(240,180,41,0.08)',
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: n.lu ? 400 : 600 }}>
                  {n.message}
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', color: '#8A94A6', mt: 0.5 }}>
                  {n.type?.replace(/_/g, ' ')}
                </Typography>
              </Box>
            </MenuItem>
          ))
        )}
      </Menu>
    </>
  );
}

export default NotificationMenu;
