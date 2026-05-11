/**
 * PROBLEM 70 — Drag-and-Drop File Organiser
 * Asked at: Google Drive, HP
 */
import { useState, useRef } from "react";

const FILE_ICONS = { pdf:"📄", doc:"📝", img:"🖼️", zip:"📦", xls:"📊", ppt:"📋", txt:"📃", mp4:"🎬" };
const ext = (name) => name.split(".").pop();

const INIT_FILES = [
  { id:1, name:"report_q1.pdf",    size:"2.4 MB" },
  { id:2, name:"design_v2.img",    size:"8.1 MB" },
  { id:3, name:"budget_2026.xls",  size:"512 KB" },
  { id:4, name:"notes.txt",        size:"12 KB"  },
  { id:5, name:"presentation.ppt", size:"4.2 MB" },
  { id:6, name:"archive.zip",      size:"15 MB"  },
  { id:7, name:"demo.mp4",         size:"120 MB" },
  { id:8, name:"contract.doc",     size:"340 KB" },
];

const INIT_FOLDERS = [
  { id:"f1", name:"Work",     files:[] },
  { id:"f2", name:"Personal", files:[] },
  { id:"f3", name:"Archive",  files:[] },
];

export default function DragDropFileOrganiser() {
  const [looseFiles, setLooseFiles] = useState(INIT_FILES);
  const [folders, setFolders]       = useState(INIT_FOLDERS);
  const [dragOver, setDragOver]     = useState(null); // folder id or "loose"
  const [newFolderName, setNewFolderName] = useState("");
  const [editingFolder, setEditingFolder] = useState(null);
  const [editName, setEditName]     = useState("");
  const dragItem                    = useRef(null); // { fileId, fromFolder }

  const onDragStart = (fileId, fromFolder) => { dragItem.current = { fileId, fromFolder }; };

  const dropOnFolder = (folderId) => {
    const { fileId, fromFolder } = dragItem.current || {};
    if (!fileId) return;
    if (fromFolder === folderId) { setDragOver(null); return; }

    // Remove from source
    if (fromFolder === "loose") {
      const file = looseFiles.find(f => f.id === fileId);
      if (!file) return;
      setLooseFiles(fs => fs.filter(f => f.id !== fileId));
      setFolders(fds => fds.map(fd => fd.id === folderId ? { ...fd, files:[...fd.files, file] } : fd));
    } else {
      // from another folder
      const srcFolder = folders.find(f => f.id === fromFolder);
      const file = srcFolder?.files.find(f => f.id === fileId);
      if (!file) return;
      setFolders(fds => fds.map(fd => {
        if (fd.id === fromFolder) return { ...fd, files: fd.files.filter(f => f.id !== fileId) };
        if (fd.id === folderId)   return { ...fd, files: [...fd.files, file] };
        return fd;
      }));
    }
    setDragOver(null);
    dragItem.current = null;
  };

  const dropOnLoose = () => {
    const { fileId, fromFolder } = dragItem.current || {};
    if (!fileId || fromFolder === "loose") { setDragOver(null); return; }
    const srcFolder = folders.find(f => f.id === fromFolder);
    const file = srcFolder?.files.find(f => f.id === fileId);
    if (!file) return;
    setFolders(fds => fds.map(fd => fd.id === fromFolder ? { ...fd, files: fd.files.filter(f => f.id !== fileId) } : fd));
    setLooseFiles(fs => [...fs, file]);
    setDragOver(null);
    dragItem.current = null;
  };

  const addFolder = () => {
    const name = newFolderName.trim() || `Folder ${folders.length + 1}`;
    setFolders(fds => [...fds, { id:`f${Date.now()}`, name, files:[] }]);
    setNewFolderName("");
  };

  const renameFolder = (id) => {
    setFolders(fds => fds.map(fd => fd.id === id ? { ...fd, name: editName.trim() || fd.name } : fd));
    setEditingFolder(null);
  };

  const FileItem = ({ file, fromFolder }) => (
    <div draggable onDragStart={() => onDragStart(file.id, fromFolder)}
      style={{ display:"flex", alignItems:"center", gap:"var(--s2)", padding:"var(--s2) var(--s3)",
        background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r1)",
        cursor:"grab", fontSize:"var(--xs)", userSelect:"none" }}>
      <span>{FILE_ICONS[ext(file.name)] || "📄"}</span>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ color:"var(--t1)", fontWeight:500, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{file.name}</div>
        <div style={{ color:"var(--t3)" }}>{file.size}</div>
      </div>
    </div>
  );

  return (
    <div className="card">
      <h2 className="card-title">📁 Drag-and-Drop File Organiser</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google Drive, HP.</strong> Drag files into folders with visual drop-target feedback and folder creation.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", alignItems:"center" }}>
        <input className="input" style={{ flex:1 }} placeholder="New folder name..."
          value={newFolderName} onChange={e=>setNewFolderName(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&addFolder()} />
        <button className="btn btn-primary btn-sm" onClick={addFolder}>+ New Folder</button>
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Loose files */}
        <div style={{ flex:1, minWidth:200 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>
            📂 Loose Files ({looseFiles.length})
          </div>
          <div onDragOver={e=>{e.preventDefault();setDragOver("loose");}}
            onDragLeave={()=>setDragOver(null)}
            onDrop={dropOnLoose}
            style={{ minHeight:120, padding:"var(--s3)", borderRadius:"var(--r2)",
              border:`2px dashed ${dragOver==="loose"?"var(--a)":"var(--gb)"}`,
              background: dragOver==="loose"?"var(--abg)":"transparent",
              display:"flex", flexDirection:"column", gap:"var(--s2)", transition:"all .2s" }}>
            {looseFiles.length === 0 ? (
              <div style={{ color:"var(--t3)", fontSize:"var(--xs)", textAlign:"center", padding:"var(--s4)" }}>
                Drop files here
              </div>
            ) : looseFiles.map(f => <FileItem key={f.id} file={f} fromFolder="loose" />)}
          </div>
        </div>

        {/* Folders */}
        <div style={{ flex:2, minWidth:280 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Folders</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"var(--s3)" }}>
            {folders.map(folder => (
              <div key={folder.id}
                onDragOver={e=>{e.preventDefault();setDragOver(folder.id);}}
                onDragLeave={()=>setDragOver(null)}
                onDrop={()=>dropOnFolder(folder.id)}
                style={{ borderRadius:"var(--r2)", border:`2px dashed ${dragOver===folder.id?"var(--a)":"var(--gb)"}`,
                  background: dragOver===folder.id?"var(--abg)":"var(--glass2)",
                  padding:"var(--s3)", transition:"all .2s", minHeight:100 }}>
                <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)", marginBottom:"var(--s3)" }}>
                  <span>📁</span>
                  {editingFolder===folder.id ? (
                    <input className="input" style={{ flex:1, fontSize:"var(--xs)", padding:"2px 6px" }}
                      value={editName} onChange={e=>setEditName(e.target.value)}
                      onBlur={()=>renameFolder(folder.id)}
                      onKeyDown={e=>e.key==="Enter"&&renameFolder(folder.id)} autoFocus />
                  ) : (
                    <span style={{ fontWeight:700, color:"var(--t1)", fontSize:"var(--sm)", flex:1, cursor:"pointer" }}
                      onDoubleClick={()=>{setEditingFolder(folder.id);setEditName(folder.name);}}>
                      {folder.name}
                    </span>
                  )}
                  <span style={{ background:"var(--a)", color:"#fff", borderRadius:"var(--pill)",
                    fontSize:"var(--xs)", fontWeight:700, padding:"1px 7px" }}>{folder.files.length}</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:"var(--s1)" }}>
                  {folder.files.map(f => <FileItem key={f.id} file={f} fromFolder={folder.id} />)}
                  {folder.files.length === 0 && (
                    <div style={{ color:"var(--t3)", fontSize:"var(--xs)", textAlign:"center", padding:"var(--s2)" }}>
                      Drop files here
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s3)" }}>
        💡 Drag files between loose area and folders. Double-click folder name to rename.
      </p>
    </div>
  );
}
