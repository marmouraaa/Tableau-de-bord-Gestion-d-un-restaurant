
const defaultMenu = [
    { id: 1, name: 'Mlawi', cat: 'Petit-déjeuner', price: 8, available: 1, desc: 'Crêpe tunisienne servie avec harissa, thon et œufs.' },
    { id: 2, name: 'Chakchouka aux Œufs', cat: 'Petit-déjeuner', price: 12, available: 1, desc: 'Poêlée de tomates et poivrons avec des œufs frais.' },
    { id: 3, name: 'Assida Bsisa', cat: 'Petit-déjeuner', price: 7, available: 1, desc: 'Crème sucrée traditionnelle faite avec de la bsisa.' },
    { id: 4, name: 'Couscous', cat: 'Entrées', price: 25, available: 1, desc: 'Un plat emblématique à base de semoule et de légumes.' },
    { id: 5, name: 'Brik', cat: 'Entrées', price: 8, available: 1, desc: 'Feuilleté frit garni d\'œufs, de thon et d\'épices.' },
    { id: 6, name: 'Tajine Tunisien', cat: 'Entrées', price: 15, available: 1, desc: 'Mélange d\'œufs, pommes de terre et viande hachée.' },
    { id: 7, name: 'Kamounia', cat: 'Entrées', price: 22, available: 1, desc: 'Ragoût de viande parfumé au cumin.' },
    { id: 8, name: 'Lablabi', cat: 'Entrées', price: 10, available: 1, desc: 'Soupe de pois chiches servie avec du pain.' },
    { id: 9, name: 'Fricassé', cat: 'Entrées', price: 5, available: 1, desc: 'Beignets salés garnis de thon, œufs et olives.' },
    { id: 10, name: 'Espresso', cat: 'Boissons', price: 3, available: 1, desc: 'Café noir intense et aromatique.' },
    { id: 11, name: 'Cappuccino', cat: 'Boissons', price: 5, available: 1, desc: 'Café avec une mousse de lait onctueuse.' },
    { id: 12, name: 'Thé à la Menthe', cat: 'Boissons', price: 4, available: 1, desc: 'Thé chaud aromatisé à la menthe fraîche.' },
    { id: 13, name: 'Chocolat Chaud', cat: 'Boissons', price: 6, available: 1, desc: 'Boisson chaude au chocolat.' },
    { id: 14, name: 'Banatage', cat: 'Desserts', price: 5, available: 1, desc: 'Beignets traditionnels croustillants et sucrés.' },
    { id: 15, name: 'Makroud', cat: 'Desserts', price: 6, available: 1, desc: 'Pâtisserie traditionnelle fourrée aux dattes.' },
];

const defaultStock = [
    { id: 1, name: 'Semoule', qty: 50, unit: 'kg', min: 10 },
    { id: 2, name: 'Tomates', qty: 8, unit: 'kg', min: 5 },
    { id: 3, name: 'Œufs', qty: 120, unit: 'unité', min: 30 },
    { id: 4, name: 'Huile d\'olive', qty: 15, unit: 'L', min: 5 },
    { id: 5, name: 'Thon en boîte', qty: 24, unit: 'boîte', min: 10 },
    { id: 6, name: 'Harissa', qty: 3, unit: 'kg', min: 2 },
    { id: 7, name: 'Farine', qty: 4, unit: 'kg', min: 5 },
    { id: 8, name: 'Café', qty: 2, unit: 'kg', min: 3 },
    { id: 9, name: 'Pois chiches', qty: 12, unit: 'kg', min: 4 },
    { id: 10, name: 'Viande hachée', qty: 6, unit: 'kg', min: 5 },
];

const defaultOrders = [
    { id: 1001, table: 3, items: [{ name:'Couscous', qty:2, price:25 }, { name:'Thé à la Menthe', qty:2, price:4 }], total: 58, status: 'Servi', time: '12:30' },
    { id: 1002, table: 7, items: [{ name:'Brik', qty:3, price:8 }, { name:'Espresso', qty:2, price:3 }], total: 30, status: 'Payé', time: '13:05' },
    { id: 1003, table: 1, items: [{ name:'Tajine Tunisien', qty:1, price:15 }], total: 15, status: 'En préparation', time: '13:45' },
    { id: 1004, table: 5, items: [{ name:'Mlawi', qty:2, price:8 }, { name:'Cappuccino', qty:2, price:5 }], total: 26, status: 'En attente', time: '14:00' },
];

// ========================================
// WEB STORAGE — PERSISTENCE
// ========================================

function loadData(key, defaultVal) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : defaultVal;
    } catch { return defaultVal; }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch(e) { showToast('Erreur de sauvegarde locale.', 'error'); }
}

