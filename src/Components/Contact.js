import React from 'react';
import { Box, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { useTranslation } from 'react-i18next';

const ContactTile = ({ Icon, label, value, href, actionLabel }) => (
  <Box
    component={href ? 'div' : 'address'}
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 1.5,
      minWidth: 0,
      p: 2,
      border: '1px solid',
      borderColor: 'divider',
      borderRadius: 2,
      backgroundColor: 'background.default',
      color: 'text.primary',
      fontStyle: 'normal',
      textDecoration: 'none',
      userSelect: 'text',
      WebkitUserSelect: 'text',
      transition: 'border-color 180ms ease',
      '&:hover': href ? { borderColor: 'primary.main' } : undefined,
      '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
    }}
  >
    <Box
      sx={{
        display: 'grid',
        placeItems: 'center',
        width: 42,
        height: 42,
        flexShrink: 0,
        borderRadius: 1.5,
        color: 'primary.light',
        backgroundColor: 'rgba(57, 120, 212, 0.12)',
      }}
    >
      <Icon aria-hidden="true" fontSize="small" />
    </Box>
    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
      <Typography variant="caption" component="div" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        component="div"
        sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}
      >
        {value}
      </Typography>
    </Box>
    {href && (
      <Box
        component="a"
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        aria-label={actionLabel}
        title={actionLabel}
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: 36,
          height: 36,
          flexShrink: 0,
          borderRadius: 1,
          color: 'text.secondary',
          '&:hover': { color: 'primary.light', backgroundColor: 'rgba(57, 120, 212, 0.12)' },
          '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
        }}
      >
        <ArrowOutwardIcon aria-hidden="true" fontSize="small" />
      </Box>
    )}
  </Box>
);

const Contact = () => {
  const { t } = useTranslation();

  const contactDetails = [
    { Icon: EmailIcon, label: t('email'), value: 'holmmatej@gmail.com', href: 'mailto:holmmatej@gmail.com' },
    { Icon: PhoneIcon, label: t('phone'), value: '+420 608 611 199', href: 'tel:+420608611199' },
    {
      Icon: LinkedInIcon,
      label: 'LinkedIn',
      value: 'linkedin.com/in/matěj-holman-b978b2344',
      href: 'https://www.linkedin.com/in/mat%C4%9Bj-holman-b978b2344',
    },
    { Icon: GitHubIcon, label: 'GitHub', value: 'github.com/Namloh', href: 'https://github.com/Namloh' },
  ];

  return (
    <Box
      id="contact"
      component="footer"
      sx={{
        backgroundColor: 'background.paper',
        mt: 8,
        px: { xs: 2.5, sm: 4 },
        py: { xs: 6, sm: 8 },
        borderTop: '1px solid',
        borderColor: 'divider',
        width: '100%',
      }}
    >
      <Box sx={{ maxWidth: 880, mx: 'auto' }}>
        <Typography variant="h3" component="h2" color="text.primary" sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }}>
          {t('contactMe')}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 560 }}>
          {t('contactIntro')}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 2, color: 'text.secondary' }}>
          <LocationOnIcon aria-hidden="true" fontSize="small" sx={{ color: 'primary.light' }} />
          <Typography variant="body2">{t('locationValue')}</Typography>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.5,
            mt: 4,
          }}
        >
          {contactDetails.map((detail) => (
            <ContactTile
              key={detail.label}
              {...detail}
              actionLabel={t('openLink', { label: detail.label })}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;
