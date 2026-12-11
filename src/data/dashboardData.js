export const NAVIGATION_ITEMS = [
  { id: 'live-data', label: 'Live Data' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'production', label: 'Production' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'quality', label: 'Quality' },
  { id: 'machine-status', label: 'Machine Status' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'energy', label: 'Energy' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
];

export const KPI_CARDS_DATA = [
  // Row 1 (4 cards)
  {
    id: 'today-target',
    title: 'Today Target',
    value: '4,800',
    subtitle: 'Daily plan',
    gradient: 'linear-gradient(135deg, #109b52 0%, #0b7a40 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'target',
  },
  {
    id: 'actual-prod',
    title: 'Actual Prod',
    value: '4,632',
    subtitle: '96.5% of target',
    gradient: 'linear-gradient(135deg, #0b74ce 0%, #08569c 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'inventory',
  },
  {
    id: 'ok-qty',
    title: 'OK Qty',
    value: '4,540',
    subtitle: 'Good parts',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'check',
  },
  {
    id: 'reject-qty',
    title: 'Reject Qty',
    value: '92',
    subtitle: '2.0% of actual',
    gradient: 'linear-gradient(135deg, #e12d39 0%, #b91c1c 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'close',
  },
  // Row 2 (4 cards)
  {
    id: 'rejection-pct',
    title: 'Rejection %',
    value: '1.98%',
    subtitle: 'Below 2.5% limit',
    gradient: 'linear-gradient(135deg, #e08200 0%, #b46500 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'percent',
  },
  {
    id: 'oee',
    title: 'OEE',
    value: '85.2%',
    subtitle: 'Plant average',
    gradient: 'linear-gradient(135deg, #6d35de 0%, #5222b5 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'oee',
  },
  {
    id: 'running',
    title: 'Running',
    value: '12',
    subtitle: 'Of 13 machines',
    gradient: 'linear-gradient(135deg, #0b74ce 0%, #08569c 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'factory',
  },
  {
    id: 'breakdown',
    title: 'Breakdown',
    value: '1',
    subtitle: 'Needs attention',
    gradient: 'linear-gradient(135deg, #e12d39 0%, #b91c1c 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'warning',
  },
];

export const HOURLY_PRODUCTION_DATA = [
  { slot: '08-09', actual: 790, target: 800, cumulative: 790 },
  { slot: '09-10', actual: 785, target: 800, cumulative: 1575 },
  { slot: '10-11', actual: 795, target: 800, cumulative: 2370 },
  { slot: '11-12', actual: 782, target: 800, cumulative: 3152 },
  { slot: '12-13', actual: 790, target: 800, cumulative: 3942 },
  { slot: '13-14', actual: 690, target: 800, cumulative: 4632 },
];

export const OEE_BREAKDOWN_DATA = {
  overall: 85.2,
  availability: 92.0,
  performance: 90.8,
  quality: 98.0,
};

export const MACHINE_STATUS_DATA = [
  { label: 'Running', count: 12, color: '#10b981' },
  { label: 'Idle', count: 0, color: '#f59e0b' },
  { label: 'Breakdown', count: 1, color: '#ef4444' },
];

export const SHIFT_SUMMARY_DATA = [
  {
    shift: 'A (06:00 - 14:00)',
    target: '2,400',
    actual: '2,332',
    okQty: '2,285',
    rejectQty: '47',
    rejectionPct: '2.01%',
    oeePct: '84.9%',
  },
  {
    shift: 'B (14:00 - 22:00)',
    target: '2,400',
    actual: '2,300',
    okQty: '2,255',
    rejectQty: '45',
    rejectionPct: '1.96%',
    oeePct: '85.5%',
  },
  {
    shift: 'C (22:00 - 06:00)',
    target: '—',
    actual: '—',
    okQty: '—',
    rejectQty: '—',
    rejectionPct: '—',
    oeePct: '—',
  },
];

export const SHIFT_TOTAL_ROW = {
  shift: 'Total',
  target: '4,800',
  actual: '4,632',
  okQty: '4,540',
  rejectQty: '92',
  rejectionPct: '1.98%',
  oeePct: '85.2%',
};

export const DOWNTIME_ANALYSIS_DATA = [
  { reason: 'Machine fault', minutes: 20, color: '#ef4444' },
  { reason: 'Setup / Changeover', minutes: 15, color: '#3b82f6' },
  { reason: 'Material waiting', minutes: 10, color: '#f59e0b' },
  { reason: 'Tool change', minutes: 6, color: '#8b5cf6' },
  { reason: 'Others', minutes: 5, color: '#94a3b8' },
];

export const TOP_REJECTION_REASONS = [
  { reason: 'Weld defect', percentage: 39.1, count: 36, color: '#ef4444' },
  { reason: 'Dim. out of spec', percentage: 26.1, count: 24, color: '#f97316' },
  { reason: 'Surface defect', percentage: 19.6, count: 18, color: '#eab308' },
  { reason: 'Leakage fail', percentage: 9.8, count: 9, color: '#38bdf8' },
  { reason: 'Others', percentage: 5.4, count: 5, color: '#94a3b8' },
];

export const PRODUCTION_LINE_DATA = [
  { date: '04-Dec', shift: 'A', line: 'Weld-01', partNo: 'P-101', target: 800, actual: 782, okQty: 775, rejectQty: 7 },
  { date: '04-Dec', shift: 'A', line: 'Weld-02', partNo: 'P-102', target: 800, actual: 795, okQty: 791, rejectQty: 4 },
  { date: '04-Dec', shift: 'A', line: 'Weld-03', partNo: 'P-103', target: 800, actual: 806, okQty: 800, rejectQty: 6 },
];

export const MACHINE_DETAILS_DATA = [
  { machine: 'Weld-01', status: 'Running', runTime: 420, idleTime: 20, breakdownTime: 0 },
  { machine: 'Weld-02', status: 'Running', runTime: 425, idleTime: 15, breakdownTime: 0 },
  { machine: 'Weld-03', status: 'Breakdown', runTime: 380, idleTime: 0, breakdownTime: 42 },
];

export const LIVE_DATA_CARDS = [
  { id: 'machine-status', title: 'Machine Status', value: 'RUNNING', icon: 'settings', color: '#34d399' },
  { id: 'production-count', title: 'Production Count', value: '1,245', unit: 'pcs', icon: 'production', color: '#22d3ee' },
  { id: 'cycle-time', title: 'Cycle Time', value: '50.0', unit: 'sec', icon: 'cycle', color: '#38bdf8' },
  { id: 'current', title: 'Current', value: '168.5', unit: 'A', icon: 'current', color: '#60a5fa' },
  { id: 'voltage', title: 'Voltage', value: '415.0', unit: 'V', icon: 'voltage', color: '#f59e0b' },
];

export const LIVE_MACHINE_INFO_CARDS = [
  { id: 'plant-name', title: 'Plant Name', value: 'Plant 01', icon: 'plant', color: '#34d399' },
  { id: 'machine-name', title: 'Machine Name', value: 'MIG Welding Robot', icon: 'machine', color: '#22d3ee' },
  { id: 'machine-id', title: 'Machine ID', value: 'MR-001', icon: 'machineId', color: '#22d3ee' },
];

export const LIVE_PRODUCTION_LOG = [
  { time: '08:00', status: 'Running', count: 120, cycleTime: '50.2', downTime: '00:00:00', current: '167.8', voltage: '414.9' },
  { time: '09:00', status: 'Running', count: 125, cycleTime: '50.1', downTime: '00:00:00', current: '168.4', voltage: '415.2' },
  { time: '10:00', status: 'Running', count: 123, cycleTime: '50.0', downTime: '00:00:00', current: '168.1', voltage: '415.0' },
  { time: '11:00', status: 'Running', count: 124, cycleTime: '49.9', downTime: '00:00:00', current: '168.7', voltage: '415.1' },
  { time: '12:00', status: 'Stop', count: 0, cycleTime: '—', downTime: '00:30:00', current: '—', voltage: '—' },
  { time: '13:00', status: 'Running', count: 118, cycleTime: '50.3', downTime: '00:00:00', current: '167.6', voltage: '414.8' },
  { time: '14:00', status: 'Running', count: 122, cycleTime: '50.1', downTime: '00:00:00', current: '168.3', voltage: '415.0' },
  { time: '15:00', status: 'Running', count: 119, cycleTime: '50.0', downTime: '00:00:00', current: '168.5', voltage: '415.0' },
];

export const QUALITY_DETAILS_DATA = [
  { date: '04-Dec', line: 'Weld-01', partNo: 'P-101', defectType: 'Weld defect', rejectQty: 36, rejectionPct: '4.60%' },
  { date: '04-Dec', line: 'Weld-02', partNo: 'P-101', defectType: 'Dim. out of tolerance', rejectQty: 24, rejectionPct: '3.02%' },
  { date: '04-Dec', line: 'Weld-03', partNo: 'P-103', defectType: 'Surface defect', rejectQty: 18, rejectionPct: '2.20%' },
];

export const QUALITY_PPM_KPI = {
  id: 'quality-ppm',
  title: 'PPM',
  value: '19,800',
  subtitle: 'Parts per million',
  gradient: 'linear-gradient(135deg, #6d35de 0%, #5222b5 100%)',
  iconBg: 'rgba(255, 255, 255, 0.16)',
  iconType: 'oee',
};

export const MAINTENANCE_KPIS = [
  {
    id: 'pm-due',
    title: 'PM Due',
    value: '5',
    subtitle: 'Scheduled maintenance',
    gradient: 'linear-gradient(135deg, #0b74ce 0%, #08569c 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'target',
  },
  {
    id: 'pm-completed',
    title: 'PM Completed',
    value: '3',
    subtitle: 'Completed this period',
    gradient: 'linear-gradient(135deg, #109b52 0%, #0b7a40 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'check',
  },
  {
    id: 'pending-jobs',
    title: 'Pending Jobs',
    value: '2',
    subtitle: 'In progress or pending',
    gradient: 'linear-gradient(135deg, #e08200 0%, #b46500 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'percent',
  },
  {
    id: 'maintenance-breakdown',
    title: 'Breakdown',
    value: '1',
    subtitle: 'Needs attention',
    gradient: 'linear-gradient(135deg, #e12d39 0%, #b91c1c 100%)',
    iconBg: 'rgba(255, 255, 255, 0.16)',
    iconType: 'warning',
  },
];

export const MAINTENANCE_JOBS_DATA = [
  { machine: 'Weld-05', pmType: 'PM', status: 'Completed', startTime: '09:00', endTime: '09:45', duration: 45 },
  { machine: 'Weld-03', pmType: 'BD', status: 'In Progress', startTime: '13:30', endTime: '—', duration: '—' },
  { machine: 'Weld-02', pmType: 'PM', status: 'Pending', startTime: '—', endTime: '—', duration: '—' },
];

export const MAINTENANCE_WEEKLY_DATA = [
  { week: 'Wk-1', plan: 5, completed: 4 },
  { week: 'Wk-2', plan: 5, completed: 5 },
  { week: 'Wk-3', plan: 4, completed: 3 },
  { week: 'Wk-4', plan: 5, completed: 3 },
];

export const dashboardApi = {
  async getSummary() {
    return Promise.resolve({
      kpis: KPI_CARDS_DATA,
      hourly: HOURLY_PRODUCTION_DATA,
      oee: OEE_BREAKDOWN_DATA,
      machines: MACHINE_STATUS_DATA,
      shifts: SHIFT_SUMMARY_DATA,
      shiftTotal: SHIFT_TOTAL_ROW,
      downtime: DOWNTIME_ANALYSIS_DATA,
      rejections: TOP_REJECTION_REASONS,
      productionLines: PRODUCTION_LINE_DATA,
      machineDetails: MACHINE_DETAILS_DATA,
      qualityDetails: QUALITY_DETAILS_DATA,
      qualityPpmKpi: QUALITY_PPM_KPI,
      maintenanceKpis: MAINTENANCE_KPIS,
      maintenanceJobs: MAINTENANCE_JOBS_DATA,
      maintenanceWeekly: MAINTENANCE_WEEKLY_DATA,
    });
  },
};
