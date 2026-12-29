import Italic from "@tiptap/extension-italic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Toolbar from "./components/Toolbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ShareDialog from "./components/ShareDialog.jsx";
import { request } from "./lib/api.js";

export default function App() {
  const [users,setUsers]=useState([]);
  const [userId,setUserId]=useState(localStorage.getItem("ajaia-user") || "u-sahar");
  const [docs,setDocs]=useState([]);
  const [doc,setDoc]=useState(null);
  const [title,setTitle]=useState("");
  const [shareOpen,setShareOpen]=useState(false);
  const [status,setStatus]=useState("All changes saved");
  const [error,setError]=useState("");
  const [saving,setSaving]=useState(false);

  const refreshDocs=useCallback(async()=>{const data=await request("/documents",{},userId);setDocs(data);},[userId]);
  const loadDoc=useCallback(async(id)=>{try{const data=await request(`/documents/${id}`,{},userId);setDoc(data);setTitle(data.title);setError("");}catch(e){setError(e.message);setDoc(null);}},[userId]);

  useEffect(()=>{request("/users").then(setUsers).catch(e=>setError(e.message));},[]);
  useEffect(()=>{localStorage.setItem("ajaia-user",userId);setDoc(null);refreshDocs().catch(e=>setError(e.message));},[userId,refreshDocs]);


  const editor = useEditor({
   extensions: [
    StarterKit.configure({
      italic: {
        HTMLAttributes: {
          class: "editor-italic",
        },
      },
    }),
    Underline,
  ],
  content: "",
  editable: !!doc?.canEdit,
  editorProps: {
    attributes: {
      class: "document-editor",
    },
  },
  onUpdate: () => {
    setStatus("Unsaved changes");
  },
  });
  useEffect(()=>{if(editor && doc){editor.commands.setContent(doc.content || "");editor.setEditable(!!doc.canEdit);}},[doc?.id,editor]);
  useEffect(()=>{if(editor && doc) editor.setEditable(!!doc.canEdit);},[doc?.canEdit,editor]);

  const save=useCallback(async(nextTitle=title)=>{
    if(!doc || !doc.canEdit) return;
    setSaving(true);setStatus("Saving…");
    try{
      await request(`/documents/${doc.id}`,{method:"PATCH",body:JSON.stringify({title:nextTitle,content:editor?.getHTML() || ""})},userId);
      setDoc(current=>current?{...current,title:nextTitle}:current);
      setStatus("All changes saved");await refreshDocs();
    }catch(e){setStatus("Save failed");setError(e.message);}finally{setSaving(false);}
  },[doc,title,editor,userId,refreshDocs]);

  useEffect(()=>{
    if(!doc?.canEdit || !editor) return;
    const timer=setTimeout(()=>{if(status==="Unsaved changes" || title!==doc.title) save(title);},900);
    return ()=>clearTimeout(timer);
  },[status,title,doc?.id,doc?.title,doc?.canEdit,editor,save]);

  async function createDoc(){
    try{const created=await request("/documents",{method:"POST",body:JSON.stringify({title:"Untitled document"})},userId);await refreshDocs();await loadDoc(created.id);}
    catch(e){setError(e.message);}
  }
  async function uploadFile(e){
    const file=e.target.files?.[0];if(!file)return;
    const form=new FormData();form.append("file",file);
    try{const created=await request("/upload",{method:"POST",body:form},userId);await refreshDocs();await loadDoc(created.id);}
    catch(err){setError(err.message);}finally{e.target.value="";}
  }
  async function share(email,permission){
    await request(`/documents/${doc.id}/share`,{method:"POST",body:JSON.stringify({email,permission})},userId);
    await loadDoc(doc.id);await refreshDocs();
  }
  async function removeShare(id){await request(`/documents/${doc.id}/share/${id}`,{method:"DELETE"},userId);await loadDoc(doc.id);await refreshDocs();}
  const dateLabel=useMemo(()=>doc?.updated_at ? new Date(doc.updated_at).toLocaleString() : "",[doc?.updated_at]);

  return <div className="app-shell">
    <Sidebar docs={docs} activeId={doc?.id} onOpen={loadDoc} onCreate={createDoc} onUpload={uploadFile}/>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> {doc?.title || "Documents"}</div>
        <div className="top-actions"><span className={`save-state ${saving?"saving":""}`}><i/> {status}</span>
          <select aria-label="Demo user" className="user-select" value={userId} onChange={e=>setUserId(e.target.value)}>{users.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select>
          {doc?.owner_id===userId && <button className="share-button" onClick={()=>setShareOpen(true)}>↗ Share</button>}
        </div></header>
      {error && <div className="toast"><span>{error}</span><button onClick={()=>setError("")}>×</button></div>}
      {doc ? <div className="editor-wrap">
        <div className="document-heading"><div className="doc-type">DOCUMENT <span>•</span> {doc.relationship==="shared"?"SHARED WITH YOU":"PRIVATE TO YOU"}</div>
          <input className="title-input" value={title} disabled={!doc.canEdit} onChange={e=>{setTitle(e.target.value);setStatus("Unsaved changes");}} onBlur={()=>save(title)} aria-label="Document title"/>
          <div className="doc-meta">Owned by {doc.owner_name} · Last opened {dateLabel}</div>
        </div>
        <Toolbar editor={editor}/>
        {!doc.canEdit && <div className="readonly-note">You have view-only access to this document.</div>}
        <div className="paper"><EditorContent editor={editor}/></div>
        <div className="editor-foot">Your work is saved automatically <span>·</span> Ajaia Docs</div>
      </div> : <div className="welcome"><div className="welcome-mark">✳</div><p className="eyebrow">YOUR WORKSPACE</p><h1>Make room for<br/><em>good thinking.</em></h1><p className="welcome-copy">Create a document, import a text file, or open something shared with you.</p><button className="primary" onClick={createDoc}>＋ Create a document</button><div className="welcome-tip">A simple space for ideas to become something useful.</div></div>}
    </main>
    {shareOpen && <ShareDialog doc={doc} onClose={()=>setShareOpen(false)} onShare={share} onRemove={removeShare}/>}
  </div>;
}