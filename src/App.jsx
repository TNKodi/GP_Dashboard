import React, { useState } from 'react';
import { 
  Search, Filter, ChevronRight, ChevronDown, Zap, Activity, 
  Calendar, Leaf, TreePine, Car, User,
  ArrowUpRight, Globe, FileText, Maximize, DollarSign, TrendingDown, Wallet, MoreHorizontal
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, Cell, LabelList,
  PieChart, Pie, ComposedChart
} from 'recharts';

// --- MOCK DATA ---

const varianceDailyData = [
  { day: '09 Feb', actual: 4200, solcast: 4100, predicted: 4150 },
  { day: '10 Feb', actual: 3800, solcast: 3900, predicted: 3850 },
  { day: '11 Feb', actual: 4500, solcast: 4400, predicted: 4450 },
  { day: 'Today', actual: 2100, solcast: 4600, predicted: 4550 },
  { day: '13 Feb', predicted: 4300 },
  { day: '14 Feb', predicted: 4100 },
  { day: '15 Feb', predicted: 4400 },
];

const generationTrendData = Array.from({ length: 28 }, (_, i) => ({
  day: (i + 1).toString(),
  actual: i < 12 ? 300 + Math.random() * 200 : null,
  solcast: i < 12 ? 350 + Math.random() * 150 : null
}));

const devicePrData = [
  { name: 'CKH1035', value: 94.7, color: '#16a34a' },
  { name: 'CKL1010', value: 91.2, color: '#16a34a' },
  { name: 'CKS1022', value: 89.1, color: '#16a34a' },
  { name: 'CKS1005', value: 88.5, color: '#16a34a' },
  { name: 'CKH1012', value: 85.4, color: '#16a34a' },
  { name: 'CMH1015', value: 78.9, color: '#f59e0b' },
  { name: 'CKL1025', value: 65.8, color: '#f59e0b' },
  { name: 'CML1003', value: 62.1, color: '#f59e0b' },
  { name: 'CML1028', value: 54.2, color: '#f59e0b' },
  { name: 'CMS1040', value: 49.9, color: '#ef4444' },
  { name: 'CMS1020', value: 42.3, color: '#ef4444' },
  { name: 'CNH1006', value: 34.7, color: '#ef4444' },
  { name: 'CMH1030', value: 31.5, color: '#ef4444' },
];

// Finance Data
const revenueBilledData = [
  { name: 'Billed', value: 1250000, label: 'Rs 1.25M', color: '#3b82f6' },
  { name: 'Collected', value: 1100000, label: 'Rs 1.1M', color: '#16a34a' },
  { name: 'Leakage', value: 150000, label: 'Rs 150k', color: '#94a3b8' }
];

// Finance Data - Daily Revenue Billed vs Collected (Up to current date 12th)
const revenueDailyData = Array.from({ length: 28 }, (_, i) => ({
  day: (i + 1).toString(),
  billed: i < 12 ? 45000 + Math.random() * 15000 : null,
  collected: i < 12 ? 42000 + Math.random() * 12000 : null
}));

// Time Series Waterfall Data
const timeSeriesWaterfallData = [
  { name: 'Start', value: 161.74, fill: '#22c55e' },
  { name: 'Step 1', value: 161.74, fill: '#ef4444' },
  { name: 'Step 2', value: 134.74, fill: '#ef4444' },
  { name: 'Step 3', value: 107.74, fill: '#ef4444' },
  { name: 'End', value: 80.87, fill: '#3b82f6' },
];

const financialLossData = [
  { name: 'Availability losses', value: 90000, color: '#1e40af' },
  { name: 'Technical losses', value: 45000, color: '#10b981' },
  { name: 'Other losses', value: 15000, color: '#22c55e' }
];

const siteFinancials = [
  { id: 1, site: 'Site 1', billed: '1,250,000', collected: '1,100,000', leakage: '150,000', efficiency: '88.0%', status: 'Active', statusColor: 'bg-blue-500' },
  { id: 2, site: 'Site 2', billed: '1,250,000', collected: '1,240,000', leakage: '10,000', efficiency: '99.2%', status: 'Warning', statusColor: 'bg-green-500' },
  { id: 3, site: 'Site 3', billed: '1,250,000', collected: '1,100,000', leakage: '150,000', efficiency: '88.0%', status: 'Active', statusColor: 'bg-blue-500' },
  { id: 4, site: 'Site 4', billed: '1,250,000', collected: '150,000', leakage: '1,100,000', efficiency: '12.0%', status: 'Bad', statusColor: 'bg-red-500' },
];

// Inter Entity / Inverter Data
const inverterData = [
  { id: 1, deviceName: 'GP_WCS1098_Inverter_01', connection: 'Offline', capacity: 50 },
  { id: 2, deviceName: 'GP_WCS1098_Inverter_02', connection: 'Online', capacity: 50 },
  { id: 3, deviceName: 'GP_WCS1098_Inverter_03', connection: 'Online', capacity: 50 },
];

// MPPT Data
const mpptData = [
  { id: 1, voltage: '1147.9 V', current: '1.93 A' },
  { id: 2, voltage: '1147.9 V', current: '1.93 A' },
  { id: 3, voltage: '1147.9 V', current: '1.93 A' },
  { id: 4, voltage: '1147.9 V', current: '1.93 A' },
  { id: 5, voltage: '1147.9 V', current: '1.93 A' },
  { id: 6, voltage: '1147.9 V', current: '1.93 A' },
  { id: 7, voltage: '1147.9 V', current: '1.93 A' },
  { id: 8, voltage: '1147.9 V', current: '1.93 A' },
];

