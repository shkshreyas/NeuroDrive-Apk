export const APP_NAME = 'NeuroDrive';
export const APP_TAGLINE = 'Self-Healing Edge AI for Smart Vehicles';
export const APP_VERSION = '1.0.0';

export const VEHICLE_METRICS = {
    faultDetectionLatency: '38ms',
    isolationAccuracy: '92%',
    selfHealingSuccess: '88%',
    downtimeReduction: '40%',
    maintenanceCostReduction: '25%',
    memoryFootprint: '135 kB',
};

export const SYSTEM_COMPONENTS = [
    { id: 'edge-ai', name: 'Edge AI Engine', icon: '🧠', memory: '10 kB', status: 'active' },
    { id: 'symbolic', name: 'Symbolic Reasoning', icon: '⚡', memory: '15 kB', status: 'active' },
    { id: 'sensor-fusion', name: 'Virtual Sensor Fusion', icon: '📡', memory: '8 kB', status: 'active' },
    { id: 'federated', name: 'Federated Learning', icon: '🔄', memory: '12 kB', status: 'active' },
    { id: 'comm-stack', name: 'Communication Stack', icon: '📶', memory: '25 kB', status: 'active' },
    { id: 'security', name: 'Security & OTA', icon: '🔐', memory: '20 kB', status: 'active' },
    { id: 'rtos', name: 'Zephyr RTOS', icon: '⚙️', memory: '45 kB', status: 'active' },
];

export const SUPPORTED_PROTOCOLS = [
    { id: 'can-fd', name: 'CAN-FD', description: 'Controller Area Network with Flexible Data-Rate' },
    { id: 'lin', name: 'LIN', description: 'Local Interconnect Network' },
    { id: 'ethernet', name: 'Ethernet', description: 'Automotive Ethernet' },
    { id: 'flexray', name: 'FlexRay', description: 'High-speed automotive protocol' },
];

export const FAULT_TYPES = [
    { id: 'sensor', name: 'Sensor Fault', icon: '📡', severity: 'medium', color: '#F59E0B' },
    { id: 'ecu', name: 'ECU Communication', icon: '💻', severity: 'high', color: '#EF4444' },
    { id: 'power', name: 'Power System', icon: '🔋', severity: 'critical', color: '#DC2626' },
    { id: 'network', name: 'Network Anomaly', icon: '🌐', severity: 'low', color: '#10B981' },
    { id: 'thermal', name: 'Thermal Warning', icon: '🌡️', severity: 'medium', color: '#F59E0B' },
    { id: 'software', name: 'Software Glitch', icon: '🐛', severity: 'low', color: '#3B82F6' },
];

export const SELF_HEALING_ACTIONS = [
    { id: 'recalibrate', name: 'Auto-Recalibration', icon: '🔧', description: 'Automatic sensor recalibration' },
    { id: 'virtual-sensor', name: 'Virtual Sensor Fusion', icon: '🔮', description: 'Kalman filter-based estimation' },
    { id: 'safe-mode', name: 'Safe-Mode Binding', icon: '🛡️', description: 'Task rebinding for safety' },
    { id: 'ota-patch', name: 'OTA Micro-Patch', icon: '📥', description: 'Over-the-air software fix' },
];

export const HARDWARE_PLATFORMS = [
    { id: 'esp32', name: 'ESP32-S3', tops: '0.5 TOPS', useCase: 'Entry-level IoT', color: '#10B981' },
    { id: 'ti-tda4vm', name: 'TI TDA4VM', tops: '8 TOPS', useCase: 'Optimal Efficiency', color: '#FF6B35' },
    { id: 'coral', name: 'Google Coral', tops: '4 TOPS', useCase: 'Mid-range Edge', color: '#3B82F6' },
    { id: 'jetson', name: 'NVIDIA Jetson Orin', tops: '275 TOPS', useCase: 'High Performance', color: '#8B5CF6' },
];