let menuData = loadData('wakalni_menu', defaultMenu);
let stockData = loadData('wakalni_stock', defaultStock);
let ordersData = loadData('wakalni_orders', defaultOrders);
let currentOrder = {};
let selectedTable = null;

// ========================================
// DOM MANIPULATION — NAVIGATION
// ========================================

function showPage(id, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    if (btn) btn.classList.add('active');
    refreshPage(id);
}

function refreshPage(id) {
    if (id === 'dashboard') renderDashboard();
    if (id === 'commandes') renderCommandes();
    if (id === 'menu') renderMenuTable();
    if (id === 'stock') renderStockTable();
    if (id === 'recettes') loadRecipes();
    if (id === 'finances') renderFinances();
}

// ========================================
// TOAST NOTIFICATIONS (Event-driven)
// ========================================

function showToast(msg, type = 'success') {
    const icons = { success:'check-circle', error:'exclamation-circle', warning:'exclamation-triangle', info:'info-circle' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<i class="fas fa-${icons[type]||'check-circle'}"></i> ${msg}`;
    document.getElementById('toastContainer').appendChild(t);
    setTimeout(() => t.remove(), 3500);
}

// ========================================
// MODAL MANAGEMENT
// ========================================

function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.getElementById(id).addEventListener('click', function outsideClick(e) {
        if (e.target === this) { closeModal(id); this.removeEventListener('click', outsideClick); }
    });
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    clearMenuForm();
}

// ========================================
// DASHBOARD
// ========================================

function renderDashboard() {
    const now = new Date();
    document.getElementById('dashDate').textContent = now.toLocaleDateString('fr-TN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

    const revenue = ordersData.reduce((s, o) => s + o.total, 0);
    const clients = ordersData.reduce((s, o) => s + o.items.reduce((a, i) => a + i.qty, 0), 0);

    document.getElementById('stat-orders').textContent = ordersData.length;
    document.getElementById('stat-revenue').textContent = revenue.toFixed(0) + ' DT';
    document.getElementById('stat-clients').textContent = clients;
    document.getElementById('stat-rating').textContent = '4.7 ★';

    const tbody = document.getElementById('recentOrdersBody');
    tbody.innerHTML = '';
    [...ordersData].reverse().slice(0, 5).forEach(o => {
        const statusMap = { 'En attente':'warning', 'En préparation':'info', 'Servi':'primary', 'Payé':'success' };
        tbody.innerHTML += `
            <tr>
                <td>#${o.id}</td>
                <td><strong>Table ${o.table}</strong></td>
                <td>${o.items.map(i=>i.name).join(', ')}</td>
                <td><strong>${o.total} DT</strong></td>
                <td><span class="badge badge-${statusMap[o.status]||'primary'}">${o.status}</span></td>
            </tr>`;
    });

    const alerts = stockData.filter(s => s.qty <= s.min);
    const alertBox = document.getElementById('stockAlerts');
    if (!alerts.length) {
        alertBox.innerHTML = '<p style="color:var(--success);padding:12px;"><i class="fas fa-check-circle"></i> Tous les stocks sont suffisants ✓</p>';
    } else {
        alertBox.innerHTML = alerts.map(s => `
            <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;background:#fde8e8;margin-bottom:8px;">
                <i class="fas fa-exclamation-triangle" style="color:var(--danger);"></i>
                <div style="flex:1;">
                    <strong style="font-size:14px;">${s.name}</strong>
                    <div style="font-size:12px;color:var(--danger);">Reste: ${s.qty} ${s.unit} (min: ${s.min})</div>
                </div>
            </div>`).join('');
    }

    loadWeather();
    loadPlatDuJour();
}

// ========================================
// API MÉTÉO — fetch() + async/await
// ========================================

async function loadWeather() {
    const card = document.getElementById('weatherCard');
    const topW = document.getElementById('topWeather');
    try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=36.8065&longitude=10.1815&current_weather=true&hourly=relative_humidity_2m,apparent_temperature,precipitation&timezone=Africa%2FTunis&wind_speed_unit=kmh');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const w = data.current_weather;
        const humidity = data.hourly?.relative_humidity_2m?.[0] ?? '—';
        const feels = data.hourly?.apparent_temperature?.[0]?.toFixed(0) ?? '—';
        const rain = data.hourly?.precipitation?.[0] ?? 0;

        const wIcon = w.weathercode <= 1 ? '☀️' : w.weathercode <= 48 ? '⛅' : '🌧️';
        const codeDesc = w.weathercode <= 1 ? 'Ensoleillé' : w.weathercode <= 48 ? 'Nuageux' : 'Pluie possible';

        card.innerHTML = `
            <div class="w-icon">${wIcon}</div>
            <div style="flex:1;">
                <div class="w-city">Tunis, Ariana</div>
                <div class="w-temp">${Math.round(w.temperature)}°C</div>
                <div class="w-desc">${codeDesc} · Vent ${Math.round(w.windspeed)} km/h</div>
                <div class="w-details">
                    <span><i class="fas fa-tint"></i> Humidité ~${humidity}%</span>
                    <span><i class="fas fa-thermometer-half"></i> Ressenti ${feels}°C</span>
                    <span><i class="fas fa-cloud-rain"></i> Pluie ${rain}mm</span>
                </div>
            </div>
            <div style="text-align:right;opacity:0.8;font-size:13px;">
                <div>Recommandation pour le menu :</div>
                <div style="font-weight:600;margin-top:4px;">${w.temperature > 28 ? '🥤 Proposer boissons fraîches & salades' : w.temperature < 18 ? '🍲 Idéal pour soupes & plats chauds' : '🍽️ Menu standard recommandé'}</div>
            </div>`;
        
        topW.innerHTML = `${wIcon} <span>Tunis : ${Math.round(w.temperature)}°C · ${codeDesc}</span>`;
        saveData('wakalni_weather', { temp: Math.round(w.temperature), desc: codeDesc, icon: wIcon, saved: Date.now() });
    } catch (err) {
        const cached = loadData('wakalni_weather', null);
        if (cached) {
            card.innerHTML = `<div class="w-icon">${cached.icon}</div><div><div class="w-city">Tunis (cache)</div><div class="w-temp">${cached.temp}°C</div><div class="w-desc">${cached.desc}</div></div>`;
            topW.innerHTML = `${cached.icon} <span>${cached.temp}°C (cache)</span>`;
        } else {
            card.innerHTML = `<div style="color:#fde8d8;padding:10px;"><i class="fas fa-wifi"></i> Météo indisponible (hors-ligne)</div>`;
            topW.textContent = 'Météo indisponible';
        }
    }
}

// ========================================
// API PLAT DU JOUR — Quotation API (async)
// ========================================

async function loadPlatDuJour() {
    const box = document.getElementById('platDuJour');
    const menus = ['Couscous Royal', 'Tajine Tunisien', 'Mloukhia', 'Kamounia', 'Ojja Merguez'];
    const today = new Date().getDay();
    const plat = menus[today % menus.length];

    try {
        const res = await fetch('https://api.quotable.io/random?tags=food,life,success&maxLength=120');
        if (!res.ok) throw new Error();
        const q = await res.json();
        box.innerHTML = `
            <div style="display:flex;align-items:flex-start;gap:20px;flex-wrap:wrap;">
                <div style="flex:1;min-width:200px;">
                    <div style="font-size:13px;color:var(--text3);margin-bottom:6px;">Plat recommandé pour aujourd'hui :</div>
                    <div style="font-family:'Playfair Display',serif;font-size:24px;color:var(--primary);font-weight:700;">${plat}</div>
                    <div style="margin-top:12px;font-size:13px;color:var(--text2);">
                        <i class="fas fa-quote-left" style="opacity:0.4;margin-right:6px;"></i>
                        ${q.content}
                        <i class="fas fa-quote-right" style="opacity:0.4;margin-left:6px;"></i>
                    </div>
                    <div style="font-size:12px;color:var(--text3);margin-top:6px;">— ${q.author}</div>
                </div>
                <div style="background:var(--primary-pale);border-radius:12px;padding:16px;min-width:180px;">
                    <div style="font-size:12px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;">Prix suggéré</div>
                    <div style="font-family:'Playfair Display',serif;font-size:28px;color:var(--primary);">${menuData.find(m=>m.name===plat)?.price || '—'} DT</div>
                    <button class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="showPage('commandes',document.querySelector('[data-page=commandes]'))">
                        <i class="fas fa-receipt"></i> Passer commande
                    </button>
                </div>
            </div>`;
    } catch {
        box.innerHTML = `
            <div>
                <div style="font-size:13px;color:var(--text3);">Plat du jour :</div>
                <div style="font-family:'Playfair Display',serif;font-size:24px;color:var(--primary);">${plat}</div>
            </div>`;
    }
}

// ========================================
// COMMANDES — Gestion des tables
// ========================================

function renderCommandes() {
    const grid = document.getElementById('tablesGrid');
    const occupiedTables = [...new Set(ordersData.filter(o => o.status !== 'Payé').map(o => o.table))];
    grid.innerHTML = '';
    for (let i = 1; i <= 15; i++) {
        const occupied = occupiedTables.includes(i);
        const orders = ordersData.filter(o => o.table === i && o.status !== 'Payé');
        const total = orders.reduce((s, o) => s + o.total, 0);
        grid.innerHTML += `
            <div class="table-card ${occupied ? 'occupied' : ''}" onclick="selectTable(${i})">
                <div class="t-num">${i}</div>
                <div class="t-status">
                    ${occupied ? `<span class="badge badge-warning"><i class="fas fa-user"></i> Occupée</span>` : `<span class="badge badge-success"><i class="fas fa-check"></i> Libre</span>`}
                </div>
                ${occupied ? `<div class="t-amount">${total} DT</div>` : ''}
            </div>`;
    }
    renderOrdersHistory();
}

function selectTable(num) {
    selectedTable = num;
    currentOrder = {};
    document.getElementById('selectedTableNum').textContent = num;
    document.getElementById('orderLayout').style.display = 'grid';
    document.querySelectorAll('.table-card').forEach((c, i) => c.classList.toggle('selected', i + 1 === num));

    const cats = ['Tout', ...new Set(menuData.map(m => m.cat))];
    document.getElementById('orderCatTabs').innerHTML = cats.map((c, i) =>
        `<button class="cat-tab ${i===0?'active':''}" onclick="filterOrderMenu('${c}',this)">${c}</button>`
    ).join('');
    filterOrderMenu('Tout');
}

function filterOrderMenu(cat, btn) {
    if (btn) { document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active')); btn.classList.add('active'); }
    const items = cat === 'Tout' ? menuData.filter(m => m.available) : menuData.filter(m => m.cat === cat && m.available);
    document.getElementById('menuItemsGrid').innerHTML = items.map(m => `
        <div class="menu-item-btn" onclick="addToOrder(${m.id})">
            <div class="item-name">${m.name}</div>
            <div class="item-price">${m.price} DT</div>
            <div class="item-cat">${m.cat}</div>
        </div>`).join('');
}

function addToOrder(menuId) {
    const item = menuData.find(m => m.id === menuId);
    if (!item) return;
    if (!currentOrder[menuId]) currentOrder[menuId] = { ...item, qty: 0 };
    currentOrder[menuId].qty++;
    renderOrderPanel();
    showToast(`${item.name} ajouté !`, 'info');
}

function changeQty(menuId, delta) {
    if (!currentOrder[menuId]) return;
    currentOrder[menuId].qty += delta;
    if (currentOrder[menuId].qty <= 0) delete currentOrder[menuId];
    renderOrderPanel();
}

function renderOrderPanel() {
    const list = document.getElementById('orderItemsList');
    const items = Object.values(currentOrder);
    if (!items.length) {
        list.innerHTML = '<p style="text-align:center;color:var(--text3);padding:20px;font-size:13px;"><i class="fas fa-shopping-basket" style="display:block;font-size:28px;margin-bottom:8px;"></i>Aucun plat sélectionné</p>';
    } else {
        list.innerHTML = items.map(i => `
            <div class="order-item">
                <div class="oi-name">${i.name}</div>
                <div class="oi-qty">
                    <button onclick="changeQty(${i.id},-1)">−</button>
                    <span>${i.qty}</span>
                    <button onclick="changeQty(${i.id},1)">+</button>
                </div>
                <div class="oi-price">${(i.price * i.qty).toFixed(2)} DT</div>
            </div>`).join('');
    }
    const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = sub * 0.18;
    document.getElementById('ot-sub').textContent = sub.toFixed(2) + ' DT';
    document.getElementById('ot-tax').textContent = tax.toFixed(2) + ' DT';
    document.getElementById('ot-total').textContent = (sub + tax).toFixed(2) + ' DT';
}

function confirmOrder() {
    const items = Object.values(currentOrder);
    if (!items.length) { showToast('Aucun plat dans la commande !', 'warning'); return; }
    if (!selectedTable) { showToast('Veuillez sélectionner une table.', 'warning'); return; }
    const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
    const newOrder = {
        id: Date.now(),
        table: selectedTable,
        items: items.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
        total: parseFloat((sub * 1.18).toFixed(2)),
        status: 'En attente',
        time: new Date().toLocaleTimeString('fr-TN', { hour:'2-digit', minute:'2-digit' })
    };
    ordersData.push(newOrder);
    saveData('wakalni_orders', ordersData);
    currentOrder = {};
    renderOrderPanel();
    renderOrdersHistory();
    renderCommandes();
    showToast(`Commande #${newOrder.id} créée pour Table ${selectedTable} ✓`, 'success');
    closeOrderPanel();
}

function clearOrder() { currentOrder = {}; renderOrderPanel(); }

function closeOrderPanel() {
    document.getElementById('orderLayout').style.display = 'none';
    selectedTable = null;
    document.querySelectorAll('.table-card').forEach(c => c.classList.remove('selected'));
}

function renderOrdersHistory() {
    const tbody = document.getElementById('ordersHistoryBody');
    const q = document.getElementById('orderSearch')?.value.toLowerCase() || '';
    const sf = document.getElementById('orderStatusFilter')?.value || '';
    const filtered = ordersData.filter(o => {
        const match = o.id.toString().includes(q) || o.items.some(i => i.name.toLowerCase().includes(q));
        const statusOk = !sf || o.status === sf;
        return match && statusOk;
    });
    const statusMap = { 'En attente':'warning', 'En préparation':'info', 'Servi':'primary', 'Payé':'success' };
    tbody.innerHTML = filtered.length ? filtered.reverse().map(o => `
        <tr>
            <td>#${o.id}</td>
            <td>Table ${o.table}</td>
            <td>${o.items.map(i=>`${i.qty}× ${i.name}`).join(', ')}</td>
            <td><strong>${o.total} DT</strong></td>
            <td>
                <select class="badge" style="border:none;background:transparent;cursor:pointer;padding:4px 8px;" 
                    onchange="updateOrderStatus(${o.id},this.value)">
                    ${['En attente','En préparation','Servi','Payé'].map(s=>`<option${s===o.status?' selected':''}>${s}</option>`).join('')}
                </select>
            </td>
            <td>${o.time}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteOrder(${o.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;padding:20px;color:var(--text3);">Aucune commande trouvée.</td></tr>';
}

function filterOrders() { renderOrdersHistory(); }

function updateOrderStatus(id, status) {
    const o = ordersData.find(o => o.id === id);
    if (o) { o.status = status; saveData('wakalni_orders', ordersData); showToast('Statut mis à jour.', 'success'); renderCommandes(); }
}

function deleteOrder(id) {
    ordersData = ordersData.filter(o => o.id !== id);
    saveData('wakalni_orders', ordersData);
    renderOrdersHistory();
    renderCommandes();
    showToast('Commande supprimée.', 'warning');
}

function exportOrdersCSV() {
    const headers = ['ID','Table','Plats','Total (DT)','Statut','Heure'];
    const rows = ordersData.map(o => [o.id, `Table ${o.table}`, o.items.map(i=>`${i.qty}x${i.name}`).join(' | '), o.total, o.status, o.time]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    downloadFile('commandes_wakalni.csv', csv, 'text/csv');
    showToast('Export CSV téléchargé.', 'success');
}

function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
}

// ========================================
// MENU CRUD + VALIDATION
// ========================================

function renderMenuTable() {
    const q = document.getElementById('menuSearch')?.value.toLowerCase() || '';
    const cf = document.getElementById('menuCatFilter')?.value || '';
    const data = menuData.filter(m => {
        return (!q || m.name.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q))
            && (!cf || m.cat === cf);
    });
    document.getElementById('menuTableBody').innerHTML = data.length ? data.map(m => `
        <tr>
            <td><strong>${m.name}</strong><div style="font-size:12px;color:var(--text3);">${m.desc?.slice(0,50)}${m.desc?.length>50?'…':''}</div></td>
            <td><span class="badge badge-primary">${m.cat}</span></td>
            <td><strong>${m.price} DT</strong></td>
            <td>
                <span class="badge ${m.available ? 'badge-success' : 'badge-danger'}">
                    ${m.available ? '<i class="fas fa-check"></i> Oui' : '<i class="fas fa-times"></i> Non'}
                </span>
            </td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="editMenuItem(${m.id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteMenuItem(${m.id})" style="margin-left:4px;"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;padding:20px;color:var(--text3);">Aucun plat trouvé.</td></tr>';
}

function filterMenu() { renderMenuTable(); }

function openMenuModal(id) {
    clearMenuForm();
    document.getElementById('menuModalTitle').textContent = id ? 'Modifier Plat' : 'Ajouter un Plat';
    if (id) {
        const m = menuData.find(x => x.id === id);
        document.getElementById('menuEditId').value = id;
        document.getElementById('menuName').value = m.name;
        document.getElementById('menuCat').value = m.cat;
        document.getElementById('menuPrice').value = m.price;
        document.getElementById('menuAvail').value = m.available;
        document.getElementById('menuDesc').value = m.desc || '';
    }
    openModal('menuModal');
}

function editMenuItem(id) { openMenuModal(id); }

function clearMenuForm() {
    ['menuEditId','menuName','menuPrice','menuDesc'].forEach(id => { const el = document.getElementById(id); if(el) el.value = ''; });
    const cat = document.getElementById('menuCat'); if(cat) cat.value = '';
    document.querySelectorAll('.error-msg').forEach(e => e.classList.remove('show'));
    document.querySelectorAll('.error').forEach(e => e.classList.remove('error'));
}

function validateMenuForm() {
    let ok = true;
    const name = document.getElementById('menuName').value.trim();
    const cat = document.getElementById('menuCat').value;
    const price = parseFloat(document.getElementById('menuPrice').value);
    
    const show = (field, errId, condition) => {
        document.getElementById(field).classList.toggle('error', condition);
        document.getElementById(errId).classList.toggle('show', condition);
        if (condition) ok = false;
    };
    show('menuName', 'menuNameErr', !name || name.length < 2);
    show('menuCat', 'menuCatErr', !cat);
    show('menuPrice', 'menuPriceErr', isNaN(price) || price <= 0);
    return ok;
}

function saveMenuItem() {
    if (!validateMenuForm()) { showToast('Veuillez corriger les erreurs.', 'error'); return; }
    const editId = document.getElementById('menuEditId').value;
    const item = {
        id: editId ? parseInt(editId) : Date.now(),
        name: document.getElementById('menuName').value.trim(),
        cat: document.getElementById('menuCat').value,
        price: parseFloat(document.getElementById('menuPrice').value),
        available: parseInt(document.getElementById('menuAvail').value),
        desc: document.getElementById('menuDesc').value.trim()
    };
    if (editId) {
        const idx = menuData.findIndex(m => m.id === parseInt(editId));
        if (idx >= 0) menuData[idx] = item;
        showToast(`"${item.name}" modifié avec succès.`, 'success');
    } else {
        menuData.push(item);
        showToast(`"${item.name}" ajouté au menu.`, 'success');
    }
    saveData('wakalni_menu', menuData);
    closeModal('menuModal');
    renderMenuTable();
}

function deleteMenuItem(id) {
    const m = menuData.find(x => x.id === id);
    if (!confirm(`Supprimer "${m?.name}" ?`)) return;
    menuData = menuData.filter(x => x.id !== id);
    saveData('wakalni_menu', menuData);
    renderMenuTable();
    showToast('Plat supprimé.', 'warning');
}

// ========================================
// STOCK CRUD + VALIDATION
// ========================================

function renderStockTable() {
    const q = document.getElementById('stockSearch')?.value.toLowerCase() || '';
    const data = stockData.filter(s => !q || s.name.toLowerCase().includes(q));
    document.getElementById('stockTableBody').innerHTML = data.map(s => {
        const pct = Math.min(100, Math.round((s.qty / Math.max(s.qty, s.min * 2)) * 100));
        const level = s.qty <= s.min ? 'low' : s.qty <= s.min * 1.5 ? 'med' : '';
        return `
            <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.qty}</td>
                <td>${s.unit}</td>
                <td>${s.min}</td>
                <td style="min-width:120px;">
                    <div class="stock-bar-wrap"><div class="stock-bar ${level}" style="width:${pct}%"></div></div>
                    <div style="font-size:11px;color:${level==='low'?'var(--danger)':level==='med'?'var(--warning)':'var(--success)'};margin-top:2px;">
                        ${level==='low'?'⚠ Stock bas':level==='med'?'⚡ À surveiller':'✓ OK'}
                    </div>
                </td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="editStockItem(${s.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-danger btn-sm" onclick="deleteStockItem(${s.id})" style="margin-left:4px;"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    }).join('') || '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--text3);">Aucun ingrédient trouvé.</td></tr>';
}

function filterStock() { renderStockTable(); }

function openStockModal() { document.getElementById('stockEditId').value=''; document.getElementById('stockName').value=''; document.getElementById('stockQty').value=''; document.getElementById('stockMin').value=''; openModal('stockModal'); }

function editStockItem(id) {
    const s = stockData.find(x => x.id === id);
    document.getElementById('stockEditId').value = id;
    document.getElementById('stockName').value = s.name;
    document.getElementById('stockQty').value = s.qty;
    document.getElementById('stockUnit').value = s.unit;
    document.getElementById('stockMin').value = s.min;
    openModal('stockModal');
}

function saveStockItem() {
    const name = document.getElementById('stockName').value.trim();
    const qty = parseFloat(document.getElementById('stockQty').value);
    let ok = true;
    const show = (f, e, c) => { document.getElementById(f).classList.toggle('error',c); document.getElementById(e).classList.toggle('show',c); if(c) ok=false; };
    show('stockName','stockNameErr',!name);
    show('stockQty','stockQtyErr',isNaN(qty)||qty<0);
    if (!ok) return;
    const editId = document.getElementById('stockEditId').value;
    const item = { id: editId?parseInt(editId):Date.now(), name, qty, unit: document.getElementById('stockUnit').value, min: parseFloat(document.getElementById('stockMin').value)||0 };
    if (editId) { const idx = stockData.findIndex(s=>s.id===parseInt(editId)); if(idx>=0) stockData[idx]=item; }
    else stockData.push(item);
    saveData('wakalni_stock', stockData);
    closeModal('stockModal');
    renderStockTable();
    showToast('Stock mis à jour.', 'success');
}

function deleteStockItem(id) {
    const s = stockData.find(x=>x.id===id);
    if (!confirm(`Supprimer "${s?.name}" ?`)) return;
    stockData = stockData.filter(x=>x.id!==id);
    saveData('wakalni_stock',stockData);
    renderStockTable();
    showToast('Ingrédient supprimé.','warning');
}

// ========================================
// RECETTES — API REST (TheMealDB)
// ========================================

async function loadRecipes() {
    const box = document.getElementById('recipeSuggestions');
    box.innerHTML = '<div class="loading"><div class="spinner"></div> Chargement des recettes…</div>';

    const keywords = ['chicken','lamb','fish','vegetable','beef'];
    const picks = keywords.sort(() => Math.random()-0.5).slice(0,4);

    try {
        const results = await Promise.all(picks.map(kw =>
            fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${kw}`).then(r => r.json())
        ));
        const meals = results.flatMap(r => r.meals || []).slice(0, 4);
        if (!meals.length) throw new Error('no results');
        box.innerHTML = meals.map(m => `
            <div class="recipe-card">
                <div class="recipe-icon"><i class="fas fa-utensils"></i></div>
                <div>
                    <h4>${m.strMeal}</h4>
                    <p>${m.strCategory} · ${m.strArea}</p>
                    <div class="recipe-meta">
                        <span><i class="fas fa-globe"></i> ${m.strArea}</span>
                        <span><i class="fas fa-tag"></i> ${m.strCategory}</span>
                    </div>
                </div>
            </div>`).join('');
        showToast('Recettes chargées depuis TheMealDB.', 'info');
    } catch(e) {
        const fallback = [
            { n:'Couscous Traditionnel', c:'Plat principal', a:'Tunisie', i:'🍲' },
            { n:'Brik au Thon', c:'Entrée', a:'Tunisie', i:'🥙' },
            { n:'Mloukhia', c:'Plat mijoté', a:'Tunisie', i:'🥬' },
            { n:'Tajine au Four', c:'Plat principal', a:'Tunisie', i:'🫕' },
        ];
        box.innerHTML = fallback.map(m => `
            <div class="recipe-card">
                <div class="recipe-icon">${m.i}</div>
                <div>
                    <h4>${m.n}</h4>
                    <p>${m.c} · ${m.a}</p>
                    <div class="recipe-meta"><span><i class="fas fa-globe"></i> ${m.a}</span></div>
                </div>
            </div>`).join('');
    }
    initChat();
}

