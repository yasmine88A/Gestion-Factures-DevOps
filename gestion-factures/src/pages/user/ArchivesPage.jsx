import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Skeleton,
  Alert,
  Snackbar,
} from '@mui/material';
import ArchiveIcon from '@mui/icons-material/Archive';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useClients } from '../../hooks/useClients';
import { getArchiveByYear, exportArchiveExcel } from '../../services/factureService';
import { formatCurrency, hasMixedCurrencies } from '../../utils/calculations';
import KPICard from '../../components/dashboard/KPICard';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const NAVY = '#0A0F2C';
const GOLD = '#F0B429';

const STATUT_CONFIG = {
  EN_ATTENTE: { label: 'En attente', color: '#D97706', bg: 'rgba(217,119,6,0.15)' },
  PAYEE: { label: 'Payée', color: '#059669', bg: 'rgba(5,150,105,0.15)' },
  REJETEE: { label: 'Rejetée', color: '#dc2626', bg: 'rgba(220,38,38,0.15)' },
};

function buildYearOptions(count = 5) {
  const current = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => current - i);
}

function ArchivesPage() {
  const navigate = useNavigate();
  const { clients } = useClients();
  const [year, setYear] = useState(new Date().getFullYear());
  const [archive, setArchive] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const yearOptions = useMemo(() => buildYearOptions(5), []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getArchiveByYear(year);
        if (!cancelled) setArchive(data);
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Erreur lors du chargement des archives');
          setArchive(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [year]);

  const clientMap = useMemo(
    () => Object.fromEntries(clients.map((c) => [c.id, c])),
    [clients]
  );

  const getClientName = (clientId) => clientMap[clientId]?.nom ?? '—';

  const formatDate = (timestamp) => {
    if (!timestamp) return '—';
    try {
      const d = typeof timestamp === 'number' ? new Date(timestamp) : timestamp;
      return format(d, 'dd MMM yyyy', { locale: fr });
    } catch {
      return '—';
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportArchiveExcel(year);
      setSnackbar({ open: true, message: `Export Excel ${year} téléchargé`, severity: 'success' });
    } catch {
      setSnackbar({ open: true, message: 'Erreur lors de l\'export Excel', severity: 'error' });
    } finally {
      setExporting(false);
    }
  };

  const factures = archive?.factures ?? [];
  const mixedCurrencies = hasMixedCurrencies(factures);
  const moneyTrend = mixedCurrencies
    ? { value: 0, label: 'Montants mixtes — non consolidés' }
    : undefined;

  if (loading && !archive) {
    return (
      <Box>
        <Skeleton variant="rectangular" height={88} sx={{ mb: 3, borderRadius: '16px' }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 3 }}>
          <Skeleton variant="rectangular" height={120} sx={{ borderRadius: '16px' }} />
          <Skeleton variant="rectangular" height={120} sx={{ borderRadius: '16px' }} />
          <Skeleton variant="rectangular" height={120} sx={{ borderRadius: '16px' }} />
        </Box>
        <Skeleton variant="rectangular" height={400} sx={{ borderRadius: '16px' }} />
      </Box>
    );
  }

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
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
          boxShadow: '0 8px 32px rgba(10,15,44,0.18)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{
          position: 'absolute', top: -40, right: -40,
          width: 180, height: 180, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(240,180,41,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            width: 48, height: 48, borderRadius: '12px',
            background: `linear-gradient(135deg, ${GOLD} 0%, #FFD95A 100%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <ArchiveIcon sx={{ color: NAVY, fontSize: 24 }} />
          </Box>
          <Box>
            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.4rem', lineHeight: 1.2 }}>
              Archivage annuel
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem', mt: 0.3 }}>
              Factures classées par année de création
            </Typography>
          </Box>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: '10px' }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 3 }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Année</InputLabel>
          <Select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            label="Année"
            sx={{
              borderRadius: '10px',
              backgroundColor: '#fff',
              '& fieldset': { borderColor: 'rgba(10,15,44,0.12)' },
              '&:hover fieldset': { borderColor: GOLD },
            }}
          >
            {yearOptions.map((y) => (
              <MenuItem key={y} value={y}>{y}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          startIcon={<FileDownloadIcon />}
          disabled={exporting || loading}
          onClick={handleExport}
          sx={{
            backgroundColor: NAVY,
            color: GOLD,
            fontWeight: 700,
            borderRadius: '10px',
            '&:hover': { backgroundColor: '#141c3f' },
          }}
        >
          {exporting ? 'Export…' : `Exporter Excel ${year}`}
        </Button>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 2,
        mb: 3,
      }}>
        <KPICard
          title="Factures"
          value={archive?.count ?? 0}
          icon={<ReceiptLongIcon />}
          color={GOLD}
          loading={loading}
        />
        <KPICard
          title="Total TTC"
          value={formatCurrency(archive?.total_ttc ?? 0)}
          icon={<AttachMoneyIcon />}
          color="#059669"
          loading={loading}
          trend={moneyTrend}
        />
        <KPICard
          title="Total payé (TTC)"
          value={formatCurrency(archive?.total_ttc_payees ?? 0)}
          icon={<CheckCircleIcon />}
          color="#2563eb"
          loading={loading}
          trend={moneyTrend}
        />
      </Box>

      <TableContainer
        sx={{
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.08)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
          backgroundColor: '#fff',
          overflow: 'hidden',
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                background: `linear-gradient(90deg, ${NAVY} 0%, #141c3f 100%)`,
                '& .MuiTableCell-root': {
                  color: 'rgba(255,255,255,0.7)',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  borderBottom: 'none',
                  py: 2,
                },
              }}
            >
              <TableCell>Numéro</TableCell>
              <TableCell>Client</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Total TTC</TableCell>
              <TableCell>Statut</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {factures.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                  <ArchiveIcon sx={{ fontSize: 40, color: 'rgba(10,15,44,0.12)', mb: 1, display: 'block', mx: 'auto' }} />
                  <Typography sx={{ color: '#8A94A6', fontSize: '0.875rem' }}>
                    Aucune facture pour l&apos;année {year}.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              factures.map((f, index) => {
                const statutCfg = STATUT_CONFIG[f.statut] ?? STATUT_CONFIG.EN_ATTENTE;
                return (
                  <TableRow
                    key={f.id}
                    sx={{
                      backgroundColor: index % 2 === 0 ? '#fff' : 'rgba(10,15,44,0.018)',
                      '&:hover': { backgroundColor: 'rgba(240,180,41,0.06)' },
                      '& .MuiTableCell-root': {
                        borderBottom: '1px solid rgba(10,15,44,0.06)',
                        py: 1.8,
                        fontSize: '0.875rem',
                      },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600, color: NAVY }}>{f.numero ?? '—'}</TableCell>
                    <TableCell>{getClientName(f.client_id)}</TableCell>
                    <TableCell>{formatDate(f.date_creation)}</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{formatCurrency(f.total_ttc, f.devise)}</TableCell>
                    <TableCell>
                      <Chip
                        label={statutCfg.label}
                        size="small"
                        sx={{
                          backgroundColor: statutCfg.bg,
                          color: statutCfg.color,
                          fontWeight: 600,
                          fontSize: '0.75rem',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => navigate(`/factures/${f.id}`)}
                        title="Voir le détail"
                        sx={{
                          color: NAVY,
                          '&:hover': { color: GOLD, backgroundColor: 'rgba(240,180,41,0.1)' },
                        }}
                      >
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ArchivesPage;