export const COMPLIANCE_STANDARDS = [
    { id: 'iso26262', name: 'ISO 26262', level: 'ASIL-B', status: 'Compliant' },
    { id: 'wp29-csms', name: 'WP.29 CSMS', level: 'In Progress', status: 'Audit' },
    { id: 'wp29-sums', name: 'WP.29 SUMS', level: 'Compliant', status: 'Certified' },
    { id: 'iso21434', name: 'ISO/SAE 21434', level: 'Compliant', status: 'Certified' },
    { id: 'autosar', name: 'AUTOSAR', level: 'Integrated', status: 'Active' },
];

export const DEMO_VEHICLES = [
    { id: 'van1', name: 'EV Van #1', status: 'online', health: 98, km: 2450 },
    { id: 'van2', name: 'EV Van #2', status: 'online', health: 95, km: 2180 },
    { id: 'van3', name: 'EV Van #3', status: 'warning', health: 87, km: 1950 },
    { id: 'van4', name: 'EV Van #4', status: 'online', health: 99, km: 1820 },
    { id: 'van5', name: 'EV Van #5', status: 'healing', health: 91, km: 1600 },
];

export const QUICK_ACTIONS = [
    { id: 'diagnostics', icon: '🔍', label: 'Diagnostics', screen: 'Diagnostics', color: '#FF6B35' },
    { id: 'fleet', icon: '🚐', label: 'Fleet', screen: 'FleetMonitor', color: '#10B981' },
    { id: 'healing', icon: '🔧', label: 'Self-Healing', screen: 'SelfHealing', color: '#3B82F6' },
    { id: 'analytics', icon: '📊', label: 'Analytics', screen: 'Analytics', color: '#8B5CF6' },
    { id: 'battery', icon: '🔋', label: 'Battery', screen: 'BatteryMonitor', color: '#F59E0B' },
    { id: 'alerts', icon: '🚨', label: 'Alerts', screen: 'AlertCenter', color: '#EF4444' },
    { id: 'security', icon: '🔐', label: 'Security', screen: 'SecurityDashboard', color: '#DC2626' },
    { id: 'trips', icon: '🗺️', label: 'Trips', screen: 'TripHistory', color: '#06B6D4' },
    { id: 'maintenance', icon: '📅', label: 'Schedule', screen: 'MaintenanceScheduler', color: '#84CC16' },
    { id: 'driver', icon: '👤', label: 'Driver', screen: 'DriverAnalysis', color: '#A855F7' },
    { id: 'remote', icon: '📱', label: 'Remote', screen: 'RemoteControl', color: '#EC4899' },
    { id: 'efficiency', icon: '⚡', label: 'Energy', screen: 'EnergyEfficiency', color: '#14B8A6' },
];

export const USER_ROLES = [
    { id: 'fleet_manager', label: 'Fleet Manager', icon: '🚐', description: 'Commercial fleet operations' },
    { id: 'engineer', label: 'Engineer', icon: '⚙️', description: 'Vehicle diagnostics & R&D' },
    { id: 'driver', label: 'Driver', icon: '🚗', description: 'Personal vehicle monitoring' },
    { id: 'developer', label: 'Developer', icon: '💻', description: 'Technical integration' },
];

export const AI_RESPONSES = {
    latency: "NeuroDrive achieves 38ms fault detection latency - that's 89% faster than cloud-based solutions (350ms). This on-edge processing is critical for safety-critical automotive systems.",
    selfHealing: "Our self-healing system has 88% success rate! It works through auto-recalibration, virtual sensor fusion, safe-mode task rebinding, and OTA micro-patches.",
    neuroSymbolic: "NeuroDrive uses hybrid neuro-symbolic AI: Neural networks detect patterns while symbolic reasoning provides explainable fault hypotheses for ASIL-B compliance.",
    safety: "NeuroDrive is ASIL-B compliant under ISO 26262. Our neuro-symbolic approach provides explainable decision traces essential for safety certification.",
    memory: "Total footprint is 135 kB: Edge AI (10kB), Symbolic Reasoning (15kB), Sensor Fusion (8kB), Federated Learning (12kB), Comm Stack (25kB), Security (20kB), RTOS (45kB).",
    federated: "We use MEC-AI-HetFL for federated learning - vehicles share encrypted gradients to improve fleet-wide detection while preserving privacy.",
    default: "I'm NeuroDrive AI! Ask about self-healing, 38ms latency, neuro-symbolic AI, ASIL-B compliance, or federated learning.",
};

