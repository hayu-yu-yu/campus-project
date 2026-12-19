const Competitor = {
  suggestions(items) {
    return items.map(x=>({ ...x, action:`觀察重點：${x.idea}` }));
  }
};