// String Currents Data
const stringCurrentsData = [
  { name: '01', value: 2.3 },
  { name: '02', value: 2.1 },
  { name: '03', value: 1.8 },
  { name: '04', value: 1.9 },
  { name: '05', value: 2.2 },
  { name: '06', value: 1.7 },
  { name: '07', value: 1.6 },
  { name: '08', value: 1.5 },
];

// String Voltage Data
const stringVoltageData = [
  { name: 'S1', voltage: 680, current: 2.3 },
  { name: 'S2', voltage: 695, current: 2.1 },
  { name: 'S3', voltage: 710, current: 1.8 },
  { name: 'S4', voltage: 685, current: 1.9 },
  { name: 'S5', voltage: 720, current: 2.2 },
  { name: 'S6', voltage: 675, current: 1.7 },
  { name: 'S7', voltage: 705, current: 1.6 },
  { name: 'S8', voltage: 690, current: 1.5 },
];

// Alarms Data
const alarmsData = [
  { id: 1, time: '2026-02-13 09:45', originator: 'WCS1098_Inv_01', type: 'Grid Fault', severity: 'Critical', status: 'Active' },
  { id: 2, time: '2026-02-13 08:30', originator: 'WCS1098_Inv_01', type: 'Overtemp', severity: 'Warning', status: 'Active' },
  { id: 3, time: '2026-02-12 16:20', originator: 'WCS1098_Inv_01', type: 'DC Low', severity: 'Minor', status: 'Cleared' },
  { id: 4, time: '2026-02-12 14:10', originator: 'WCS1098_Inv_01', type: 'Comm Loss', severity: 'Warning', status: 'Cleared' },
];

// Generation Monthly Data
const generationMonthlyData = [
  { day: 'Feb', value: 0.05 },
  { day: '', value: 0.17 },
  { day: '', value: 0.17 },
  { day: 'Feb 05', value: 0.11 },
  { day: '', value: 0.16 },
  { day: 'Feb 09', value: 0.12 },
  { day: '', value: 0.17 },
  { day: '', value: 0.19 },
  { day: 'Feb 13', value: 0.17 },
  { day: '', value: 0.15 },
  { day: '', value: 0.09 },
  { day: 'Feb 17', value: null },
  { day: '', value: null },
  { day: 'Feb 21', value: null },
  { day: '', value: null },
  { day: 'Feb 25', value: null },
];

const heatmapDays = Array.from({ length: 28 }, (_, i) => ({
  day: i + 1,
  val: i === 16 ? 1 : (i % 7 === 5 || i % 7 === 0) ? 2 : 3
}));

const availabilityTiers = {
  daily: [{ name: 'Available', value: 98 }, { name: 'Unavailable', value: 2 }],
  monthly: [{ name: 'Available', value: 95 }, { name: 'Unavailable', value: 5 }],
  yearly: [{ name: 'Available', value: 92 }, { name: 'Unavailable', value: 8 }],
};

// --- COMPONENTS ---

const TreeNode = ({ label, expanded = false, active = false, children, isLeaf = false }) => {
  const [isOpen, setIsOpen] = useState(expanded);
  return (
    <div className="flex flex-col">
      <div 
        className={`flex items-center gap-1.5 py-0.5 px-1.5 rounded cursor-pointer transition-colors ${
          active ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-700 hover:bg-slate-100'
        }`}
        onClick={() => !isLeaf && setIsOpen(!isOpen)}
      >
        {!isLeaf ? (isOpen ? <ChevronDown size={14} className="text-slate-500" /> : <ChevronRight size={14} className="text-slate-500" />) : <span className="w-3.5" />}
        <span className="text-[12px] font-medium">{label}</span>
      </div>
      {isOpen && children && <div className="ml-3 pl-1.5 border-l border-slate-200 mt-0.5 flex flex-col gap-0.5">{children}</div>}
    </div>
  );
};

const KpiCard = ({ title, value, icon: Icon, iconBgClass, iconColorClass, trendText, trendDot, simpleArrow }) => (
  <div className="bg-white rounded-lg border border-slate-200/80 p-3 flex items-center justify-between h-full overflow-hidden shadow-sm">
    <div className="flex items-center gap-3 min-w-0">
      <div className={`w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center ${iconBgClass}`}>
        <Icon size={20} className={iconColorClass} strokeWidth={2.5} />
      </div>
      <div className="min-w-0 flex flex-col justify-center gap-0.5">
        <h4 className="text-slate-500 text-[10px] font-bold tracking-wider uppercase leading-tight truncate">{title}</h4>
        <div className="text-lg font-bold text-slate-800 leading-none truncate">{value}</div>
      </div>
    </div>
    {trendText && (
      <div className="flex-shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 text-green-600 border border-green-100/50">
        {trendDot && <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>}
        <span className="text-xs font-bold whitespace-nowrap">{trendText}</span>
      </div>
    )}
    {simpleArrow && (
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-50 flex items-center justify-center text-green-500">
        <ArrowUpRight size={14} strokeWidth={3} />
      </div>
    )}
  </div>
);