export const ALERTS_DATA = [
    { id: 1, type: 'warning', title: 'Tire Pressure Low', message: 'Front left tire: 28 PSI (recommended: 32)', time: '5 min ago', read: false },
    { id: 2, type: 'info', title: 'OTA Update Available', message: 'NeuroDrive v2.1.0 security patch ready', time: '1 hr ago', read: false },
    { id: 3, type: 'success', title: 'Self-Healing Complete', message: 'Sensor recalibration successful', time: '2 hr ago', read: true },
    { id: 4, type: 'critical', title: 'Battery Cell Anomaly', message: 'Cell #12 temperature elevated', time: '3 hr ago', read: true },
];

export const TRIP_HISTORY = [
    { id: 1, date: 'Today', distance: 45.2, duration: '1h 12m', efficiency: 4.2, score: 92 },
    { id: 2, date: 'Yesterday', distance: 32.8, duration: '52m', efficiency: 4.5, score: 88 },
    { id: 3, date: 'Dec 26', distance: 78.5, duration: '2h 05m', efficiency: 4.1, score: 95 },
    { id: 4, date: 'Dec 25', distance: 15.3, duration: '28m', efficiency: 3.8, score: 82 },
    { id: 5, date: 'Dec 24', distance: 62.1, duration: '1h 45m', efficiency: 4.3, score: 90 },
];

export const MAINTENANCE_SCHEDULE = [
    { id: 1, task: 'Tire Rotation', dueIn: '500 km', priority: 'low', estimatedCost: '₹500' },
    { id: 2, task: 'Brake Pad Inspection', dueIn: '1,200 km', priority: 'medium', estimatedCost: '₹2,000' },
    { id: 3, task: 'Battery Health Check', dueIn: '2,000 km', priority: 'low', estimatedCost: '₹800' },
    { id: 4, task: 'Cabin Air Filter', dueIn: '3,500 km', priority: 'low', estimatedCost: '₹600' },
    { id: 5, task: 'Coolant Flush', dueIn: '5,000 km', priority: 'medium', estimatedCost: '₹1,500' },
];

export const DRIVER_METRICS = {
    overallScore: 87,
    acceleration: 82,
    braking: 91,
    cornering: 85,
    speed: 88,
    efficiency: 84,
};

export const SECURITY_EVENTS = [
    { id: 1, type: 'scan', title: 'Security Scan Complete', status: 'passed', time: '10 min ago' },
    { id: 2, type: 'auth', title: 'Device Authenticated', status: 'success', time: '1 hr ago' },
    { id: 3, type: 'update', title: 'Firmware Verified', status: 'success', time: '2 hr ago' },
    { id: 4, type: 'threat', title: 'Anomaly Detected', status: 'blocked', time: '1 day ago' },
];

export const REMOTE_COMMANDS = [
    { id: 'lock', name: 'Lock Vehicle', icon: '🔒', description: 'Secure all doors' },
    { id: 'unlock', name: 'Unlock Vehicle', icon: '🔓', description: 'Unlock all doors' },
    { id: 'horn', name: 'Flash & Horn', icon: '📢', description: 'Locate vehicle' },
    { id: 'climate', name: 'Pre-Condition', icon: '❄️', description: 'Start climate control' },
    { id: 'lights', name: 'Flash Lights', icon: '💡', description: 'Flash headlights' },
    { id: 'trunk', name: 'Open Trunk', icon: '📦', description: 'Release trunk latch' },
];
