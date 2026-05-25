import { useState, useEffect } from 'react';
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
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Avatar,
  Divider,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PersonIcon from '@mui/icons-material/Person';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import DrawIcon from '@mui/icons-material/Draw';
import { useAuth } from '../../contexts/AuthContext';
import * as factureService from '../../services/factureService';
import * as clientService from '../../services/clientService';
import { useArticles } from '../../hooks/useArticles';
import PaymentForm from '../../components/factures/PaymentForm';
import SignaturePad from '../../components/factures/SignaturePad';
import { formatCurrency } from '../../utils/calculations';
import { generateInvoicePDF } from '../../utils/pdfGenerator';
import * as settingsService from '../../services/settingsService';
import { useUI } from '../../contexts/UIContext';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const NAVY = '#0A0F2C';
const GOLD = '#F0B429';

const STATUT_CONFIG = {
  EN_ATTENTE: { label: 'En attente', color: '#D97706', bg: 'rgba(217,119,6,0.15)' },
  PAYEE: { label: 'Payée', color: '#059669', bg: 'rgba(5,150,105,0.15)' },
  REJETEE: { label: 'Rejetée', color: '#dc2626', bg: 'rgba(220,38,38,0.15)' },
};

function getInitials(nom) {
  if (!nom) return '?';
  const parts = nom.trim().split(' ');
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return nom.slice(0, 2).toUpperCase();
}

function ClientInfoField({ icon: Icon, label, value }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.5,
        p: 2,
        borderRadius: '12px',
        backgroundColor: 'rgba(10,15,44,0.025)',
        border: '1px solid rgba(10,15,44,0.06)',
        minHeight: 72,
      }}
    >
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
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: 0.6,
            textTransform: 'uppercase',
            color: '#8A94A6',
            mb: 0.4,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontSize: '0.9rem',
            fontWeight: 500,
            color: value ? NAVY : '#B0B7C3',
            wordBreak: 'break-word',
          }}
        >
          {value || 'Non renseigné'}
        </Typography>
      </Box>
    </Box>
  );
}

