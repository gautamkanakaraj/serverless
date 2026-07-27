import './ActivityBar.css'

const items = [
  { id: 'explorer', icon: <FilesIcon />,   label: 'Explorer' },
  { id: 'search',   icon: <SearchIcon />,  label: 'Search' },
  { id: 'deploy',   icon: <RocketIcon />,  label: 'Deployments' },
  { id: 'activity', icon: <ChartIcon />,   label: 'Activity' },
]

export default function ActivityBar({ active, onSelect }) {
  return (
    <div className="activity-bar">
      <div className="activity-top">
        {items.map(item => (
          <button
            key={item.id}
            className={`activity-btn ${active === item.id ? 'active' : ''}`}
            title={item.label}
            onClick={() => onSelect(item.id)}
          >
            {item.icon}
          </button>
        ))}
      </div>

      <div className="activity-bottom">
        <div className="activity-sep" />
        <button className="activity-btn" title="Extensions"><ExtIcon /></button>
      </div>
    </div>
  )
}

function FilesIcon()  { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg> }
function SearchIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg> }
function RocketIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg> }
function ChartIcon()  { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> }
function ExtIcon()    { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="7" width="6" height="6"/><rect x="9" y="7" width="6" height="6"/><rect x="16" y="7" width="6" height="6"/><rect x="2" y="14" width="6" height="6"/><rect x="9" y="14" width="6" height="6"/><rect x="16" y="14" width="6" height="6"/></svg> }