const CircularProgressCard = ({ title, value, percentage, subtextMain, subtextSub }) => (
  <div className="bg-white rounded-lg border border-slate-200/80 p-3 flex items-center justify-between h-full overflow-hidden shadow-sm">
    <div className="flex items-center gap-3 min-w-0">
      <div className="relative flex items-center justify-center w-10 h-10 flex-shrink-0">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="16" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
          <circle cx="20" cy="20" r="16" stroke="#10b981" strokeWidth="4" fill="transparent" strokeDasharray={2 * Math.PI * 16} strokeDashoffset={(2 * Math.PI * 16) - ((percentage / 100) * (2 * Math.PI * 16))} strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10px] font-bold text-slate-800">{percentage}%</span>
        </div>
      </div>
      <div className="min-w-0 flex flex-col justify-center gap-0.5">
        <h4 className="text-slate-500 text-[10px] font-bold tracking-wider uppercase leading-tight truncate">{title}</h4>
        <div className="text-lg font-bold text-slate-800 leading-none truncate">{value}</div>
      </div>
    </div>
    {(subtextMain || subtextSub) && (
      <div className="flex-shrink-0 flex flex-col items-center justify-center px-2 py-1 rounded-md bg-slate-50 text-slate-500 border border-slate-200/60">
        <span className="text-xs font-bold leading-tight">{subtextMain}</span>
        <span className="text-[10px] font-medium leading-tight">{subtextSub}</span>
      </div>
    )}
  </div>
);

const FinanceStatusOverviewWidget = () => (
  <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex divide-x divide-slate-100 h-full overflow-hidden">
    <div className="flex-1 flex items-center gap-4 p-4 min-w-0">
      <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600"><DollarSign size={24} strokeWidth={2.5} /></div>
      <div className="min-w-0"><h4 className="text-slate-500 text-xs font-bold tracking-wider uppercase leading-tight">Total Revenue Billed</h4><div className="text-xl font-bold text-slate-800 leading-none truncate mt-1">Rs 1,250,000</div></div>
      <div className="ml-auto px-2.5 py-1 rounded-md bg-green-50 text-green-600 border border-green-100/50 text-sm font-bold">+Rs 45k</div>
    </div>
    <div className="flex-1 flex items-center gap-4 p-4 min-w-0">
      <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-green-50 flex items-center justify-center text-green-600"><Wallet size={24} strokeWidth={2.5} /></div>
      <div className="min-w-0"><h4 className="text-slate-500 text-xs font-bold tracking-wider uppercase leading-tight">Total Revenue Collected</h4><div className="text-xl font-bold text-slate-800 leading-none truncate mt-1">Rs 1,100,000</div></div>
      <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 text-green-600 border border-green-100/50 text-sm font-bold"><span className="w-2 h-2 rounded-full bg-green-500"></span>88% Eff.</div>
    </div>
    <div className="flex-1 flex items-center gap-4 p-4 min-w-0">
      <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-red-50 flex items-center justify-center text-red-600"><TrendingDown size={24} strokeWidth={2.5} /></div>
      <div className="min-w-0"><h4 className="text-slate-500 text-xs font-bold tracking-wider uppercase leading-tight">Estimated Revenue Leakage</h4><div className="text-xl font-bold text-slate-800 leading-none truncate mt-1">Rs 150,000</div></div>
      <div className="ml-auto px-2.5 py-1 rounded-md bg-red-50 text-red-600 border border-red-100/50 text-sm font-bold">12% Leakage</div>
    </div>
  </div>
);