function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, userRole } = useAuth();
  const { categories } = useArticles();
  const { notify } = useUI();
  const [facture, setFacture] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const f = await factureService.getFactureById(id);
        if (cancelled) return;
        if (!f) {
          setError('Facture introuvable');
          setFacture(null);
          return;
        }
        const isOwner = f.created_by === currentUser?.uid;
        const isAdmin = userRole === 'admin';
        if (!isOwner && !isAdmin) {
          setError('Accès non autorisé');
          setFacture(null);
          return;
        }
        setFacture(f);
        if (f.client_id) {
          const clientData = await clientService.getClientById(f.client_id);
          if (!cancelled) setClient(clientData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Erreur lors du chargement');
          setFacture(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [id, currentUser?.uid]);

  const formatDate = (timestamp) => {
    if (!timestamp) return '—';
    try {
      const d = typeof timestamp === 'number' ? new Date(timestamp) : timestamp;
      return format(d, 'dd MMMM yyyy', { locale: fr });
    } catch {
      return '—';
    }
  };

  const handleDownloadPdf = async () => {
    if (!facture || facture.statut === 'REJETEE') return;
    setPdfLoading(true);
    try {
      const settings = await settingsService.getSettings();
      await generateInvoicePDF(facture, client ?? {}, facture.articles ?? [], {
        settings,
        client: client ?? {},
        signatureDataUrl: facture.signature_data,
      });
      notify({ message: 'PDF téléchargé', severity: 'success' });
    } catch (err) {
      notify({ message: err?.message || 'Erreur génération PDF', severity: 'error' });
    } finally {
      setPdfLoading(false);
    }
  };

  const handleSaveSignature = async (dataUrl) => {
    try {
      const updated = await factureService.saveSignature(facture.id, dataUrl);
      setFacture(updated);
      notify({ message: 'Signature électronique enregistrée', severity: 'success' });
    } catch (err) {
      notify({ message: err?.message || 'Erreur signature', severity: 'error' });
    }
  };

  const handleSendEmail = async () => {
    if (!facture?.id || facture.statut !== 'PAYEE') return;
    setEmailLoading(true);
    try {
      const updated = await factureService.sendFactureByEmail(facture.id);
      setFacture(updated);
      notify({ message: `Facture envoyée à ${updated.email_sent_to}`, severity: 'success' });
    } catch (err) {
      notify({ message: err?.message || 'Erreur envoi email', severity: 'error' });
    } finally {
      setEmailLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!facture) return;
    try {
      await factureService.deleteFacture(facture.id);
      setSnackbar({ open: true, message: `Facture ${facture.numero} supprimée`, severity: 'success' });
      setDeleteDialogOpen(false);
      setTimeout(() => navigate('/factures'), 800);
    } catch (err) {
      setSnackbar({ open: true, message: err?.message || 'Erreur lors de la suppression', severity: 'error' });
    }
  };

  const canEdit = facture?.statut === 'EN_ATTENTE';
  const canSendEmail = facture?.statut === 'PAYEE' && Boolean(client?.email?.trim());

  if (loading) {
    return (
      <Box>
        <Skeleton variant="rectangular" height={48} sx={{ mb: 2, borderRadius: '10px' }} />
        <Skeleton variant="rectangular" height={300} sx={{ borderRadius: '16px' }} />
      </Box>
    );
  }

  if (error || !facture) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/factures')}
          sx={{ mb: 2, color: NAVY }}
        >
          Retour
        </Button>
        <Alert severity="error" sx={{ borderRadius: '10px' }}>
          {error || 'Facture introuvable'}
        </Alert>
      </Box>
    );
  }

  const statutCfg = STATUT_CONFIG[facture.statut] ?? STATUT_CONFIG.EN_ATTENTE;
  const devise = facture.devise || 'MAD';
  const fmt = (amount) => fmt(amount, devise);

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/factures')}
        sx={{
          mb: 2,
          color: NAVY,
          fontWeight: 600,
          '&:hover': { color: GOLD },
        }}
      >
        Retour à la liste
      </Button>

      <Box
        sx={{
          background: `linear-gradient(135deg, ${NAVY} 0%, #141c3f 100%)`,
          borderRadius: '16px',
          px: 4, py: 3,
          mb: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
          boxShadow: '0 8px 32px rgba(10,15,44,0.18)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            width: 48, height: 48, borderRadius: '12px',
            background: `linear-gradient(135deg, ${GOLD} 0%, #FFD95A 100%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ReceiptLongIcon sx={{ color: NAVY, fontSize: 24 }} />
          </Box>
          <Box>
            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.4rem' }}>
              {facture.numero}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
              {formatDate(facture.date_creation)}
            </Typography>
          </Box>
          <Chip
            label={statutCfg.label}
            sx={{
              backgroundColor: statutCfg.bg,
              color: statutCfg.color,
              fontWeight: 600,
            }}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<PictureAsPdfIcon />}
            onClick={handleDownloadPdf}
            disabled={pdfLoading || facture.statut === 'REJETEE'}
            sx={{
              borderColor: GOLD,
              color: GOLD,
              '&:hover': { borderColor: GOLD, backgroundColor: 'rgba(240,180,41,0.1)' },
            }}
          >
            {pdfLoading ? 'Génération…' : 'Télécharger PDF'}
          </Button>
          {canSendEmail && (
            <Button
              variant="outlined"
              startIcon={<EmailOutlinedIcon />}
              onClick={handleSendEmail}
              disabled={emailLoading}
              sx={{
                borderColor: 'rgba(255,255,255,0.4)',
                color: '#fff',
                '&:hover': { borderColor: GOLD, backgroundColor: 'rgba(240,180,41,0.1)' },
              }}
            >
              {emailLoading ? 'Envoi…' : 'Envoyer par email'}
            </Button>
          )}
          {canEdit && (
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              onClick={() => navigate(`/factures/${id}/modifier`)}
              sx={{
                backgroundColor: GOLD,
                color: NAVY,
                '&:hover': { backgroundColor: '#FFD95A' },
              }}
            >
              Modifier
            </Button>
          )}
          <Button
            variant="outlined"
            startIcon={<DeleteIcon />}
            onClick={() => setDeleteDialogOpen(true)}
            sx={{
              borderColor: '#dc2626',
              color: '#dc2626',
              '&:hover': { borderColor: '#b91c1c', backgroundColor: 'rgba(220,38,38,0.08)' },
            }}
          >
            Supprimer
          </Button>
        </Box>
      </Box>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
        <Box sx={{
          background: `linear-gradient(135deg, ${NAVY} 0%, #141c3f 100%)`,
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
              « {facture?.numero} »
            </Box>
            {' '}? Cette action est irréversible.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} sx={{ color: '#8A94A6', fontWeight: 600, borderRadius: '8px' }}>
            Annuler
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            sx={{
              backgroundColor: '#e53e3e',
              fontWeight: 700, borderRadius: '8px',
              '&:hover': { backgroundColor: '#c53030' },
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
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.08)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              background: `linear-gradient(135deg, ${NAVY} 0%, #1a2750 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PersonIcon sx={{ color: GOLD, fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1.05rem' }}>
            Informations client
          </Typography>
        </Box>

        {client ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              alignItems: { xs: 'stretch', md: 'flex-start' },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                minWidth: { md: 240 },
                p: 2.5,
                borderRadius: '14px',
                background: `linear-gradient(135deg, rgba(10,15,44,0.03) 0%, rgba(240,180,41,0.06) 100%)`,
                border: '1px solid rgba(10,15,44,0.06)',
              }}
            >
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  background: `linear-gradient(135deg, ${NAVY} 0%, #1a2750 100%)`,
                  fontSize: '1rem',
                  fontWeight: 700,
                  border: `2px solid rgba(240,180,41,0.35)`,
                  color: GOLD,
                }}
              >
                {getInitials(client.nom)}
              </Avatar>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: NAVY, lineHeight: 1.3 }}>
                  {client.nom}
                </Typography>
                <Chip
                  label="Client facturé"
                  size="small"
                  sx={{
                    mt: 0.75,
                    height: 22,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    backgroundColor: 'rgba(240,180,41,0.15)',
                    color: '#92680A',
                  }}
                />
              </Box>
            </Box>

            <Divider
              orientation="vertical"
              flexItem
              sx={{ display: { xs: 'none', md: 'block' }, borderColor: 'rgba(10,15,44,0.08)' }}
            />

            <Box
              sx={{
                flex: 1,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2,
              }}
            >
              <ClientInfoField
                icon={EmailOutlinedIcon}
                label="Email"
                value={client.email}
              />
              <ClientInfoField
                icon={PhoneOutlinedIcon}
                label="Téléphone"
                value={client.tel}
              />
              <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
                <ClientInfoField
                  icon={LocationOnOutlinedIcon}
                  label="Adresse"
                  value={client.adresse}
                />
              </Box>
            </Box>
          </Box>
        ) : (
          <Alert severity="warning" sx={{ borderRadius: '12px' }}>
            Client introuvable ou supprimé.
          </Alert>
        )}
        {facture.email_sent_at && (
          <Typography sx={{ mt: 2, fontSize: '0.82rem', color: '#059669' }}>
            Dernier envoi email : {formatDate(facture.email_sent_at)} → {facture.email_sent_to}
          </Typography>
        )}
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.08)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
          mb: 3,
        }}
      >
        <Typography sx={{ fontWeight: 700, color: NAVY, mb: 2 }}>Articles</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: 'rgba(10,15,44,0.04)' }}>
                <TableCell sx={{ fontWeight: 600 }}>Désignation</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="right">Qté</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="right">Prix unit.</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="right">Remise</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="right">Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(facture.articles || []).map((a, i) => (
                <TableRow key={i}>
                  <TableCell>{a.designation ?? '—'}</TableCell>
                  <TableCell align="right">{a.qte}</TableCell>
                  <TableCell align="right">{fmt(a.prix_unitaire)}</TableCell>
                  <TableCell align="right">{a.remise ? `${a.remise}%` : '0%'}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {fmt(a.total_ligne ?? a.qte * a.prix_unitaire * (1 - (a.remise || 0) / 100))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid rgba(10,15,44,0.08)' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
            <Typography>Total HT : {fmt(facture.total_ht)}</Typography>
            <Typography>TVA : {fmt(facture.tva)}</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: GOLD }}>
              Total TTC : {fmt(facture.total_ttc)}
            </Typography>
            {facture.taux_change && devise !== 'MAD' && (
              <Typography sx={{ fontSize: '0.82rem', color: '#6B7280' }}>
                Taux indicatif : 1 {devise} = {facture.taux_change} MAD
                {facture.total_ttc
                  ? ` (≈ ${formatCurrency(facture.total_ttc * facture.taux_change, 'MAD')})`
                  : ''}
              </Typography>
            )}
          </Box>
        </Box>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.08)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              background: `linear-gradient(135deg, ${NAVY} 0%, #1a2750 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <DrawIcon sx={{ color: GOLD, fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: '1.05rem' }}>
            Signature électronique
          </Typography>
        </Box>

        {facture.signature_data ? (
          <Box>
            <Box
              component="img"
              src={facture.signature_data}
              alt="Signature"
              sx={{
                maxWidth: 280,
                maxHeight: 100,
                border: '1px solid rgba(10,15,44,0.12)',
                borderRadius: '10px',
                bgcolor: '#fff',
                p: 1,
              }}
            />
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography sx={{ fontSize: '0.875rem', color: '#059669', fontWeight: 600 }}>
                Signé électroniquement le {formatDate(facture.signed_at)}
              </Typography>
              {facture.signed_by_name && (
                <Typography sx={{ fontSize: '0.82rem', color: '#6B7280' }}>
                  Signataire : {facture.signed_by_name}
                </Typography>
              )}
              {facture.signature_hash && (
                <Typography
                  sx={{
                    fontSize: '0.72rem',
                    color: '#8A94A6',
                    fontFamily: 'monospace',
                    wordBreak: 'break-all',
                  }}
                >
                  Empreinte SHA-256 : {facture.signature_hash}
                </Typography>
              )}
            </Box>
          </Box>
        ) : canEdit ? (
          <SignaturePad onSave={handleSaveSignature} disabled={!canEdit} />
        ) : (
          <Typography sx={{ fontSize: '0.875rem', color: '#8A94A6' }}>
            Aucune signature enregistrée.
          </Typography>
        )}
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: '16px',
          border: '1px solid rgba(10,15,44,0.08)',
          boxShadow: '0 4px 24px rgba(10,15,44,0.06)',
        }}
      >
        <Typography sx={{ fontWeight: 700, color: NAVY, mb: 2 }}>Suivi du paiement</Typography>
        <PaymentForm
          facture={facture}
          userRole={userRole || 'user'}
          onSuccess={(payload) => setFacture((prev) => (prev ? { ...prev, ...payload } : null))}
        />
      </Paper>
    </Box>
  );
}

export default InvoiceDetail;
