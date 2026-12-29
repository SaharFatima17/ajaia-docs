import { useState } from "react";
export default function ShareDialog({ doc, onClose, onShare, onRemove }) {
  const [email,setEmail]=useState("");
  const [permission,setPermission]=useState("editor");
  const [error,setError]=useState("");
  async function submit(e){e.preventDefault();setError("");try{await onShare(email,permission);setEmail("");}catch(err){setError(err.message);}}
  if(!doc) return null;
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={e=>e.stopPropagation()}>
    <div className="modal-head"><div><p className="eyebrow">COLLABORATION</p><h2>Share document</h2><p className="muted">{doc.title}</p></div><button className="icon-button" onClick={onClose}>×</button></div>
    <form onSubmit={submit} className="share-form"><label>Email address<input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="ali@example.com" required/></label>
      <label>Permission<select value={permission} onChange={e=>setPermission(e.target.value)}><option value="editor">Can edit</option><option value="viewer">Can view</option></select></label>
      <button className="primary" type="submit">Share</button></form>
    {error && <p className="error">{error}</p>}
    <div className="share-list-title">People with access</div>
    {doc.shares?.length ? doc.shares.map(s=><div className="person-row" key={s.id}><div className="avatar">{s.name[0]}</div><div className="person-info"><b>{s.name}</b><small>{s.email}</small></div><span className="permission">{s.permission}</span><button className="remove" onClick={()=>onRemove(s.id)}>Remove</button></div>) : <p className="muted">Only you have access right now.</p>}
    <p className="hint">Demo users: ali@example.com and noor@example.com. Switch users from the top bar to verify shared access.</p>
  </div></div>;
}