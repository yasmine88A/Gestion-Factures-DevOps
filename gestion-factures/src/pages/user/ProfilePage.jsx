import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Chip,
  TextField,
  Button,
  Alert,
  Divider,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import FingerprintOutlinedIcon from '@mui/icons-material/FingerprintOutlined';
import SaveIcon from '@mui/icons-material/Save';
import { useAuth } from '../../contexts/AuthContext';
import { syncUserProfile } from '../../services/userService';
import { useUI } from '../../contexts/UIContext';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const NAVY = '#0A0F2C';
const GOLD = '#F0B429';

function getInitials(nom, email) {
  if (nom?.trim()) {
    const parts = nom.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return nom.slice(0, 2).toUpperCase();
  }
  if (email) return email.slice(0, 2).toUpperCase();
  return '?';
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, py: 1.5 }}>
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '10px',
          backgroundColor: 'rgba(240,180,41,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon sx={{ fontSize: 18, color: GOLD }} />
      </Box>
      <Box>
        <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase', color: '#8A94A6' }}>
          {label}
        </Typography>
        <Typography sx={{ fontSize: '0.95rem', fontWeight: 500, color: NAVY, wordBreak: 'break-word' }}>
          {value || '—'}
        </Typography>
      </Box>
    </Box>
  );
}

function ProfilePage() {
  const { currentUser, userProfile, userRole, refreshProfile } = useAuth();
  const { notify } = useUI();
  const [nom, setNom] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNom(userProfile?.nom || '');
  }, [userProfile?.nom]);

  const handleSave = async () => {
    const trimmed = nom.trim();
    if (trimmed.length < 2) {
      notify({ message: 'Le nom doit contenir au moins 2 caractères', severity: 'warning' });
      return;
    }
    setSaving(true);
    try {
      await syncUserProfile({ nom: trimmed });
      await refreshProfile?.();
      notify({ message: 'Profil mis à jour', severity: 'success' });
    } catch (err) {
      notify({ message: err?.message || 'Erreur lors de la mise à jour', severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (value) => {
    if (!value) return '—';
    try {
      const d = typeof value === 'string' ? new Date(value) : value;
      return format(d, 'dd MMMM yyyy', { locale: fr });
    } catch {
      return '—';
    }
  };

  const roleLabel = userRole === 'admin' ? 'Administrateur' : 'Agent';
  const email = userProfile?.email || currentUser?.email || '—';
  const displayName = userProfile?.nom || email.split('@')[0];

  return (
    <Box>
      <Box
        sx={{
          background: `linear-gradient(135deg, ${NAVY} 0%, #141c3f 100%)`,
          borderRadius: '16px',
          px: 4,
          py: 3,
          mb: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          boxShadow: '0 8px 32px rgba(10,15,44,0.18)',
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '12px',
            background: `linear-gradient(135deg, ${GOLD} 0%, #FFD95A 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <PersonIcon sx={{ color: NAVY, fontSize: 24 }} />
        </Box>
        <Box>
          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.4rem' }}>
            Mon profil
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem' }}>
            Informations de votre compte
          </Typography>
        </Box>
      </Box>

      {!userProfile && (
        <Alert severity="warning" sx={{ mb: 2, borderRadius: '12px' }}>
          Profil API non chargé. Vérifiez que l&apos;API Spring Boot est démarrée.
        </Alert>
      )}

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.08)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'center', sm: 'flex-start' }, gap: 3, mb: 3 }}>
          <Avatar
            sx={{
              width: 88,
              height: 88,
              background: `linear-gradient(135deg, ${NAVY} 0%, #1a2750 100%)`,
              fontSize: '1.6rem',
              fontWeight: 700,
              border: `3px solid rgba(240,180,41,0.35)`,
              color: GOLD,
            }}
          >
            {getInitials(userProfile?.nom, email)}
          </Avatar>
          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography sx={{ fontWeight: 700, fontSize: '1.35rem', color: NAVY }}>
              {displayName}
            </Typography>
            <Typography sx={{ color: '#6B7280', fontSize: '0.9rem', mt: 0.5 }}>
              {email}
            </Typography>
            <Chip
              label={roleLabel}
              size="small"
              sx={{
                mt: 1.5,
                fontWeight: 600,
                backgroundColor: userRole === 'admin' ? 'rgba(240,180,41,0.15)' : 'rgba(10,15,44,0.06)',
                color: userRole === 'admin' ? '#92680A' : NAVY,
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ mb: 2, borderColor: 'rgba(10,15,44,0.08)' }} />

        <Typography sx={{ fontWeight: 700, color: NAVY, mb: 2 }}>
          Informations du compte
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1, mb: 3 }}>
          <InfoRow icon={EmailOutlinedIcon} label="Email" value={email} />
          <InfoRow icon={BadgeOutlinedIcon} label="Rôle" value={roleLabel} />
          <InfoRow icon={CalendarTodayOutlinedIcon} label="Membre depuis" value={formatDate(userProfile?.createdAt)} />
          <InfoRow icon={FingerprintOutlinedIcon} label="Identifiant" value={userProfile?.id || currentUser?.uid} />
        </Box>

        <Divider sx={{ mb: 3, borderColor: 'rgba(10,15,44,0.08)' }} />

        <Typography sx={{ fontWeight: 700, color: NAVY, mb: 2 }}>
          Modifier le nom affiché
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: { sm: 'flex-start' }, maxWidth: 520 }}>
          <TextField
            label="Nom complet"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            fullWidth
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
                '&.Mui-focused fieldset': { borderColor: GOLD },
              },
              '& .MuiInputLabel-root.Mui-focused': { color: GOLD },
            }}
          />
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            disabled={saving || nom.trim() === (userProfile?.nom || '')}
            sx={{
              backgroundColor: NAVY,
              color: GOLD,
              fontWeight: 700,
              borderRadius: '10px',
              px: 3,
              whiteSpace: 'nowrap',
              '&:hover': { backgroundColor: '#141c3f' },
            }}
          >
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default ProfilePage;
