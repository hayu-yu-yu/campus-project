const Store = {
  key: "riverfish_ai_v1",
  read() {
    try { return JSON.parse(localStorage.getItem(this.key)) || {}; }
    catch { return {}; }
  },
  write(data) { localStorage.setItem(this.key, JSON.stringify(data)); },
  get(name, fallback=[]) { const d=this.read(); return d[name] ?? fallback; },
  set(name, value) { const d=this.read(); d[name]=value; this.write(d); },
  add(name, item) { const items=this.get(name, []); items.unshift({...item,id:Date.now()}); this.set(name,items); return items; },
  remove(name,id) { this.set(name,this.get(name,[]).filter(x=>x.id!==id)); }
};
