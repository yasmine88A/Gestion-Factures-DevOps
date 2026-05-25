import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Skeleton,
  LinearProgress,
  Avatar,
  Stack,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BusinessIcon from '@mui/icons-material/Business';
import WavingHandIcon from '@mui/icons-material/WavingHand';
import InsightsIcon from '@mui/icons-material/Insights';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useAuth } from '../../contexts/AuthContext';
import { useClients } from '../../hooks/useClients';
import { useCompany } from '../../contexts/CompanyContext';
import { getUserDashboardStats } from '../../services/dashboardService';
import { formatCurrency, hasMixedCurrencies } from '../../utils/calculations';
import KPICard from '../../components/dashboard/KPICard';

const NAVY = '#0A0F2C';
const NAVY_DARK = '#141c3f';
const GOLD = '#F0B429';
const GOLD_LIGHT = '#FFD95A';

const STATUT_CONFIG = {
  EN_ATTENTE: { label: 'En attente', color: '#D97706', bg: 'rgba(217,119,6,0.12)', dot: '#D97706' },
  PAYEE: { label: 'Payée', color: '#059669', bg: 'rgba(5,150,105,0.12)', dot: '#059669' },
  REJETEE: { label: 'Rejetée', color: '#dc2626', bg: 'rgba(220,38,38,0.12)', dot: '#dc2626' },
};

const EMPTY_STATS = {
  total_factures: 0,
  factures_en_attente: 0,
  factures_payees: 0,
  total_emis: 0,
  recent_factures: [],
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 6) return 'Bonne nuit';
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

