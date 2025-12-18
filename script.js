/* script.js - shared behaviors: nav active link, resource search & filter, local form save */
document.addEventListener('DOMContentLoaded',function(){
  // Nav active link
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(a=>{
    if(a.href === location.href || location.href.includes(a.getAttribute('data-match'))){
      a.classList.add('active');
    }
  });

  // Resources page: search & filter functionality
  const resourcesListEl = document.getElementById('resources-list');
  if(resourcesListEl){
    const resources = [
      {org:'Harvesters Food Network', desc:'Free food assistance programs', contact:'https://harvesters.org', category:'Food'},
      {org:'KC Women\'s Empowerment Center', desc:'Training & support for women entrepreneurs', contact:'#', category:'Education'},
      {org:'Hope Outreach Center', desc:'Family and youth mentoring services', contact:'#', category:'Social Services'},
      {org:'GreenGrow KC', desc:'Sustainability & gardening education', contact:'#', category:'Environment'}
    ];
    // render function
    function renderResources(list){
      resourcesListEl.innerHTML = '';
      if(list.length === 0){
        resourcesListEl.innerHTML = '<p class="small">No results found.</p>';
        return;
      }
      list.forEach(r=>{
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `<h3 style="margin:0 0 6px 0">${r.org}</h3>
          <p class="small">${r.desc}</p>
          <p class="small"><strong>Category:</strong> ${r.category} &nbsp;•&nbsp; <a href="${r.contact}" target="_blank" rel="noopener">Visit</a></p>`;
        resourcesListEl.appendChild(div);
      });
    }
    renderResources(resources);

    const qInput = document.getElementById('q');
    const catSelect = document.getElementById('category');
    function filter(){
      const q = qInput.value.trim().toLowerCase();
      const cat = catSelect.value;
      const filtered = resources.filter(r=>{
        const matchQ = r.org.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
        const matchCat = cat === 'All' || r.category === cat;
        return matchQ && matchCat;
      });
      renderResources(filtered);
    }
    if(qInput) qInput.addEventListener('input', filter);
    if(catSelect) catSelect.addEventListener('change', filter);
  }

  // Submit page: local save (replace with server or Google Form embed as needed)
  const submitForm = document.getElementById('submit-resource-form');
  if(submitForm){
    submitForm.addEventListener('submit',function(e){
      e.preventDefault();
      const data = {
        name: this.name.value.trim(),
        description: this.description.value.trim(),
        contact: this.contact.value.trim(),
        website: this.website.value.trim(),
        category: this.category.value
      };
      // Save to localStorage (demo) — replace with fetch() to server endpoint or Google Form action
      const saved = JSON.parse(localStorage.getItem('submittedResources')||'[]');
      saved.push(Object.assign(data,{submittedAt:new Date().toISOString()}));
      localStorage.setItem('submittedResources', JSON.stringify(saved));
      alert('Thank you! Resource submitted (saved locally). Replace this with a Google Form or server endpoint for production.');
      this.reset();
    });
  }

});
