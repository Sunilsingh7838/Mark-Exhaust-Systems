import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import BuildIcon from '@mui/icons-material/Build';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SettingsInputComponentIcon from '@mui/icons-material/SettingsInputComponent';
import SensorsIcon from '@mui/icons-material/Sensors';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import BoltIcon from '@mui/icons-material/Bolt';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SettingsIcon from '@mui/icons-material/Settings';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LogoutIcon from '@mui/icons-material/Logout';
import logoUrl from '../../assets/mark-exhaust-logo.svg';
import { NAVIGATION_ITEMS } from '../../data/dashboardData';

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 72;

const NAV_ICONS = {
  dashboard: <DashboardIcon fontSize="small" />,
  production: <PrecisionManufacturingIcon fontSize="small" />,
  'live-data': <SensorsIcon fontSize="small" />,
  maintenance: <BuildIcon fontSize="small" />,
  quality: <VerifiedUserIcon fontSize="small" />,
  'machine-status': <SettingsInputComponentIcon fontSize="small" />,
  inventory: <Inventory2Icon fontSize="small" />,
  energy: <BoltIcon fontSize="small" />,
  reports: <AssessmentIcon fontSize="small" />,
  settings: <SettingsIcon fontSize="small" />,
};

function formatLiveDate(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-GB', { month: 'short' });
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function formatLiveTime(date) {
  return date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export default function AppShell({ activePage, onSelectPage, onLogout, children }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentDrawerWidth = isMobile
    ? DRAWER_WIDTH
    : sidebarCollapsed
      ? COLLAPSED_WIDTH
      : DRAWER_WIDTH;

  const handleNavClick = (id) => {
    onSelectPage(id);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#07172e',
        borderRight: '1px solid rgba(56, 189, 248, 0.14)',
      }}
    >
      {/* Top of Sidebar: Toggle button placed cleanly above the navigation tabs */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: !isMobile && sidebarCollapsed ? 'center' : 'space-between',
          px: !isMobile && sidebarCollapsed ? 1 : 2,
          py: 1.25,
          minHeight: 54,
        }}
      >
        {(isMobile || !sidebarCollapsed) && (
          <Typography
            variant="overline"
            sx={{
              color: '#94a3b8',
              fontWeight: 700,
              letterSpacing: '0.08em',
              fontSize: '0.72rem',
            }}
          >
            Navigation
          </Typography>
        )}

        <Tooltip
          title={
            isMobile
              ? 'Close menu'
              : sidebarCollapsed
                ? 'Expand sidebar'
                : 'Collapse sidebar'
          }
          placement="right"
        >
          <IconButton
            onClick={() =>
              isMobile ? setMobileOpen(false) : setSidebarCollapsed((prev) => !prev)
            }
            size="small"
            aria-label="Toggle navigation sidebar"
            sx={{
              color: '#cbd5e1',
              bgcolor: 'rgba(14, 165, 233, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.22)',
              borderRadius: 1.5,
              '&:hover': {
                bgcolor: 'rgba(14, 165, 233, 0.24)',
                color: '#ffffff',
              },
            }}
          >
            {!isMobile && sidebarCollapsed ? (
              <MenuIcon fontSize="small" />
            ) : (
              <MenuOpenIcon fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      <Divider sx={{ borderColor: 'rgba(148, 163, 184, 0.12)' }} />

      {/* Sidebar Navigation Tabs */}
      <List sx={{ px: 1.25, py: 1.5, flexGrow: 1, overflowY: 'auto' }}>
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          const button = (
            <ListItemButton
              key={item.id}
              selected={isActive}
              onClick={() => handleNavClick(item.id)}
              sx={{
                borderRadius: 2,
                mb: 0.6,
                minHeight: 44,
                justifyContent: !isMobile && sidebarCollapsed ? 'center' : 'flex-start',
                px: !isMobile && sidebarCollapsed ? 1.5 : 1.75,
                color: isActive ? '#ffffff' : '#cbd5e1',
                transition: 'all 0.2s ease',
                '&.Mui-selected': {
                  background: 'linear-gradient(90deg, #0284c7 0%, #0ea5e9 100%)',
                  color: '#ffffff',
                  boxShadow: '0 6px 16px rgba(14, 165, 233, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(90deg, #0369a1 0%, #0284c7 100%)',
                  },
                },
                '&:hover': {
                  bgcolor: 'rgba(56, 189, 248, 0.1)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: !isMobile && sidebarCollapsed ? 0 : 34,
                  color: isActive ? '#ffffff' : '#94a3b8',
                  justifyContent: 'center',
                }}
              >
                {NAV_ICONS[item.id]}
              </ListItemIcon>
              {(isMobile || !sidebarCollapsed) && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.88rem',
                    fontWeight: isActive ? 700 : 500,
                    noWrap: true,
                  }}
                />
              )}
            </ListItemButton>
          );

          return !isMobile && sidebarCollapsed ? (
            <Tooltip key={item.id} title={item.label} placement="right">
              {button}
            </Tooltip>
          ) : (
            button
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(148, 163, 184, 0.12)' }} />

      {/* Bottom Plant Connection Status */}
      <Box
        sx={{
          p: 1.75,
          display: 'flex',
          alignItems: 'center',
          justifyContent: !isMobile && sidebarCollapsed ? 'center' : 'flex-start',
          gap: 1.2,
        }}
      >
        <Box
          className="live-indicator-dot"
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            bgcolor: '#10b981',
            flexShrink: 0,
          }}
        />
        {(isMobile || !sidebarCollapsed) && (
          <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 500 }}>
            Plant 01 • Connected
          </Typography>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Header Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
          bgcolor: '#061529',
          borderBottom: '1px solid rgba(56, 189, 248, 0.18)',
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 64, sm: 70 },
            px: { xs: 1.5, sm: 2.5 },
            display: 'flex',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          {/* Left: Mobile Drawer Button (only on mobile) + Brand Logo & Company Name */}
          <Stack direction="row" alignItems="center" spacing={{ xs: 1.25, sm: 2 }} sx={{ minWidth: 0 }}>
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open navigation drawer"
                edge="start"
                onClick={() => setMobileOpen((prev) => !prev)}
                sx={{
                  bgcolor: 'rgba(14, 165, 233, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  borderRadius: 1.5,
                }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
            )}

            <Box
              component="img"
              src={logoUrl}
              alt="Mark Exhaust Systems Ltd."
              sx={{
                height: { xs: 36, sm: 44 },
                width: 'auto',
                borderRadius: 1,
                flexShrink: 0,
              }}
            />

            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h6"
                noWrap
                sx={{
                  fontSize: { xs: '0.98rem', sm: '1.2rem', md: '1.3rem' },
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.2,
                }}
              >
                Mark Exhaust Systems Ltd.
              </Typography>
              <Typography
                variant="caption"
                noWrap
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  color: '#94a3b8',
                  fontSize: '0.76rem',
                  letterSpacing: '0.02em',
                }}
              >
                Production &nbsp;|&nbsp; Maintenance &nbsp;|&nbsp; Quality &nbsp;|&nbsp; OEE
              </Typography>
            </Box>
          </Stack>

          {/* Right: Live Date, Live Clock, Live Status Pill, Logout */}
          <Stack direction="row" alignItems="center" spacing={{ xs: 0.75, sm: 1.25 }}>
            <Chip
              icon={<CalendarTodayIcon sx={{ fontSize: '14px !important', color: '#38bdf8 !important' }} />}
              label={formatLiveDate(now)}
              size="small"
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                bgcolor: 'rgba(15, 39, 71, 0.85)',
                color: '#f1f5f9',
                fontWeight: 600,
                border: '1px solid rgba(56, 189, 248, 0.22)',
                height: 32,
              }}
            />

            <Chip
              icon={<AccessTimeIcon sx={{ fontSize: '15px !important', color: '#38bdf8 !important' }} />}
              label={formatLiveTime(now)}
              size="small"
              sx={{
                bgcolor: 'rgba(15, 39, 71, 0.85)',
                color: '#f1f5f9',
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                border: '1px solid rgba(56, 189, 248, 0.22)',
                height: 32,
                '& .MuiChip-label': {
                  px: { xs: 1, sm: 1.25 },
                  fontSize: { xs: '0.75rem', sm: '0.8rem' },
                },
              }}
            />

            <Chip
              icon={
                <Box
                  className="live-indicator-dot"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: '#10b981',
                    ml: 1,
                  }}
                />
              }
              label="Live"
              size="small"
              sx={{
                display: { xs: 'none', md: 'inline-flex' },
                bgcolor: 'rgba(16, 185, 129, 0.14)',
                color: '#34d399',
                fontWeight: 700,
                border: '1px solid rgba(16, 185, 129, 0.35)',
                height: 32,
              }}
            />

            <Tooltip title="Sign out">
              <IconButton
                onClick={onLogout}
                size="small"
                aria-label="Sign out"
                sx={{
                  color: '#cbd5e1',
                  bgcolor: 'rgba(15, 39, 71, 0.85)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: 1.5,
                  p: 0.85,
                  '&:hover': {
                    bgcolor: 'rgba(239, 68, 68, 0.18)',
                    borderColor: 'rgba(239, 68, 68, 0.45)',
                    color: '#fca5a5',
                  },
                }}
              >
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Main Layout Container below AppBar */}
      <Box sx={{ display: 'flex', flexGrow: 1, pt: { xs: '64px', sm: '70px' } }}>
        {/* Navigation Sidebar */}
        <Box
          component="nav"
          sx={{
            width: { md: currentDrawerWidth },
            flexShrink: { md: 0 },
            transition: 'width 0.22s ease',
          }}
        >
          {isMobile ? (
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={() => setMobileOpen(false)}
              ModalProps={{ keepMounted: true }}
              sx={{
                '& .MuiDrawer-paper': {
                  width: DRAWER_WIDTH,
                  boxSizing: 'border-box',
                  top: 64,
                  height: 'calc(100% - 64px)',
                  bgcolor: '#07172e',
                },
              }}
            >
              {drawerContent}
            </Drawer>
          ) : (
            <Drawer
              variant="permanent"
              open
              sx={{
                '& .MuiDrawer-paper': {
                  width: currentDrawerWidth,
                  boxSizing: 'border-box',
                  top: 70,
                  height: 'calc(100% - 70px)',
                  overflowX: 'hidden',
                  transition: 'width 0.22s ease',
                  bgcolor: '#07172e',
                },
              }}
            >
              {drawerContent}
            </Drawer>
          )}
        </Box>

        {/* Main Content Viewport */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: { xs: '100%', md: `calc(100% - ${currentDrawerWidth}px)` },
            p: { xs: 1.5, sm: 2.25, md: 2.5 },
            transition: 'width 0.22s ease',
            overflowX: 'hidden',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