function formatToday() {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

function getInitials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function clientColor(name = '') {
  const palette = ['#0A0F2C', '#F0B429', '#059669', '#D97706', '#6366f1', '#dc2626', '#0891b2'];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % palette.length;
  return palette[h];
}

function UserDashboard() {
  const navigate = useNavigate();
  const { currentUser, userRole } = useAuth();
  const { activeCompany } = useCompany();
  const isAdmin = userRole === 'admin';
  const [stats, setStats] = useState(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const { clients, loading: clientsLoading } = useClients();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const data = await getUserDashboardStats();
        if (!cancelled) setStats(data);
      } catch {
        if (!cancelled) setStats(EMPTY_STATS);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [currentUser?.uid]);

  const pageLoading = loading || clientsLoading;
  const clientMap = useMemo(
    () => Object.fromEntries((clients || []).map((c) => [c.id, c])),
    [clients]
  );
  const getClientName = (clientId) => clientMap[clientId]?.nom ?? '—';
  const mixedCurrencies = hasMixedCurrencies(stats.recent_factures);
  const devise = activeCompany?.devise_defaut || 'MAD';

  const paymentRate = stats.total_factures > 0
    ? Math.round((stats.factures_payees / stats.total_factures) * 100)
    : 0;
  const pendingRate = stats.total_factures > 0
    ? Math.round((stats.factures_en_attente / stats.total_factures) * 100)
    : 0;

  const displayName = currentUser?.displayName
    || currentUser?.email?.split('@')[0]
    || 'Utilisateur';
  const greeting = getGreeting();
  const today = formatToday();

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* HERO */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_DARK} 60%, #1a2350 100%)`,
          borderRadius: '20px',
          px: { xs: 3, md: 5 },
          py: { xs: 3, md: 4 },
          mb: 3,
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 12px 40px rgba(10,15,44,0.25)',
        }}
      >
        {/* Decorative gold orbs */}
        <Box sx={{
          position: 'absolute', top: -80, right: -80,
          width: 280, height: 280, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(240,180,41,0.22) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />
        <Box sx={{
          position: 'absolute', bottom: -60, left: '40%',
          width: 200, height: 200, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        <Box sx={{
          position: 'relative', zIndex: 1,
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center',
          gap: 3,
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, minWidth: 0 }}>
            <Avatar sx={{
              width: 64, height: 64,
              background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
              color: NAVY,
              fontWeight: 800,
              fontSize: '1.3rem',
              border: '3px solid rgba(255,255,255,0.15)',
              boxShadow: '0 8px 20px rgba(240,180,41,0.35)',
            }}>
              {getInitials(displayName)}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                <WavingHandIcon sx={{ color: GOLD, fontSize: 20 }} />
                <Typography sx={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  letterSpacing: 0.4,
                }}>
                  {greeting},
                </Typography>
              </Stack>
              <Typography sx={{
                fontWeight: 800,
                fontSize: { xs: '1.4rem', md: '1.85rem' },
                lineHeight: 1.15,
                textTransform: 'capitalize',
                background: `linear-gradient(90deg, #fff 0%, ${GOLD_LIGHT} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                {displayName}
              </Typography>
              <Typography sx={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.8rem',
                mt: 0.5,
                textTransform: 'capitalize',
              }}>
                {today}
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1.5 }}>
            {activeCompany && (
              <Tooltip title="Société active">
                <Chip
                  icon={<BusinessIcon sx={{ color: `${GOLD} !important`, fontSize: 16 }} />}
                  label={`${activeCompany.raison_sociale} · ${devise}`}
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    height: 36,
                    px: 0.5,
                    '& .MuiChip-icon': { ml: 1 },
                  }}
                />
              </Tooltip>
            )}
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/factures/nouvelle')}
              sx={{
                backgroundColor: GOLD,
                color: NAVY,
                fontWeight: 700,
                borderRadius: '10px',
                px: 2.5, py: 1,
                boxShadow: '0 6px 20px rgba(240,180,41,0.45)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: GOLD_LIGHT,
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 28px rgba(240,180,41,0.6)',
                },
              }}
            >
              Nouvelle facture
            </Button>
            <Button
              variant="outlined"
              startIcon={<PersonAddIcon />}
              onClick={() => navigate('/clients')}
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.3)',
                fontWeight: 600,
                borderRadius: '10px',
                px: 2.5, py: 1,
                backdropFilter: 'blur(4px)',
                '&:hover': {
                  borderColor: GOLD,
                  backgroundColor: 'rgba(240,180,41,0.1)',
                },
              }}
            >
              Nouveau client
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* KPI ROW */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
          gap: 2.5,
          mb: 3,
        }}
      >
        <KPICard
          title="Total Factures"
          value={stats.total_factures}
          icon={<ReceiptLongIcon />}
          color={GOLD}
          loading={pageLoading}
        />
        <KPICard
          title="En attente"
          value={stats.factures_en_attente}
          icon={<ScheduleIcon />}
          color="#D97706"
          loading={pageLoading}
        />
        <KPICard
          title="Payées"
          value={stats.factures_payees}
          icon={<CheckCircleIcon />}
          color="#059669"
          loading={pageLoading}
        />
        <KPICard
          title="Total Émis"
          value={formatCurrency(stats.total_emis, devise)}
          icon={<AttachMoneyIcon />}
          color={NAVY}
          loading={pageLoading}
          trend={mixedCurrencies
            ? { value: 0, label: 'Montants mixtes — non consolidés' }
            : undefined}
        />
      </Box>

      {/* PERFORMANCE BLOCK */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          mb: 3,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.06)',
          background: 'linear-gradient(135deg, #ffffff 0%, #fafbff 100%)',
          boxShadow: '0 4px 20px rgba(10,15,44,0.04)',
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
          <Box sx={{
            width: 36, height: 36, borderRadius: '10px',
            background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(240,180,41,0.3)',
          }}>
            <InsightsIcon sx={{ color: NAVY, fontSize: 20 }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1.05rem' }}>
              Vue d'ensemble
            </Typography>
            <Typography sx={{ color: '#8A94A6', fontSize: '0.78rem' }}>
              Performance de paiement de vos factures
            </Typography>
          </Box>
        </Stack>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
        }}>
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <CheckCircleIcon sx={{ color: '#059669', fontSize: 18 }} />
                <Typography sx={{ color: '#4A5568', fontSize: '0.85rem', fontWeight: 600 }}>
                  Taux de paiement
                </Typography>
              </Stack>
              <Typography sx={{ color: '#059669', fontSize: '1.1rem', fontWeight: 800 }}>
                {paymentRate}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={Math.min(paymentRate, 100)}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: 'rgba(5,150,105,0.1)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 5,
                  background: 'linear-gradient(90deg, #059669 0%, #10b981 100%)',
                },
              }}
            />
            <Typography sx={{ color: '#8A94A6', fontSize: '0.75rem', mt: 0.8 }}>
              {stats.factures_payees} payée{stats.factures_payees > 1 ? 's' : ''} sur {stats.total_factures}
            </Typography>
          </Box>

          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <ScheduleIcon sx={{ color: '#D97706', fontSize: 18 }} />
                <Typography sx={{ color: '#4A5568', fontSize: '0.85rem', fontWeight: 600 }}>
                  En attente
                </Typography>
              </Stack>
              <Typography sx={{ color: '#D97706', fontSize: '1.1rem', fontWeight: 800 }}>
                {pendingRate}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={Math.min(pendingRate, 100)}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: 'rgba(217,119,6,0.1)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 5,
                  background: 'linear-gradient(90deg, #D97706 0%, #f59e0b 100%)',
                },
              }}
            />
            <Typography sx={{ color: '#8A94A6', fontSize: '0.75rem', mt: 0.8 }}>
              {stats.factures_en_attente} facture{stats.factures_en_attente > 1 ? 's' : ''} à encaisser
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* RECENT INVOICES */}
      <Paper
        elevation={0}
        sx={{
          p: 0,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.06)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
          overflow: 'hidden',
          backgroundColor: '#fff',
        }}
      >
        <Box sx={{
          px: 3, py: 2.5,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 1.5,
          borderBottom: '1px solid rgba(10,15,44,0.06)',
        }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{
              width: 36, height: 36, borderRadius: '10px',
              backgroundColor: 'rgba(10,15,44,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ReceiptLongIcon sx={{ color: NAVY, fontSize: 20 }} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1.05rem', lineHeight: 1.2 }}>
                {isAdmin ? 'Dernières factures' : 'Mes dernières factures'}
              </Typography>
              <Typography sx={{ color: '#8A94A6', fontSize: '0.78rem' }}>
                Aperçu des factures les plus récentes
              </Typography>
            </Box>
          </Stack>
          <Button
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/factures')}
            sx={{
              color: NAVY,
              fontWeight: 700,
              fontSize: '0.82rem',
              borderRadius: '8px',
              px: 2,
              border: '1px solid rgba(10,15,44,0.1)',
              '&:hover': { backgroundColor: 'rgba(240,180,41,0.1)', borderColor: GOLD },
            }}
          >
            Voir toutes
          </Button>
        </Box>

        {pageLoading ? (
          <Box sx={{ p: 3 }}>
            <Skeleton variant="rectangular" height={240} sx={{ borderRadius: '10px' }} />
          </Box>
        ) : stats.recent_factures.length === 0 ? (
          <Box sx={{
            py: 6, px: 3,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            textAlign: 'center',
          }}>
            <Box sx={{
              width: 72, height: 72, borderRadius: '50%',
              backgroundColor: 'rgba(240,180,41,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              mb: 2,
            }}>
              <ReceiptLongIcon sx={{ color: GOLD, fontSize: 36 }} />
            </Box>
            <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1rem', mb: 0.5 }}>
              Aucune facture pour le moment
            </Typography>
            <Typography sx={{ color: '#8A94A6', fontSize: '0.85rem', mb: 2.5 }}>
              Créez votre première facture en quelques clics.
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/factures/nouvelle')}
              sx={{
                backgroundColor: NAVY,
                color: GOLD,
                fontWeight: 700,
                borderRadius: '10px',
                px: 3,
                '&:hover': { backgroundColor: NAVY_DARK },
              }}
            >
              Créer une facture
            </Button>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{
                  '& .MuiTableCell-root': {
                    color: '#8A94A6',
                    fontWeight: 600,
                    fontSize: '0.72rem',
                    letterSpacing: 0.8,
                    textTransform: 'uppercase',
                    borderBottom: '1px solid rgba(10,15,44,0.08)',
                    backgroundColor: 'rgba(10,15,44,0.025)',
                    py: 1.5,
                  },
                }}>
                  <TableCell>Numéro</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell align="right">Total TTC</TableCell>
                  <TableCell>Statut</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recent_factures.map((f, idx) => {
                  const statutCfg = STATUT_CONFIG[f.statut] ?? STATUT_CONFIG.EN_ATTENTE;
                  const cName = getClientName(f.client_id);
                  const avatarColor = clientColor(cName);
                  return (
                    <TableRow
                      key={f.id}
                      onClick={() => navigate(`/factures/${f.id}`)}
                      sx={{
                        cursor: 'pointer',
                        transition: 'background-color 0.15s ease',
                        '&:hover': { backgroundColor: 'rgba(240,180,41,0.06)' },
                        '& .MuiTableCell-root': {
                          borderBottom: idx === stats.recent_factures.length - 1
                            ? 'none'
                            : '1px solid rgba(10,15,44,0.05)',
                          py: 1.8,
                          fontSize: '0.875rem',
                          color: '#1A1F36',
                        },
                      }}
                    >
                      <TableCell sx={{ fontWeight: 700, color: NAVY, fontFamily: 'monospace' }}>
                        {f.numero ?? '—'}
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1.2} alignItems="center">
                          <Avatar sx={{
                            width: 30, height: 30,
                            bgcolor: `${avatarColor}1A`,
                            color: avatarColor,
                            fontSize: '0.72rem',
                            fontWeight: 700,
                          }}>
                            {getInitials(cName)}
                          </Avatar>
                          <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, color: '#1A1F36' }}>
                            {cName}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, color: NAVY }}>
                        {formatCurrency(f.total_ttc, f.devise || devise)}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={statutCfg.label}
                          size="small"
                          icon={
                            <Box sx={{
                              width: 8, height: 8, borderRadius: '50%',
                              backgroundColor: statutCfg.dot,
                              ml: '8px !important',
                            }} />
                          }
                          sx={{
                            backgroundColor: statutCfg.bg,
                            color: statutCfg.color,
                            fontWeight: 700,
                            fontSize: '0.72rem',
                            height: 26,
                            borderRadius: '8px',
                            '& .MuiChip-icon': { color: statutCfg.dot },
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="Voir la facture">
                          <Box
                            component="span"
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center', justifyContent: 'center',
                              width: 32, height: 32, borderRadius: '8px',
                              backgroundColor: 'rgba(10,15,44,0.05)',
                              color: NAVY,
                              transition: 'all 0.15s ease',
                              '&:hover': {
                                backgroundColor: 'rgba(240,180,41,0.15)',
                                color: GOLD,
                              },
                            }}
                          >
                            <VisibilityIcon sx={{ fontSize: 16 }} />
                          </Box>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
}

export default UserDashboard;
