const STORAGE_KEY = 'task-manager.vanilla.v1';

/** @type {Array<{id:string,title:string,description?:string,dueDate?:string,priority:'low'|'medium'|'high',completed:boolean,createdAt:string,updatedAt:string}>} */
let tasks = [];

function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  tasks = raw ? JSON.parse(raw) : [];
}
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function now() { return new Date().toISOString(); }

function add({ title, description, dueDate, priority }) {
  const t = {
    id: crypto.randomUUID(),
    title,
    description: description || undefined,
    dueDate: dueDate || undefined,
    priority: priority || 'medium',
    completed: false,
    createdAt: now(),
    updatedAt: now(),
  };
  tasks.unshift(t); save();
}
function toggle(id) { const t = tasks.find(x=>x.id===id); if(!t) return; t.completed=!t.completed; t.updatedAt=now(); save(); }
function remove(id) { tasks = tasks.filter(t=>t.id!==id); save(); }
function edit(id, title) { const t = tasks.find(x=>x.id===id); if(!t) return; t.title = title; t.updatedAt = now(); save(); }
function clearCompleted(){ tasks = tasks.filter(t=>!t.completed); save(); }

function render(filter='all') {
  const list = document.getElementById('list');
  const empty = document.getElementById('empty');
  const countsEl = document.getElementById('counts');
  list.innerHTML = '';
  const filtered = tasks.filter(t => filter==='all' ? true : filter==='active' ? !t.completed : t.completed);
  const total = tasks.length;
  const activeCount = tasks.filter(t=>!t.completed).length;
  const completedCount = total - activeCount;
  countsEl.textContent = `Total: ${total} • Active: ${activeCount} • Completed: ${completedCount}`;
  for(const t of filtered) {
    const li = document.createElement('li'); li.className = 'item' + (t.completed ? ' completed' : '');
    const cb = document.createElement('input'); cb.type='checkbox'; cb.checked = t.completed; cb.addEventListener('change', ()=>{ toggle(t.id); render(filter); });
    const content = document.createElement('div');
    const titleSpan = document.createElement('span'); titleSpan.className='title'; titleSpan.textContent = t.title;
    const meta = document.createElement('div'); meta.className='meta';
    const pr = document.createElement('span'); pr.textContent = `Priority: ${t.priority}`; meta.appendChild(pr);
    if (t.dueDate){ const due = document.createElement('span'); due.textContent = `Due: ${t.dueDate}`; meta.appendChild(due); }
    if (t.description){ const d = document.createElement('div'); d.textContent = t.description; meta.appendChild(d); }
    content.appendChild(titleSpan); content.appendChild(meta);
    const actions = document.createElement('div'); actions.className='actions';
    const editBtn = document.createElement('button'); editBtn.textContent='Edit'; editBtn.addEventListener('click', ()=>{
      const val = prompt('Edit title', t.title);
      if (val && val.trim() && val.trim() !== t.title) { edit(t.id, val.trim()); render(filter); }
    });
    const delBtn = document.createElement('button'); delBtn.textContent='Delete'; delBtn.className='danger'; delBtn.addEventListener('click', ()=>{ remove(t.id); render(filter); });
    actions.appendChild(editBtn); actions.appendChild(delBtn);
    li.appendChild(cb); li.appendChild(content); li.appendChild(actions);
    list.appendChild(li);
  }
  empty.style.display = filtered.length ? 'none' : 'block';
}

function wire() {
  const form = document.getElementById('task-form');
  const title = document.getElementById('title');
  const desc = document.getElementById('desc');
  const due = document.getElementById('due');
  const pr = document.getElementById('priority');
  const filterSel = document.getElementById('filter');
  const clearBtn = document.getElementById('clear-completed');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const t = title.value.trim(); if(!t) return;
    add({ title: t, description: desc.value.trim(), dueDate: due.value, priority: pr.value });
    title.value=''; desc.value=''; due.value=''; pr.value='medium';
    render(filterSel.value);
  });
  filterSel.addEventListener('change', ()=> render(filterSel.value));
  clearBtn.addEventListener('click', ()=> { clearCompleted(); render(filterSel.value); });
}

load(); wire(); render('all');