// ========================================
// ASSISTANT IA — Chat
// ========================================

const chatHistory = [];

function initChat() {
    if (chatHistory.length) return;
    addChatMessage('assistant', 'Bonjour ! Je suis votre Chef IA Wakalni 👨‍🍳 Je peux vous suggérer des recettes tunisiennes, vous conseiller sur la gestion du stock, ou vous donner des idées pour le menu. Comment puis-je vous aider ?');
}

function addChatMessage(role, text) {
    const time = new Date().toLocaleTimeString('fr-TN', { hour:'2-digit', minute:'2-digit' });
    chatHistory.push({ role, content: text });
    const box = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.innerHTML = `<div class="bubble">${text.replace(/\n/g,'<br>')}</div><div class="meta">${time}</div>`;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

async function sendChat() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;
    input.value = '';
    addChatMessage('user', msg);

    const lowerMsg = msg.toLowerCase();
    const stockLow = stockData.filter(s => s.qty <= s.min);
    const localResponses = [
        { keywords: ['stock','manque','rupture'], reply: stockLow.length
            ? `⚠️ Stock critique détecté :\n${stockLow.map(s=>`• ${s.name}: ${s.qty} ${s.unit} (min: ${s.min})`).join('\n')}\n\nJe vous recommande de commander ces ingrédients en priorité.`
            : '✅ Tous vos stocks sont au-dessus des seuils minimaux. Aucune alerte en ce moment.' },
        { keywords: ['plat','menu','recommande','suggestion'], reply: `🍽️ Voici mes suggestions pour aujourd'hui basées sur votre stock :\n• Couscous Royal (stock semoule OK)\n• Brik au Thon (thon disponible)\n• Lablabi (pois chiches en stock)\n\nVoulez-vous que j'adapte selon vos stocks actuels ?` },
        { keywords: ['chiffre','revenu','vente','argent'], reply: `💰 Chiffre d'affaires du jour : ${ordersData.reduce((s,o)=>s+o.total,0).toFixed(2)} DT\nNombre de commandes : ${ordersData.length}\nPanier moyen : ${(ordersData.reduce((s,o)=>s+o.total,0)/Math.max(ordersData.length,1)).toFixed(2)} DT` },
        { keywords: ['bonjour','salut','hello','bonsoir'], reply: '👋 Bonjour chef ! Je suis prêt à vous assister. Que souhaitez-vous savoir sur votre restaurant ?' },
    ];

    const local = localResponses.find(r => r.keywords.some(k => lowerMsg.includes(k)));
    if (local) {
        await new Promise(r => setTimeout(r, 500));
        addChatMessage('assistant', local.reply);
        return;
    }

    addChatMessage('assistant', 'Je suis désolé, je n\'ai pas bien compris. Pouvez-vous préciser votre demande concernant le stock, le menu ou les finances ?');
}

