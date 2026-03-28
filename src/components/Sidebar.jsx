import { 
  FileSpreadsheet, 
  MessageSquare, 
  Database, 
  CheckSquare, 
  Activity, 
  Server, 
  Users, 
  Snowflake, 
  Hash, 
  Paintbrush,
  FileJson,
  ShieldAlert,
  Image as ImageIcon,
  Type,
  Key,
  Palette,
  QrCode,
  CaseSensitive
} from 'lucide-react';

const iconMap = {
  'M365': FileSpreadsheet,
  'Google': FileSpreadsheet,
  'Salesforce': Database,
  'Jira': CheckSquare,
  'ServiceNow': Activity,
  'SAP': Server,
  'HubSpot': Users,
  'Snowflake': Snowflake,
  'Slack': Hash,
  'Canva': Paintbrush,
  'Web': FileJson,
  'Security': ShieldAlert,
  'Media': ImageIcon,
  'Writing': Type,
  'Dev': Hash,
  'Design': Palette
};

export default function Sidebar({ tools, activeToolId, onSelectTool }) {
  return (
    <div className="w-80 h-screen bg-slate-850 border-r border-slate-800 flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-slate-100 flex items-center space-x-2">
          <span className="bg-indigo-500 rounded p-1.5">
            <Activity className="w-5 h-5 text-white" />
          </span>
          <span>UtilityBelt 2026</span>
        </h1>
        <p className="text-sm text-slate-400 mt-2">10 Invisible Time-Wasters, Solved Locally.</p>
      </div>
      
      <div className="flex-1 p-4 space-y-1">
        {tools.map((tool) => {
          let Icon = iconMap[tool.platform] || FileSpreadsheet;
          if (tool.id === 'passgen') Icon = Key;
          if (tool.id === 'qrgen') Icon = QrCode;
          if (tool.id === 'caseconvert') Icon = CaseSensitive;
          const isActive = tool.id === activeToolId;
          
          return (
            <button
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-start space-x-3 group ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/50 shadow-inner' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <div className={`mt-0.5 p-1.5 rounded-md ${isActive ? 'bg-indigo-500/20' : 'bg-slate-800 group-hover:bg-slate-700'}`}>
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
              </div>
              <div>
                <div className="font-semibold text-sm flex items-center space-x-2">
                  <span>{tool.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${isActive ? 'border-indigo-500/30 bg-indigo-500/10' : 'border-slate-700 bg-slate-800'}`}>
                    {tool.platform}
                  </span>
                </div>
                <div className={`text-xs mt-1 leading-snug ${isActive ? 'text-indigo-200/70' : 'text-slate-500'}`}>
                  {tool.description}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  );
}
