export default function Sidebar({ docs, activeId, onOpen, onCreate, onUpload, onShare }) {
  const owned = docs.filter(d => d.relationship === "owned");
  const shared = docs.filter(d => d.relationship === "shared");
  const group = (label, items) => <section className="doc-group"><div className="group-label">{label}<span>{items.length}</span></div>
    {items.map(d => <button key={d.id} className={`doc-link ${activeId===d.id?"selected":""}`} onClick={()=>onOpen(d.id)}>
      <span className="doc-icon">▤</span><span className="doc-link-title">{d.title}</span></button>)}
    {!items.length && <p className="empty-small">Nothing here yet</p>}</section>;
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark">a.</div><div><b>ajaia</b><small>WORKSPACE</small></div></div>
    <button className="new-button" onClick={onCreate}>＋ New document</button>
    <label className="upload-button">↑ Import .txt / .md<input type="file" accept=".txt,.md,text/plain,text/markdown" onChange={onUpload}/></label>
    {group("My documents", owned)}
    {group("Shared with me", shared)}
    <div className="sidebar-foot">A calmer place to get work done.</div>
  </aside>;
}