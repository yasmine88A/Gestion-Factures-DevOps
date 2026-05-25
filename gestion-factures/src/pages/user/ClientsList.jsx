import { useState, useMemo, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Skeleton,
  Avatar,
  Chip,
  Snackbar,
  Stack,
  Tooltip,
  Paper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import { useAuth } from '../../contexts/AuthContext';
import { useClients } from '../../hooks/useClients';
import { useCompany } from '../../contexts/CompanyContext';
import ClientForm from '../../components/clients/ClientForm';

const NAVY = '#0A0F2C';
const NAVY_DARK = '#141c3f';
const GOLD = '#F0B429';
const GOLD_LIGHT = '#FFD95A';

function getInitials(nom) {
  if (!nom) return '?';
  const parts = nom.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return nom.slice(0, 2).toUpperCase();
}

function clientColor(name = '') {
  const palette = ['#0A0F2C', '#F0B429', '#059669', '#D97706', '#6366f1', '#dc2626', '#0891b2', '#9333ea'];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % palette.length;
  return palette[h];
}

function ClientsList() {
  const { currentUser, userRole } = useAuth();
  const { activeCompany } = useCompany();
  const isAdmin = userRole === 'admin';
  const { clients, loading, error, addClient, updateClient, deleteClient } = useClients(isAdmin ? null : currentUser?.uid);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const submittingRef = useRef(false);

  const filteredClients = useMemo(() => {
    if (!search.trim()) return clients;
    const term = search.trim().toLowerCase();
    return clients.filter((c) =>
      c.nom?.toLowerCase().includes(term) ||
      c.email?.toLowerCase().includes(term) ||
      c.tel?.toLowerCase().includes(term)
    );
  }, [clients, search]);

  const handleOpenAdd = () => { setEditingClient(null); setFormOpen(true); };
  const handleOpenEdit = (client) => { setEditingClient(client); setFormOpen(true); };
  const handleCloseForm = () => { setFormOpen(false); setEditingClient(null); };

  const handleFormSubmit = async (values) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    try {
      if (editingClient) {
        await updateClient(editingClient.id, values);
        setSnackbar({ open: true, message: 'Client modifié avec succès', severity: 'success' });
      } else {
        await addClient(values);
        setSnackbar({ open: true, message: 'Client créé avec succès', severity: 'success' });
      }
      handleCloseForm();
    } catch (err) {
      setSnackbar({ open: true, message: err?.message || 'Erreur lors de l\'enregistrement', severity: 'error' });
    } finally {
      submittingRef.current = false;
    }
  };

  const handleOpenDelete = (client) => { setClientToDelete(client); setDeleteDialogOpen(true); };
  const handleCloseDelete = () => { setDeleteDialogOpen(false); setClientToDelete(null); };
  const handleConfirmDelete = async () => {
    if (!clientToDelete) return;
    try {
      await deleteClient(clientToDelete.id);
      setSnackbar({ open: true, message: 'Client supprimé', severity: 'success' });
      handleCloseDelete();
    } catch (err) {
      setSnackbar({ open: true, message: err?.message || 'Erreur lors de la suppression', severity: 'error' });
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Skeleton variant="rectangular" height={140} sx={{ mb: 3, borderRadius: '20px' }} />
        <Skeleton variant="rectangular" height={56} sx={{ mb: 2, borderRadius: '10px' }} />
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
          position: 'absolute', bottom: -60, left: '35%',
          width: 200, height: 200, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%)`,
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
              <PeopleAltIcon sx={{ color: NAVY, fontSize: 30 }} />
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
                Gestion
              </Typography>
              <Typography sx={{
                fontWeight: 800,
                fontSize: { xs: '1.5rem', md: '1.9rem' },
                lineHeight: 1.15,
                background: `linear-gradient(90deg, #fff 0%, ${GOLD_LIGHT} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Clients
              </Typography>
              <Typography sx={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.82rem',
                mt: 0.5,
              }}>
                {clients.length} client{clients.length !== 1 ? 's' : ''} enregistré{clients.length !== 1 ? 's' : ''}
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1.5 }}>
            {activeCompany && (
              <Chip
                icon={<BusinessIcon sx={{ color: `${GOLD} !important`, fontSize: 16 }} />}
                label={activeCompany.raison_sociale}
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
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenAdd}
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
              Nouveau client
            </Button>
          </Stack>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: '12px' }}>
          {error}
        </Alert>
      )}

      {/* SEARCH BAR */}
      <Paper
        elevation={0}
        sx={{
          mb: 2.5,
          p: 1.5,
          borderRadius: '14px',
          border: '1px solid rgba(10,15,44,0.06)',
          boxShadow: '0 2px 12px rgba(10,15,44,0.04)',
          backgroundColor: '#fff',
        }}
      >
        <TextField
          fullWidth
          placeholder="Rechercher par nom, email ou téléphone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
              backgroundColor: 'rgba(10,15,44,0.025)',
              fontSize: '0.9rem',
              '& fieldset': { borderColor: 'transparent' },
              '&:hover fieldset': { borderColor: GOLD },
              '&.Mui-focused fieldset': { borderColor: GOLD, borderWidth: '2px' },
              '&.Mui-focused': { backgroundColor: '#fff' },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#8A94A6', fontSize: 20 }} />
              </InputAdornment>
            ),
            endAdornment: search ? (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setSearch('')}>
                  <ClearIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </InputAdornment>
            ) : null,
          }}
        />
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
              <TableCell>Client</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Téléphone</TableCell>
              <TableCell>Adresse</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredClients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8, borderBottom: 'none' }}>
                  <Box sx={{
                    width: 72, height: 72, borderRadius: '50%',
                    backgroundColor: 'rgba(240,180,41,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    mx: 'auto', mb: 2,
                  }}>
                    <PeopleAltIcon sx={{ color: GOLD, fontSize: 36 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1rem', mb: 0.5 }}>
                    {clients.length === 0 ? 'Aucun client enregistré' : 'Aucun résultat'}
                  </Typography>
                  <Typography sx={{ color: '#8A94A6', fontSize: '0.85rem', mb: 2.5 }}>
                    {clients.length === 0
                      ? 'Commencez par créer votre premier client.'
                      : `Essayez d'autres mots-clés que « ${search} ».`}
                  </Typography>
                  {clients.length === 0 && (
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={handleOpenAdd}
                      sx={{
                        backgroundColor: NAVY,
                        color: GOLD,
                        fontWeight: 700,
                        borderRadius: '10px',
                        px: 3,
                        '&:hover': { backgroundColor: NAVY_DARK },
                      }}
                    >
                      Créer un client
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ) : (
              filteredClients.map((client, index) => {
                const color = clientColor(client.nom);
                return (
                  <TableRow
                    key={client.id}
                    sx={{
                      transition: 'background-color 0.15s ease',
                      '&:hover': { backgroundColor: 'rgba(240,180,41,0.06)' },
                      '& .MuiTableCell-root': {
                        borderBottom: index === filteredClients.length - 1
                          ? 'none'
                          : '1px solid rgba(10,15,44,0.05)',
                        py: 1.8,
                        fontSize: '0.875rem',
                        color: '#1A1F36',
                      },
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{
                          width: 38, height: 38,
                          bgcolor: `${color}1A`,
                          color: color,
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          border: `2px solid ${color}33`,
                        }}>
                          {getInitials(client.nom)}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: NAVY, lineHeight: 1.2 }}>
                            {client.nom}
                          </Typography>
                          {client.ice && (
                            <Typography sx={{ color: '#8A94A6', fontSize: '0.72rem', fontFamily: 'monospace', mt: 0.2 }}>
                              ICE: {client.ice}
                            </Typography>
                          )}
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      {client.email ? (
                        <Stack direction="row" spacing={0.8} alignItems="center">
                          <EmailIcon sx={{ color: '#8A94A6', fontSize: 14 }} />
                          <Typography sx={{ fontSize: '0.85rem', color: '#4A5568' }}>
                            {client.email}
                          </Typography>
                        </Stack>
                      ) : (
                        <Typography sx={{ color: '#CBD5E0', fontSize: '0.82rem' }}>—</Typography>
                      )}
                    </TableCell>

                    <TableCell>
                      {client.tel ? (
                        <Chip
                          icon={<PhoneIcon sx={{ fontSize: '14px !important', color: '#4A5568 !important' }} />}
                          label={client.tel}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(10,15,44,0.05)',
                            color: '#4A5568',
                            fontSize: '0.78rem',
                            fontWeight: 500,
                            height: 26,
                            borderRadius: '8px',
                            fontFamily: 'monospace',
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: '#CBD5E0', fontSize: '0.82rem' }}>—</Typography>
                      )}
                    </TableCell>

                    <TableCell sx={{ maxWidth: 220 }}>
                      {client.adresse ? (
                        <Stack direction="row" spacing={0.6} alignItems="flex-start">
                          <LocationOnIcon sx={{ color: '#8A94A6', fontSize: 14, mt: 0.2, flexShrink: 0 }} />
                          <Typography sx={{
                            color: '#6B7280',
                            fontSize: '0.82rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                          }}>
                            {client.adresse}
                          </Typography>
                        </Stack>
                      ) : (
                        <Typography sx={{ color: '#CBD5E0', fontSize: '0.82rem' }}>—</Typography>
                      )}
                    </TableCell>

                    <TableCell align="right">
                      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                        <Tooltip title="Modifier">
                          <IconButton
                            size="small"
                            onClick={() => handleOpenEdit(client)}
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
                            <EditIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Supprimer">
                          <IconButton
                            size="small"
                            onClick={() => handleOpenDelete(client)}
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

      <ClientForm
        open={formOpen}
        onClose={handleCloseForm}
        client={editingClient}
        clients={clients}
        onSubmit={handleFormSubmit}
      />

      {/* DELETE DIALOG */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleCloseDelete}
        PaperProps={{
          sx: {
            borderRadius: '16px',
            boxShadow: '0 24px 60px rgba(10,15,44,0.2)',
            maxWidth: 420,
            width: '100%',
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
            Supprimer le client
          </DialogTitle>
        </Box>

        <DialogContent sx={{ px: 3, py: 2.5 }}>
          <DialogContentText sx={{ color: '#4A5568', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Êtes-vous sûr de vouloir supprimer le client{' '}
            <Box component="span" sx={{ fontWeight: 700, color: NAVY }}>
              « {clientToDelete?.nom} »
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

export default ClientsList;
