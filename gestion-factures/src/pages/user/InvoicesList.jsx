import { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Skeleton,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Stack,
  Tooltip,
  Avatar,
  Paper,
  TextField,
  InputAdornment,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import DescriptionIcon from '@mui/icons-material/Description';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import BusinessIcon from '@mui/icons-material/Business';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { useInvoices } from '../../hooks/useInvoices';
import { useClients } from '../../hooks/useClients';
import { useCompany } from '../../contexts/CompanyContext';
import { exportFacturesExcel } from '../../services/factureService';
import { formatCurrency, hasMixedCurrencies } from '../../utils/calculations';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const NAVY = '#0A0F2C';
const NAVY_DARK = '#141c3f';
const GOLD = '#F0B429';
const GOLD_LIGHT = '#FFD95A';

const STATUT_CONFIG = {
  EN_ATTENTE: { label: 'En attente', color: '#D97706', bg: 'rgba(217,119,6,0.12)', dot: '#D97706' },
  PAYEE: { label: 'Payée', color: '#059669', bg: 'rgba(5,150,105,0.12)', dot: '#059669' },
  REJETEE: { label: 'Rejetée', color: '#dc2626', bg: 'rgba(220,38,38,0.12)', dot: '#dc2626' },
};

const FILTER_TABS = [
  { value: '', label: 'Toutes', color: NAVY },
  { value: 'EN_ATTENTE', label: 'En attente', color: '#D97706' },
  { value: 'PAYEE', label: 'Payées', color: '#059669' },
  { value: 'REJETEE', label: 'Rejetées', color: '#dc2626' },
];

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function clientColor(name = '') {
  const palette = ['#0A0F2C', '#F0B429', '#059669', '#D97706', '#6366f1', '#dc2626', '#0891b2', '#9333ea'];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % palette.length;
  return palette[h];
}

function InvoicesList() {
  const navigate = useNavigate();
  const { factures, loading, error, deleteFacture } = useInvoices();
  const { clients } = useClients();
  const { activeCompany } = useCompany();
  const devise = activeCompany?.devise_defaut || 'MAD';
  const [filterStatut, setFilterStatut] = useState('');
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [factureToDelete, setFactureToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const clientMap = useMemo(
    () => Object.fromEntries(clients.map((c) => [c.id, c])),
    [clients]
  );
  const getClientName = (clientId) => clientMap[clientId]?.nom ?? '—';

  const filteredFactures = useMemo(() => {
    let list = factures;
    if (filterStatut) list = list.filter((f) => f.statut === filterStatut);
    if (search.trim()) {
      const term = search.trim().toLowerCase();
      list = list.filter((f) =>
        f.numero?.toLowerCase().includes(term) ||
        getClientName(f.client_id)?.toLowerCase().includes(term)
      );
    }
    return list;
  }, [factures, filterStatut, search, clientMap]); // eslint-disable-line react-hooks/exhaustive-deps

  const counts = useMemo(() => ({
    total: factures.length,
    EN_ATTENTE: factures.filter((f) => f.statut === 'EN_ATTENTE').length,
    PAYEE: factures.filter((f) => f.statut === 'PAYEE').length,
    REJETEE: factures.filter((f) => f.statut === 'REJETEE').length,
  }), [factures]);

  const totalMontant = useMemo(() =>
    factures.reduce((sum, f) => sum + (Number(f.total_ttc) || 0), 0),
    [factures]);
  const mixedCurrencies = hasMixedCurrencies(factures);

  const handleOpenDelete = (f) => { setFactureToDelete(f); setDeleteDialogOpen(true); };
  const handleCloseDelete = () => { setDeleteDialogOpen(false); setFactureToDelete(null); };

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportFacturesExcel({ statut: filterStatut || undefined });
      setSnackbar({ open: true, message: 'Export Excel téléchargé', severity: 'success' });
    } catch {
      setSnackbar({ open: true, message: 'Erreur lors de l\'export Excel', severity: 'error' });
    } finally {
      setExporting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!factureToDelete) return;
    try {
      await deleteFacture(factureToDelete.id);
      setSnackbar({ open: true, message: `Facture ${factureToDelete.numero} supprimée`, severity: 'success' });
      handleCloseDelete();
    } catch (err) {
      setSnackbar({ open: true, message: err?.message || 'Erreur lors de la suppression', severity: 'error' });
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '—';
    try {
      const d = typeof timestamp === 'number' ? new Date(timestamp) : new Date(timestamp);
      return format(d, 'dd MMM yyyy', { locale: fr });
    } catch {
      return '—';
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Skeleton variant="rectangular" height={140} sx={{ mb: 3, borderRadius: '20px' }} />
        <Skeleton variant="rectangular" height={56} sx={{ mb: 2, borderRadius: '14px' }} />
        <Skeleton variant="rectangular" height={400} sx={{ borderRadius: '16px' }} />
      </Box>
    );
  }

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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
            <Box sx={{
              width: 60, height: 60, borderRadius: '14px',
              background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(240,180,41,0.35)',
              border: '3px solid rgba(255,255,255,0.15)',
            }}>
              <DescriptionIcon sx={{ color: NAVY, fontSize: 30 }} />
            </Box>
            <Box>
              <Typography sx={{
                color: 'rgba(255,255,255,0.65)',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: 1.2,
                textTransform: 'uppercase',
                mb: 0.3,
              }}>
                Facturation
              </Typography>
              <Typography sx={{
                fontWeight: 800,
                fontSize: { xs: '1.5rem', md: '1.9rem' },
                lineHeight: 1.15,
                background: `linear-gradient(90deg, #fff 0%, ${GOLD_LIGHT} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Factures
              </Typography>
              <Typography sx={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.82rem',
                mt: 0.5,
              }}>
                {counts.total} facture{counts.total !== 1 ? 's' : ''} —{' '}
                {mixedCurrencies
                  ? 'montants mixtes'
                  : formatCurrency(totalMontant, devise)}
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1.5 }}>
            {activeCompany && (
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
                }}
              />
            )}
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              disabled={exporting}
              onClick={handleExport}
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.3)',
                fontWeight: 600,
                borderRadius: '10px',
                px: 2.5, py: 1,
                '&:hover': { borderColor: GOLD, backgroundColor: 'rgba(240,180,41,0.1)' },
              }}
            >
              {exporting ? 'Export…' : 'Exporter Excel'}
            </Button>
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
          </Stack>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: '12px' }}>
          {error}
        </Alert>
      )}

      {/* FILTERS + SEARCH */}
      <Paper
        elevation={0}
        sx={{
          mb: 2.5,
          p: 1.5,
          borderRadius: '14px',
          border: '1px solid rgba(10,15,44,0.06)',
          boxShadow: '0 2px 12px rgba(10,15,44,0.04)',
          backgroundColor: '#fff',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          {FILTER_TABS.map((tab) => {
            const active = filterStatut === tab.value;
            const count = tab.value === '' ? counts.total : counts[tab.value];
            return (
              <Chip
                key={tab.value || 'all'}
                label={
                  <Stack direction="row" spacing={0.8} alignItems="center">
                    <span>{tab.label}</span>
                    <Box sx={{
                      backgroundColor: active ? 'rgba(255,255,255,0.25)' : 'rgba(10,15,44,0.08)',
                      color: active ? '#fff' : '#4A5568',
                      borderRadius: '10px',
                      px: 0.9,
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      lineHeight: 1.6,
                    }}>
                      {count}
                    </Box>
                  </Stack>
                }
                onClick={() => setFilterStatut(tab.value)}
                sx={{
                  backgroundColor: active ? tab.color : 'rgba(10,15,44,0.04)',
                  color: active ? '#fff' : '#4A5568',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  height: 34,
                  borderRadius: '10px',
                  border: active ? 'none' : '1px solid rgba(10,15,44,0.06)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    backgroundColor: active ? tab.color : 'rgba(240,180,41,0.1)',
                  },
                }}
              />
            );
          })}
        </Stack>

        <Box sx={{ flex: 1, minWidth: 220 }}>
          <TextField
            fullWidth
            placeholder="Rechercher par numéro ou client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
                backgroundColor: 'rgba(10,15,44,0.025)',
                fontSize: '0.875rem',
                '& fieldset': { borderColor: 'transparent' },
                '&:hover fieldset': { borderColor: GOLD },
                '&.Mui-focused fieldset': { borderColor: GOLD, borderWidth: '2px' },
                '&.Mui-focused': { backgroundColor: '#fff' },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#8A94A6', fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearch('')}>
                    <ClearIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />
        </Box>
      </Paper>

      {/* TABLE */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.06)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
          overflow: 'hidden',
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                background: `linear-gradient(90deg, ${NAVY} 0%, ${NAVY_DARK} 100%)`,
                '& .MuiTableCell-root': {
                  color: 'rgba(255,255,255,0.75)',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  letterSpacing: 1.2,
                  textTransform: 'uppercase',
                  borderBottom: 'none',
                  py: 2,
                },
              }}
            >
              <TableCell>Numéro</TableCell>
              <TableCell>Client</TableCell>
              <TableCell>Date</TableCell>
              <TableCell align="right">Total TTC</TableCell>
              <TableCell>Statut</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredFactures.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8, borderBottom: 'none' }}>
                  <Box sx={{
                    width: 72, height: 72, borderRadius: '50%',
                    backgroundColor: 'rgba(240,180,41,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    mx: 'auto', mb: 2,
                  }}>
                    <DescriptionIcon sx={{ color: GOLD, fontSize: 36 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1rem', mb: 0.5 }}>
                    {factures.length === 0 ? 'Aucune facture' : 'Aucun résultat'}
                  </Typography>
                  <Typography sx={{ color: '#8A94A6', fontSize: '0.85rem', mb: 2.5 }}>
                    {factures.length === 0
                      ? 'Créez votre première facture en quelques clics.'
                      : 'Essayez d\'ajuster vos filtres ou votre recherche.'}
                  </Typography>
                  {factures.length === 0 && (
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
                  )}
                </TableCell>
              </TableRow>
            ) : (
              filteredFactures.map((f, index) => {
                const statutCfg = STATUT_CONFIG[f.statut] ?? STATUT_CONFIG.EN_ATTENTE;
                const cName = getClientName(f.client_id);
                const color = clientColor(cName);
                return (
                  <TableRow
                    key={f.id}
                    onClick={() => navigate(`/factures/${f.id}`)}
                    sx={{
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease',
                      '&:hover': { backgroundColor: 'rgba(240,180,41,0.06)' },
                      '& .MuiTableCell-root': {
                        borderBottom: index === filteredFactures.length - 1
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
                          width: 32, height: 32,
                          bgcolor: `${color}1A`,
                          color: color,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                        }}>
                          {getInitials(cName)}
                        </Avatar>
                        <Typography sx={{ fontSize: '0.88rem', fontWeight: 500, color: '#1A1F36' }}>
                          {cName}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.6} alignItems="center">
                        <CalendarTodayIcon sx={{ color: '#8A94A6', fontSize: 13 }} />
                        <Typography sx={{ fontSize: '0.83rem', color: '#4A5568' }}>
                          {formatDate(f.date_creation)}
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
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                        <Tooltip title="Voir le détail">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/factures/${f.id}`)}
                            sx={{
                              color: NAVY,
                              backgroundColor: 'rgba(10,15,44,0.05)',
                              borderRadius: '8px',
                              width: 32, height: 32,
                              '&:hover': {
                                backgroundColor: 'rgba(240,180,41,0.15)',
                                color: GOLD,
                              },
                            }}
                          >
                            <VisibilityIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Supprimer">
                          <IconButton
                            size="small"
                            onClick={() => handleOpenDelete(f)}
                            sx={{
                              color: '#e53e3e',
                              backgroundColor: 'rgba(229,62,62,0.06)',
                              borderRadius: '8px',
                              width: 32, height: 32,
                              '&:hover': {
                                backgroundColor: 'rgba(229,62,62,0.15)',
                                color: '#c53030',
                              },
                            }}
                          >
                            <DeleteIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* DELETE DIALOG */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleCloseDelete}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            boxShadow: '0 24px 60px rgba(10,15,44,0.2)',
            overflow: 'hidden',
          },
        }}
      >
        <Box sx={{
          background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_DARK} 100%)`,
          px: 3, py: 2.5,
          display: 'flex', alignItems: 'center', gap: 1.5,
        }}>
          <Box sx={{
            width: 36, height: 36, borderRadius: '8px',
            backgroundColor: 'rgba(229,62,62,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <DeleteIcon sx={{ color: '#fc8181', fontSize: 18 }} />
          </Box>
          <DialogTitle sx={{ p: 0, color: '#fff', fontWeight: 700, fontSize: '1.05rem' }}>
            Supprimer la facture
          </DialogTitle>
        </Box>
        <DialogContent sx={{ px: 3, py: 2.5 }}>
          <DialogContentText sx={{ color: '#4A5568', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Êtes-vous sûr de vouloir supprimer la facture{' '}
            <Box component="span" sx={{ fontWeight: 700, color: NAVY }}>
              « {factureToDelete?.numero} »
            </Box>
            {' '}? Cette action est irréversible.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            onClick={handleCloseDelete}
            sx={{
              color: '#8A94A6', fontWeight: 600, borderRadius: '8px',
              border: '1px solid rgba(10,15,44,0.12)',
              px: 2.5,
              '&:hover': { backgroundColor: 'rgba(10,15,44,0.04)' },
            }}
          >
            Annuler
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            sx={{
              backgroundColor: '#e53e3e',
              fontWeight: 700, borderRadius: '8px', px: 2.5,
              boxShadow: '0 4px 12px rgba(229,62,62,0.3)',
              '&:hover': {
                backgroundColor: '#c53030',
                boxShadow: '0 6px 18px rgba(229,62,62,0.4)',
              },
            }}
          >
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default InvoicesList;