// ========================================
// FINANCES
// ========================================

function renderFinances() {
    const rev = ordersData.reduce((s, o) => s + o.total, 0);
    const dep = rev * 0.62;
    const profit = rev - dep;
    const basket = rev / Math.max(ordersData.length, 1);

    document.getElementById('fin-rev').textContent = rev.toFixed(0) + ' DT';
    document.getElementById('fin-dep').textContent = dep.toFixed(0) + ' DT';
    document.getElementById('fin-profit').textContent = profit.toFixed(0) + ' DT';
    document.getElementById('fin-basket').textContent = basket.toFixed(1) + ' DT';

    const catRevs = {};
    ordersData.forEach(o => o.items.forEach(i => {
        const m = menuData.find(x => x.name === i.name);
        const cat = m?.cat || 'Autre';
        catRevs[cat] = (catRevs[cat] || 0) + i.price * i.qty;
    }));
    const maxCatRev = Math.max(...Object.values(catRevs), 1);
    const catColors = { 'Entrées':'#8B2500', 'Boissons':'#1a5c9e', 'Petit-déjeuner':'#b8860b', 'Desserts':'#1d6a40', 'Autre':'#888' };

    document.getElementById('revenueByCategory').innerHTML = Object.entries(catRevs)
        .sort((a, b) => b[1] - a[1])
        .map(([cat, val]) => `
            <div class="prog-item">
                <div class="prog-dot" style="background:${catColors[cat]||'#888'}"></div>
                <div class="prog-label">${cat}</div>
                <div class="prog-bar-wrap"><div class="prog-bar" style="width:${(val/maxCatRev*100).toFixed(0)}%;background:${catColors[cat]||'#888'}"></div></div>
                <div class="prog-val">${val.toFixed(0)} DT</div>
            </div>`).join('') || '<p style="color:var(--text3);">Aucune donnée.</p>';

    const dishCounts = {};
    ordersData.forEach(o => o.items.forEach(i => {
        dishCounts[i.name] = (dishCounts[i.name] || 0) + i.qty;
    }));
    const top5 = Object.entries(dishCounts).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const maxCount = Math.max(...top5.map(x=>x[1]), 1);
    document.getElementById('topDishes').innerHTML = top5.map(([name, count], idx) => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);font-size:14px;">
            <div style="width:24px;height:24px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;">${idx+1}</div>
            <div style="flex:1;">${name}</div>
            <div class="prog-bar-wrap" style="width:80px;"><div class="prog-bar" style="width:${(count/maxCount*100).toFixed(0)}%;background:var(--primary);"></div></div>
            <div style="min-width:50px;text-align:right;font-weight:600;">${count}×</div>
        </div>`).join('') || '<p style="color:var(--text3);">Aucune commande.</p>';

    const today = new Date();
    const month = today.toISOString().slice(0, 7);
    document.getElementById('repFrom').value = month + '-01';
    document.getElementById('repTo').value = today.toISOString().slice(0, 10);
}

function filterByDate() {
    const from = document.getElementById('repFrom').value;
    const to = document.getElementById('repTo').value;
    showToast(`Rapport du ${from} au ${to} disponible.`, 'info');
}

function exportReport() {
    const report = {
        genere_le: new Date().toISOString(),
        restaurant: 'Wakalni',
        resume: {
            commandes: ordersData.length,
            revenu_total: ordersData.reduce((s,o)=>s+o.total,0).toFixed(2),
            clients_estimes: ordersData.reduce((s,o)=>s+o.items.reduce((a,i)=>a+i.qty,0),0)
        },
        commandes: ordersData,
        stock: stockData,
        menu: menuData
    };
    downloadFile('rapport_wakalni.json', JSON.stringify(report, null, 2), 'application/json');
    showToast('Rapport JSON exporté.', 'success');
}

// ========================================
// INIT
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
        }
    });

    const lastPage = sessionStorage.getItem('wakalni_last_page');
    if (lastPage && document.querySelector(`[data-page="${lastPage}"]`)) {
        showPage(lastPage, document.querySelector(`[data-page="${lastPage}"]`));
    }

    document.querySelectorAll('nav button').forEach(btn => {
        btn.addEventListener('click', () => sessionStorage.setItem('wakalni_last_page', btn.dataset.page));
    });

    setInterval(() => {
        if (document.getElementById('page-dashboard').classList.contains('active')) {
            loadWeather();
        }
    }, 60000);
});