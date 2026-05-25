import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Snackbar,
  Alert,
  IconButton,
  Tooltip,
  Skeleton,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import * as companyService from '../../services/companyService';
import { SUPPORTED_CURRENCIES } from '../../utils/calculations';
import { useCompany } from '../../contexts/CompanyContext';

const NAVY = '#0A0F2C';
const GOLD = '#F0B429';

const emptyForm = {
  raison_sociale: '',
  ice: '',
  adresse: '',
  devise_defaut: 'MAD',
};

function companyToForm(c) {
  return {
    raison_sociale: c.raison_sociale || '',
    ice: c.ice || '',
    adresse: c.adresse || '',
    devise_defaut: c.devise_defaut || 'MAD',
  };
}

function AdminCompanies() {
  const { refreshCompanies } = useCompany();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const isEdit = Boolean(editingId);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await companyService.getCompanies();
      setCompanies(list || []);
    } catch (err) {
      setSnackbar({ open: true, message: err?.message || 'Erreur chargement', severity: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (company) => {
    setEditingId(company.id);
    setForm(companyToForm(company));
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async () => {
    if (!form.raison_sociale.trim()) return;
    setSaving(true);
    try {
      if (isEdit) {
        await companyService.updateCompany(editingId, form);
        setSnackbar({ open: true, message: 'Société mise à jour', severity: 'success' });
      } else {
        await companyService.createCompany(form);
        setSnackbar({ open: true, message: 'Société créée', severity: 'success' });
      }
      closeDialog();
      await load();
      await refreshCompanies();
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || (isEdit ? 'Erreur modification' : 'Erreur création'),
        severity: 'error',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Supprimer la société « ${name} » ? Cette action est irréversible.`)) return;
    try {
      await companyService.deleteCompany(id);
      await load();
      await refreshCompanies();
      setSnackbar({ open: true, message: 'Société supprimée', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: err?.message || 'Erreur suppression', severity: 'error' });
    }
  };

  return (
    <Box>
      <Box sx={{
        background: `linear-gradient(135deg, ${NAVY} 0%, #141c3f 100%)`,
        borderRadius: '16px', px: 4, py: 3, mb: 3,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <BusinessIcon sx={{ color: GOLD, fontSize: 32 }} />
          <Box>
            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>Sociétés</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>
              Créer, modifier et supprimer les entités juridiques
            </Typography>
          </Box>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreate}
          sx={{ backgroundColor: GOLD, color: NAVY, fontWeight: 700, '&:hover': { backgroundColor: '#FFD95A' } }}
        >
          Nouvelle société
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={0} sx={{ borderRadius: '16px', border: '1px solid rgba(10,15,44,0.08)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'rgba(10,15,44,0.04)' }}>
              <TableCell sx={{ fontWeight: 600 }}>Raison sociale</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>ICE</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Adresse</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Devise</TableCell>
              <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              [...Array(3)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={5}><Skeleton height={36} /></TableCell>
                </TableRow>
              ))
            )}
            {!loading && companies.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: '#6B7280' }}>
                  Aucune société — créez-en une pour commencer.
                </TableCell>
              </TableRow>
            )}
            {!loading && companies.map((c) => (
              <TableRow key={c.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{c.raison_sociale}</TableCell>
                <TableCell>{c.ice || '—'}</TableCell>
                <TableCell sx={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {c.adresse || '—'}
                </TableCell>
                <TableCell>{c.devise_defaut || 'MAD'}</TableCell>
                <TableCell align="right">
                  <Tooltip title="Modifier">
                    <IconButton size="small" onClick={() => openEdit(c)} sx={{ color: NAVY }}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={companies.length <= 1 ? 'Impossible de supprimer la dernière société' : 'Supprimer'}>
                    <span>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(c.id, c.raison_sociale)}
                        disabled={companies.length <= 1}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpen} onClose={closeDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{isEdit ? 'Modifier la société' : 'Nouvelle société'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            label="Raison sociale *"
            value={form.raison_sociale}
            onChange={(e) => setForm({ ...form, raison_sociale: e.target.value })}
            fullWidth
            autoFocus
          />
          <TextField
            label="ICE"
            value={form.ice}
            onChange={(e) => setForm({ ...form, ice: e.target.value })}
            fullWidth
          />
          <TextField
            label="Adresse"
            value={form.adresse}
            onChange={(e) => setForm({ ...form, adresse: e.target.value })}
            fullWidth
            multiline
            minRows={2}
          />
          <FormControl fullWidth>
            <InputLabel>Devise par défaut</InputLabel>
            <Select
              label="Devise par défaut"
              value={form.devise_defaut}
              onChange={(e) => setForm({ ...form, devise_defaut: e.target.value })}
            >
              {SUPPORTED_CURRENCIES.map((d) => (
                <MenuItem key={d} value={d}>{d}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={closeDialog} disabled={saving}>Annuler</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!form.raison_sociale.trim() || saving}
            sx={{ backgroundColor: GOLD, color: NAVY, '&:hover': { backgroundColor: '#FFD95A' } }}
          >
            {saving ? 'Enregistrement…' : isEdit ? 'Enregistrer' : 'Créer'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}

export default AdminCompanies;