// Asset Status Overview Widget
const AssetStatusOverviewWidget = () => (
  <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex divide-x divide-slate-100 h-full overflow-hidden">
    <div className="flex-1 flex items-center gap-4 p-4 min-w-0">
      <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600"><Zap size={24} strokeWidth={2.5} /></div>
      <div className="min-w-0"><h4 className="text-slate-500 text-xs font-bold tracking-wider uppercase leading-tight">Installed Capacity (MW)</h4><div className="text-xl font-bold text-slate-800 leading-none truncate mt-1">520 MW</div></div>
      <div className="ml-auto px-2.5 py-1 rounded-md bg-green-50 text-green-600 border border-green-100/50 text-sm font-bold">+12 MW</div>
    </div>
    <div className="flex-1 flex items-center gap-4 p-4 min-w-0">
      <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600"><Activity size={24} strokeWidth={2.5} /></div>
      <div className="min-w-0"><h4 className="text-slate-500 text-xs font-bold tracking-wider uppercase leading-tight">Systems Installed</h4><div className="text-xl font-bold text-slate-800 leading-none truncate mt-1">1,275 Units</div></div>
      <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 text-green-600 border border-green-100/50 text-sm font-bold"><span className="w-2 h-2 rounded-full bg-green-500"></span>1,250 Online</div>
    </div>
    <div className="flex-1 flex items-center gap-4 p-4 min-w-0">
      <div className="relative flex items-center justify-center w-12 h-12 flex-shrink-0"><svg className="w-full h-full transform -rotate-90" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" stroke="#f1f5f9" strokeWidth="4" fill="transparent" /><circle cx="24" cy="24" r="20" stroke="#10b981" strokeWidth="4" fill="transparent" strokeDasharray={2 * Math.PI * 20} strokeDashoffset={(2 * Math.PI * 20) - ((98 / 100) * (2 * Math.PI * 20))} strokeLinecap="round" /></svg><div className="absolute inset-0 flex items-center justify-center"><span className="text-xs font-bold text-slate-800">98%</span></div></div>
      <div className="min-w-0"><h4 className="text-slate-500 text-xs font-bold tracking-wider uppercase leading-tight">Assets Online</h4><div className="text-xl font-bold text-slate-800 leading-none truncate mt-1">98% Online</div></div>
      <div className="ml-auto flex flex-col items-center justify-center px-2.5 py-1 rounded-md bg-slate-50 text-slate-500 border border-slate-200/60 min-w-[45px]"><span className="text-sm font-bold leading-tight">2%</span><span className="text-xs font-medium leading-tight">Offline</span></div>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('Finance'); // Default to Finance to check fixes
  const [availabilityTimeframe, setAvailabilityTimeframe] = useState('daily');

  return (
    <div className="h-screen w-screen bg-[#f1f4f6] text-slate-800 font-sans flex flex-col overflow-hidden">
      
      {/* MAIN LAYOUT */}
      <div className="flex-1 flex overflow-hidden p-1.5 gap-1.5">
        
        {/* LEFT SIDEBAR */}
        <aside className="w-[220px] bg-white rounded border border-slate-200 flex flex-col overflow-hidden flex-shrink-0 shadow-sm">
          <div className="p-2 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-1.5 mb-2">
               <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-600 to-green-500 flex items-center justify-center text-white">
                  <Globe size={12} />
               </div>
               <span className="font-bold text-[13px] tracking-tight">Green Power</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                <input type="text" placeholder="Search..." className="w-full pl-7 pr-2 py-1 bg-white border border-slate-200 rounded text-[11px] focus:outline-none focus:border-blue-400" />
              </div>
              <button className="p-1 border border-slate-200 rounded text-slate-500 hover:bg-slate-50"><Filter size={12} /></button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
            <h3 className="text-[10px] font-bold text-slate-800 mb-1.5 px-1 uppercase tracking-wider opacity-60">Device Hierarchy</h3>
            <TreeNode label="Green Power SL" expanded={true}>
              
              <TreeNode label="Western Province">
                <TreeNode label="Colombo District" expanded={true}>
                  <TreeNode label="WCS 1098" isLeaf={true} />
                  <TreeNode label="WCH 1028" isLeaf={true} />
                </TreeNode>
                <TreeNode label="Gampaha District" />
                <TreeNode label="Kalutara District" />
              </TreeNode>

              <TreeNode label="Central Province">
                <TreeNode label="Kandy District" />
                <TreeNode label="Matale District" />
                <TreeNode label="Nuwara Eliya District" />
              </TreeNode>

              <TreeNode label="Southern Province">
                <TreeNode label="Galle District" />
                <TreeNode label="Matara District" />
                <TreeNode label="Hambantota District">
                  <TreeNode label="Hambantota Wind Farm" isLeaf={true} />
                </TreeNode>
              </TreeNode>

              <TreeNode label="Northern Province">
                <TreeNode label="Jaffna District">
                  <TreeNode label="Point Pedro Solar Site" isLeaf={true} />
                </TreeNode>
                <TreeNode label="Kilinochchi District" />
                <TreeNode label="Mannar District" />
                <TreeNode label="Vavuniya District" />
                <TreeNode label="Mullaitivu District" />
              </TreeNode>

              <TreeNode label="Eastern Province">
                <TreeNode label="Trincomalee District" />
                <TreeNode label="Batticaloa District" />
                <TreeNode label="Ampara District" />
              </TreeNode>

              <TreeNode label="North Western Province">
                <TreeNode label="Kurunegala District" />
                <TreeNode label="Puttalam District" />
              </TreeNode>

              <TreeNode label="North Central Province">
                <TreeNode label="Anuradhapura District" />
                <TreeNode label="Polonnaruwa District" />
              </TreeNode>

              <TreeNode label="Uva Province">
                <TreeNode label="Badulla District" />
                <TreeNode label="Monaragala District" />
              </TreeNode>

              <TreeNode label="Sabaragamuwa Province">
                <TreeNode label="Ratnapura District" />
                <TreeNode label="Kegalle District" />
              </TreeNode>

            </TreeNode>
          </div>
          <div className="p-2 border-t border-slate-100 flex items-center gap-2">
             <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
               <User size={12} />
             </div>
             <span className="text-[11px] font-medium text-slate-600">Admin Panel</span>
          </div>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <main className="flex-1 flex flex-col overflow-hidden">
          
          {/* TABS AT TOP */}
          <div className="flex border-b border-slate-200 bg-white px-3 flex-shrink-0 rounded-t shadow-sm">
            {['Overview', 'O & M', 'Finance'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-bold transition-all relative ${
                  activeTab === tab ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab}
                {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></span>}
              </button>
            ))}
          </div>

          {/* TAB CONTENT AREA */}
          <div className="flex-1 flex flex-col overflow-hidden bg-white/50 p-1.5 h-full">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'Overview' && (
              <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
                <div className="flex-[3] grid grid-cols-3 grid-rows-3 grid-flow-col gap-1.5 min-h-0">
                  {/* Column 1: Asset Status */}
                  <KpiCard title="Installed Capacity (MW)" value="520 MW" icon={Zap} iconBgClass="bg-blue-50" iconColorClass="text-blue-600" trendText="+12 MW" />
                  <KpiCard title="Number of Systems Installed" value="1,275 Units" icon={Activity} iconBgClass="bg-blue-50" iconColorClass="text-blue-600" trendText="1,250 Online" trendDot />
                  <CircularProgressCard title="Percentage of Assets Online" value="98% Online" percentage={98} subtextMain="2%" subtextSub="Offline" />

                  {/* Column 2: Energy Generation */}
                  <KpiCard title="Daily Energy (kWh)" value="850,000 kWh" icon={Zap} iconBgClass="bg-green-50" iconColorClass="text-green-600" trendText="↑ +5%" />
                  <KpiCard title="Monthly Energy (MWh)" value="25,500 MWh" icon={Calendar} iconBgClass="bg-blue-50" iconColorClass="text-blue-600" trendText="↑ +3%" />
                  <KpiCard title="Yearly Energy (GWh)" value="306 GWh" icon={Zap} iconBgClass="bg-blue-50" iconColorClass="text-blue-600" trendText="↑ +10%" />
                  
                  {/* Column 3: Environmental Impact */}
                  <KpiCard title="CO₂ Avoided" value="15,300 Tons" icon={Leaf} iconBgClass="bg-green-50" iconColorClass="text-green-600" simpleArrow />
                  <KpiCard title="Equivalent Tree count" value="765,000 Trees" icon={TreePine} iconBgClass="bg-green-50" iconColorClass="text-green-600" simpleArrow />
                  <KpiCard title="KM Driving Avoided" value="61.2M KM" icon={Car} iconBgClass="bg-blue-50" iconColorClass="text-blue-600" simpleArrow />
                </div>

                <div className="flex-[7] grid grid-cols-3 grid-rows-2 gap-1.5 min-h-0">
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden">
                    <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-slate-800 text-sm tracking-tight">Availability in Time</h3><div className="flex bg-slate-100 p-0.5 rounded gap-0.5">{['daily', 'monthly', 'yearly'].map((t) => (<button key={t} onClick={() => setAvailabilityTimeframe(t)} className={`px-2 py-1 text-xs font-bold uppercase rounded transition-all ${availabilityTimeframe === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{t}</button>))}</div></div>
                    <div className="flex-1 relative min-h-0"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={availabilityTiers[availabilityTimeframe]} cx="50%" cy="50%" innerRadius="65%" outerRadius="90%" paddingAngle={2} dataKey="value" stroke="none" startAngle={90} endAngle={450}><Cell fill="#16a34a" /><Cell fill="#ef4444" /></Pie></PieChart></ResponsiveContainer><div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"><span className="text-2xl font-bold text-slate-800">{availabilityTiers[availabilityTimeframe][0].value}%</span><span className="text-xs font-bold text-slate-400 uppercase">Available</span></div></div>
                  </div>
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden">
                    <h3 className="font-bold text-slate-800 text-sm mb-2 tracking-tight">Variance Analysis</h3>
                    <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><BarChart data={varianceDailyData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }} barGap={1}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={2} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} /><Bar dataKey="actual" name="Actual" fill="#3b82f6" radius={[2, 2, 0, 0]} /><Bar dataKey="solcast" name="Solcast" fill="#f59e0b" radius={[2, 2, 0, 0]} /><Bar dataKey="predicted" name="Predicted" fill="#10b981" radius={[2, 2, 0, 0]} /></BarChart></ResponsiveContainer></div>
                  </div>
                  <div className="row-span-2 bg-[#f8fafc] rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm relative overflow-hidden"><h3 className="font-bold text-slate-800 text-sm tracking-tight mb-2">Geographic Map</h3><div className="flex-1 flex items-center justify-center relative"><svg viewBox="0 0 100 160" className="w-[85%] h-full opacity-70 drop-shadow-sm"><path d="M48.5,5.5 C51,7 52.5,12 52,18 C51,25 48,32 46.5,38 C47,40 49,42 53,44 C58,47 62,55 65,65 C70,80 75,95 76,110 C77,130 70,145 60,152 C52,157 40,158 35,155 C28,151 22,140 20,125 C18,105 20,80 25,60 C28,45 32,30 38,18 C41,10 44,5 48.5,5.5 Z" fill="#dcfce7" stroke="#86efac" strokeWidth="1.2" /></svg><div className="absolute top-[12%] left-[48%] w-2 h-2 bg-green-500 rounded-full border-2 border-white"></div><div className="absolute top-[42%] left-[65%] w-2 h-2 bg-green-500 rounded-full border-2 border-white"></div><div className="absolute top-[68%] left-[28%] w-2 h-2 bg-yellow-400 rounded-full border-2 border-white"></div><div className="absolute top-[55%] left-[48%] w-2 h-2 bg-green-500 rounded-full border-2 border-white"></div><div className="absolute top-[88%] left-[58%] w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div></div></div>
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden"><h3 className="font-bold text-slate-800 text-sm mb-2 tracking-tight">Generation Trend (Feb)</h3><div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><BarChart data={generationTrendData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }} barGap={0}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} interval={6} dy={2} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} /><Bar dataKey="actual" fill="#3b82f6" radius={[2, 2, 0, 0]} /><Bar dataKey="solcast" fill="#f59e0b" radius={[2, 2, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden"><div className="flex justify-between items-center mb-2"><h3 className="font-bold text-slate-800 text-sm tracking-tight">Performance Ratio</h3><div className="flex gap-2 text-slate-400"><FileText size={14} /><Maximize size={14} /></div></div><div className="flex-1 overflow-y-auto custom-scrollbar pr-1"><ResponsiveContainer width="100%" height={devicePrData.length * 22}><BarChart layout="vertical" data={devicePrData} margin={{ top: 0, right: 30, left: 5, bottom: 0 }}><XAxis type="number" hide domain={[0, 100]} /><YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#1e293b' }} width={55} /><Bar dataKey="value" radius={[0, 3, 3, 0]} barSize={12}>{devicePrData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}<LabelList dataKey="value" position="right" formatter={(v) => `${v}%`} style={{ fontSize: '11px', fontWeight: 700, fill: '#64748b' }} /></Bar></BarChart></ResponsiveContainer></div></div>
                </div>
              </div>
            )}
            
            {/* FINANCE TAB - FOCUS SECTION */}
            {activeTab === 'Finance' && (
              <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
                
                {/* 10% TOP SECTION - Unified Finance Status */}
                <div className="flex-[1] min-h-0">
                  <FinanceStatusOverviewWidget />
                </div>

                {/* 90% BOTTOM SECTION - Financial Charts Grid */}
                <div className="flex-[9] grid grid-cols-2 grid-rows-2 gap-1.5 min-h-0">
                  
                  {/* 1. Revenue Billed vs Collected - Daily Bar Chart */}
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden">
                    <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-2">Revenue Billed vs Collected (Daily)</h3>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueDailyData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }} barGap={0}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} interval={4} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                          <Tooltip formatter={(value) => `Rs ${value.toLocaleString()}`} />
                          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                          <Bar dataKey="billed" name="Billed" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                          <Bar dataKey="collected" name="Collected" fill="#16a34a" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* 2. Time Series Chart */}
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-slate-800 text-sm tracking-tight">Time series chart</h3>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">Realtime - last 1 minute</p>
                      </div>
                      <div className="flex gap-2 text-slate-400">
                        <FileText size={14} className="cursor-pointer hover:text-slate-600" />
                        <Maximize size={14} className="cursor-pointer hover:text-slate-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={timeSeriesWaterfallData} margin={{ top: 15, right: 10, left: 0, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis hide />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 11, fill: '#64748b' }} 
                            domain={[0, 202.17]} 
                            ticks={[0, 40.43, 80.87, 121.30, 161.74, 202.17]}
                            tickFormatter={(value) => value.toFixed(2)} 
                          />
                          <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={55}>
                            {timeSeriesWaterfallData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* 3. Financial Loss Breakdown (Donut) */}
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden">
                    <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-2">Financial Loss Breakdown</h3>
                    <div className="flex-1 flex min-h-0 items-center justify-center">
                      <div className="w-1/2 h-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={financialLossData}
                              cx="50%" cy="50%"
                              innerRadius="50%" outerRadius="80%"
                              dataKey="value" stroke="none"
                              paddingAngle={5}
                            >
                              {financialLossData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="w-1/2 flex flex-col justify-center gap-3 pl-4">
                        {financialLossData.map((item, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <div className="flex flex-col">
                              <span className="text-xs text-slate-500 font-bold uppercase">{item.name}</span>
                              <span className="text-sm text-slate-800 font-bold">Rs {(item.value / 1000).toFixed(0)}k</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 4. Site-wise Financial Table */}
                  <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden">
                    <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-2">Site-wise Financial Table</h3>
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                      <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-white z-10">
                          <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="p-2 text-xs font-bold text-slate-500 uppercase">Site</th>
                            <th className="p-2 text-xs font-bold text-slate-500 uppercase text-right">Billed (Rs)</th>
                            <th className="p-2 text-xs font-bold text-slate-500 uppercase text-right">Collected</th>
                            <th className="p-2 text-xs font-bold text-slate-500 uppercase text-right">Eff. (%)</th>
                            <th className="p-2 text-xs font-bold text-slate-500 uppercase text-center">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {siteFinancials.map((row) => (
                            <tr key={row.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                              <td className="p-2 text-sm font-bold text-slate-700">{row.site}</td>
                              <td className="p-2 text-sm font-medium text-slate-600 text-right">{row.billed}</td>
                              <td className="p-2 text-sm font-medium text-slate-600 text-right">{row.collected}</td>
                              <td className="p-2 text-sm font-bold text-blue-600 text-right">{row.efficiency}</td>
                              <td className="p-2">
                                <div className="flex items-center justify-center gap-1.5">
                                  <div className={`w-2 h-2 rounded-full ${row.statusColor}`}></div>
                                  <span className="text-xs font-bold text-slate-600">{row.status}</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {activeTab === 'O & M' && (
              <div className="flex-1 flex flex-col gap-1.5 overflow-hidden w-full">
                {/* Top 50% Section */}
                <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
                  {/* Header Row */}
                  <div className="bg-slate-100 rounded-lg px-4 py-2 flex-shrink-0 w-full">
                    <h2 className="text-lg font-bold text-slate-800">GP_WCS1098_Inverter_01</h2>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 flex gap-1.5 overflow-hidden w-full">
                  {/* Left Column - Inter Entity + Inverter Info Panel */}
                  <div className="flex-1 flex flex-col gap-1.5 h-full">
                    {/* Inter Entity Table - Top Left */}
                    <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm overflow-hidden flex-1">
                      <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-2">Inter Entity</h3>
                      <div className="overflow-y-auto custom-scrollbar">
                        <table className="w-full text-left border-collapse">
                          <thead className="sticky top-0 bg-white z-10">
                            <tr className="border-b border-slate-200">
                              <th className="p-1.5 text-[10px] font-bold text-blue-600 uppercase">Device Name ↑</th>
                              <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase text-center">Conn</th>
                            </tr>
                          </thead>
                          <tbody>
                            {inverterData.map((row) => (
                              <tr key={row.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                                <td className="p-1.5 text-xs font-medium text-slate-700">{row.deviceName}</td>
                                <td className="p-1.5 text-center">
                                  <span className={`inline-block w-2 h-2 rounded-full ${row.connection === 'Online' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Inverter Image & Status */}
                    <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col shadow-sm flex-1">
                      <div className="flex justify-end mb-2">
                        <Maximize size={14} className="text-slate-400 cursor-pointer hover:text-slate-600" />
                      </div>
                      <div className="flex items-center justify-center mb-4">
                        <div className="w-24 h-20 bg-slate-100 rounded flex items-center justify-center">
                          <div className="w-16 h-14 bg-slate-200 rounded border-2 border-slate-300 flex items-center justify-center">
                            <Zap size={24} className="text-slate-400" />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 py-2 border-t border-slate-100">
                        <span className="text-sm text-slate-600">Disconnected</span>
                        <span className="ml-auto text-red-500">✕</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-t border-slate-100">
                        <span className="text-sm text-slate-600">RP</span>
                        <span className="text-sm font-medium text-slate-800">-0.001 kVar</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-t border-slate-100">
                        <span className="text-sm text-slate-600">Grid Frequency</span>
                        <span className="text-sm font-medium text-slate-800">0.5 Hz</span>
                      </div>
                    </div>
                  </div>

                  {/* Power Value Card + AC/DC Column */}
                  <div className="flex-1 flex flex-col gap-1.5 h-full">
                    {/* Power Value Card */}
                    <div className="bg-white rounded-lg border border-slate-200 p-3 h-[120px] flex flex-col items-center justify-center shadow-sm">
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wide mb-1">Active Power</div>
                      <div className="text-center">
                        <span className="text-4xl font-bold text-slate-800">15</span>
                        <span className="text-xl font-medium text-slate-500 ml-1">kW</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-2">
                        Capacity: <span className="font-semibold text-slate-500">50 kW</span>
                      </div>
                    </div>

                    {/* AC Voltage/Current Grid + DC Info */}
                    <div className="flex flex-col gap-1.5 flex-1">
                      {/* AC Voltage/Current Grid */}
                      <div className="bg-white rounded-lg border border-slate-200 p-2 flex flex-col shadow-sm">
                        <table className="w-full border-collapse text-xs">
                          <tbody>
                            <tr>
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-blue-600">Vab</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-blue-600">Ia</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                            </tr>
                            <tr>
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-green-600">Vbc</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-green-600">Ib</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                            </tr>
                            <tr>
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-orange-500">Vca</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-orange-500">Ic</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* DC Info */}
                      <div className="bg-white rounded-lg border border-slate-200 p-2 flex flex-col shadow-sm flex-1">
                        <div className="text-center mb-2 text-xs font-bold text-slate-600 bg-slate-100 py-1 rounded">DC</div>
                        <table className="w-full h-full border-collapse text-xs flex-1">
                          <tbody className="h-full">
                            <tr className="h-1/3">
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-cyan-600">Current</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                            </tr>
                            <tr className="h-1/3">
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-cyan-600">Voltage</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                            </tr>
                            <tr className="h-1/3">
                              <td className="border border-slate-200 p-1.5 bg-slate-50 font-medium text-cyan-600">Power</td>
                              <td className="border border-slate-200 p-1.5 text-center text-slate-500">N/A</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Middle Widgets Column */}
                  <div className="flex-1 flex flex-col gap-1.5 h-full">
                    {/* Temperature Widget */}
                    <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex-1 flex flex-col items-center justify-center">
                      <h3 className="font-bold text-slate-800 text-xs tracking-tight mb-2">Temperature</h3>
                      <div className="text-3xl font-bold text-orange-500">42.3 °C</div>
                    </div>

                    {/* Today's Stats Widget */}
                    <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex-1">
                      <h3 className="font-bold text-slate-800 text-xs tracking-tight mb-2">Today's Stats</h3>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-500">Peak Power</span>
                          <span className="font-semibold text-cyan-600">14.8 kW</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-500">Energy</span>
                          <span className="font-semibold text-green-600">0.19 MWh</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-500">Run Hours</span>
                          <span className="font-semibold text-blue-600">8.5 hrs</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-500">CO₂ Saved</span>
                          <span className="font-semibold text-emerald-600">152 kg</span>
                        </div>
                      </div>
                    </div>

                    {/* Efficiency Widget */}
                    <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex-1">
                      <h3 className="font-bold text-slate-800 text-xs tracking-tight mb-2">Efficiency</h3>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-500">Inverter</span>
                            <span className="font-semibold text-green-600">97.2%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full">
                            <div className="h-full bg-green-500 rounded-full" style={{ width: '97.2%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-500">PR</span>
                            <span className="font-semibold text-blue-600">82.5%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '82.5%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-500">CUF</span>
                            <span className="font-semibold text-cyan-600">18.3%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full">
                            <div className="h-full bg-cyan-500 rounded-full" style={{ width: '18.3%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Generation Content Area */}
                  <div className="flex-[2] flex flex-col gap-1.5 overflow-hidden h-full">
                    {/* Generation Summary */}
                    <div className="bg-white rounded-lg border border-slate-200 px-3 py-2 shadow-sm">
                      <h3 className="font-bold text-slate-800 text-sm tracking-tight text-center mb-2">Generation</h3>
                      <div className="flex gap-4 text-xs">
                        <div className="flex-1">
                          <span className="text-slate-500">total_generation_daily</span>
                          <span className="float-right font-bold text-cyan-600">16 kWh</span>
                        </div>
                        <div className="flex-1">
                          <span className="text-slate-500">Current Month</span>
                          <span className="float-right font-bold text-slate-400">N/A</span>
                        </div>
                      </div>
                    </div>
                  
                    {/* Generation Chart */}
                    <div className="flex-1 bg-white rounded-lg border border-slate-200 p-2 shadow-sm overflow-hidden flex flex-col">
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-bold text-slate-800 text-sm tracking-tight">Generation</h3>
                        <div className="flex gap-2 text-slate-400">
                          <FileText size={12} className="cursor-pointer hover:text-slate-600" />
                          <Maximize size={12} className="cursor-pointer hover:text-slate-600" />
                        </div>
                      </div>
                      <div className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={generationMonthlyData} margin={{ top: 15, right: 5, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#06b6d4' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#22c55e' }} tickFormatter={(v) => `${v} MWh`} />
                            <Bar dataKey="value" fill="#3b82f6" radius={[2, 2, 0, 0]}>
                              <LabelList dataKey="value" position="top" formatter={(v) => v ? `${v.toFixed(2)} MWh` : ''} style={{ fontSize: '8px', fill: '#64748b' }} />
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
                </div>

                {/* Bottom 50% - String Table Section */}
                <div className="flex-1 flex gap-1.5 w-full">
                {/* String Table - 15% width, bottom left */}
                <div className="w-[15%] bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex flex-col overflow-hidden">
                  <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-2">String Data</h3>
                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                      <thead className="sticky top-0 bg-white z-10">
                        <tr className="border-b border-slate-200">
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase">String</th>
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase text-right">Voltage</th>
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase text-right">Current</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stringVoltageData.map((row) => (
                          <tr key={row.name} className="border-b border-slate-50 hover:bg-slate-50/50">
                            <td className="p-1.5 text-xs font-medium text-slate-700">{row.name}</td>
                            <td className="p-1.5 text-xs text-cyan-600 font-semibold text-right">{row.voltage} V</td>
                            <td className="p-1.5 text-xs text-green-600 font-semibold text-right">{row.current} A</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* String Currents Chart */}
                <div className="w-[25%] bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-slate-800 text-sm tracking-tight">String Currents</h3>
                    <Maximize size={12} className="text-slate-400 cursor-pointer hover:text-slate-600" />
                  </div>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stringCurrentsData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={[0, 2.5]} ticks={[0, 0.5, 1, 1.5, 2, 2.5]} tickFormatter={(v) => `${v}A`} />
                        <defs>
                          <linearGradient id="stringCurrentGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#06b6d4" />
                          </linearGradient>
                        </defs>
                        <Bar dataKey="value" fill="url(#stringCurrentGradient)" radius={[3, 3, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* String Voltage Chart */}
                <div className="w-[25%] bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-slate-800 text-sm tracking-tight">String Voltage</h3>
                    <Maximize size={12} className="text-slate-400 cursor-pointer hover:text-slate-600" />
                  </div>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stringVoltageData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={[600, 750]} tickFormatter={(v) => `${v}V`} />
                        <defs>
                          <linearGradient id="stringVoltageGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#22c55e" />
                          </linearGradient>
                        </defs>
                        <Bar dataKey="voltage" fill="url(#stringVoltageGradient)" radius={[3, 3, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Alarms Table */}
                <div className="flex-1 bg-white rounded-lg border border-slate-200 p-3 shadow-sm flex flex-col overflow-hidden">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-800 text-sm tracking-tight">Alarms</h3>
                      <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {alarmsData.filter(a => a.status === 'Active').length} Active
                      </span>
                    </div>
                    <div className="flex gap-1.5 text-slate-400">
                      <Search size={12} className="cursor-pointer hover:text-slate-600" />
                      <Filter size={12} className="cursor-pointer hover:text-slate-600" />
                      <Maximize size={12} className="cursor-pointer hover:text-slate-600" />
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                      <thead className="sticky top-0 bg-white z-10">
                        <tr className="border-b border-slate-200">
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase">Time</th>
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase">Originator</th>
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase">Type</th>
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase">Severity</th>
                          <th className="p-1.5 text-[10px] font-bold text-slate-500 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {alarmsData.map((alarm) => (
                          <tr key={alarm.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                            <td className="p-1.5 text-[10px] text-slate-600">{alarm.time}</td>
                            <td className="p-1.5 text-[10px] font-medium text-slate-700">{alarm.originator}</td>
                            <td className="p-1.5 text-[10px] text-slate-600">{alarm.type}</td>
                            <td className="p-1.5">
                              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                                alarm.severity === 'Critical' ? 'bg-red-100 text-red-600' :
                                alarm.severity === 'Warning' ? 'bg-orange-100 text-orange-600' :
                                'bg-blue-100 text-blue-600'
                              }`}>{alarm.severity}</span>
                            </td>
                            <td className="p-1.5">
                              <span className={`text-[10px] font-semibold ${
                                alarm.status === 'Active' ? 'text-red-500' : 'text-green-500'
                              }`}>{alarm.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
