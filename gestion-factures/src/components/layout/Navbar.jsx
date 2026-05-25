import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box, Avatar, Chip, IconButton, Tooltip, Select, MenuItem, FormControl } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import BusinessIcon from '@mui/icons-material/Business';
import { useAuth } from '../../contexts/AuthContext';
import { useCompany } from '../../contexts/CompanyContext';
import NotificationMenu from './NotificationMenu';
import { DRAWER_WIDTH } from './Sidebar';

const NAVY = '#0A0F2C';
const GOLD = '#F0B429';

function getInitials(nom, email) {
  if (nom?.trim()) {
    const parts = nom.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return nom.slice(0, 2).toUpperCase();
  }
  if (email) return email.slice(0, 2).toUpperCase();
  return '??';
}

function Navbar() {
  const { currentUser, userProfile, userRole, logout } = useAuth();
  const { companies, activeCompanyId, switchCompany } = useCompany();
  const navigate = useNavigate();

  const email = userProfile?.email || currentUser?.email || '';
  const displayName = userProfile?.nom || email.split('@')[0] || 'Utilisateur';
  const initials = getInitials(userProfile?.nom, email);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: `calc(100% - ${DRAWER_WIDTH}px)`,
        ml: `${DRAWER_WIDTH}px`,
        background: 'rgba(255,255,255,0.72)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(240,180,41,0.15)',
        boxShadow: '0 2px 16px rgba(10,15,44,0.07)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'flex-end', gap: 1.5, minHeight: '64px !important' }}>
        {companies.length > 0 && (
          <FormControl size="small" sx={{ minWidth: 180, display: { xs: 'none', md: 'block' } }}>
            <Select
              value={activeCompanyId || ''}
              onChange={(e) => switchCompany(e.target.value)}
              displayEmpty
              startAdornment={<BusinessIcon sx={{ fontSize: 16, color: GOLD, mr: 0.5 }} />}
              sx={{
                borderRadius: '10px',
                fontSize: '0.82rem',
                backgroundColor: 'rgba(240,180,41,0.06)',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(240,180,41,0.25)' },
              }}
            >
              {companies.map((c) => (
                <MenuItem key={c.id} value={c.id}>{c.raison_sociale}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        <NotificationMenu />

        {userRole === 'admin' && (
          <Chip
            label="Admin"
            size="small"
            sx={{
              backgroundColor: 'rgba(240,180,41,0.15)',
              color: GOLD,
              fontWeight: 700,
              fontSize: '0.7rem',
              letterSpacing: 0.8,
              border: '1px solid rgba(240,180,41,0.3)',
              height: 22,
            }}
          />
        )}

        <Box
          onClick={() => navigate('/profile')}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.2,
            cursor: 'pointer',
            px: 1.2,
            py: 0.6,
            borderRadius: '10px',
            border: '1px solid rgba(10,15,44,0.08)',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: 'rgba(240,180,41,0.08)',
              borderColor: 'rgba(240,180,41,0.35)',
            },
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              background: `linear-gradient(135deg, ${NAVY} 0%, #1a2750 100%)`,
              fontSize: '0.72rem',
              fontWeight: 700,
              border: `2px solid ${GOLD}`,
              color: GOLD,
            }}
          >
            {initials}
          </Avatar>
          <Box sx={{ display: { xs: 'none', sm: 'block' }, minWidth: 0 }}>
            <Typography
              sx={{
                color: NAVY,
                fontSize: '0.85rem',
                fontWeight: 600,
                lineHeight: 1.2,
                maxWidth: 160,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {displayName}
            </Typography>
            <Typography
              sx={{
                color: '#8A94A6',
                fontSize: '0.72rem',
                maxWidth: 160,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {email}
            </Typography>
          </Box>
        </Box>

        <Tooltip title="Déconnexion">
          <IconButton
            onClick={handleLogout}
            sx={{
              border: '1px solid rgba(10,15,44,0.12)',
              borderRadius: '8px',
              color: '#8A94A6',
              '&:hover': {
                backgroundColor: 'rgba(240,180,41,0.1)',
                borderColor: 'rgba(240,180,41,0.4)',
                color: GOLD,
              },
            }}
          >
            <LogoutIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
