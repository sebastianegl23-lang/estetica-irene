/**
 * Estética Unisex Irene - Frontend Client Application
 * Soporta Servidor Local (Python REST API) y GitHub Pages (localStorage),
 * Horarios coherentes con día/hora actual, Pago Unificado (Cita + Productos),
 * Métodos Electrónicos (Tarjeta, SPEI, PayPal) + Físico y Firma Digital SHA-256.
 */

const SEED_DATA = {
  products: [
    { id: 1, name: "Shampoo Matizador Rubio Radiante 500ml", category: "Cuidado Capilar", price: 480.00, stock: 15, description: "Fórmula profesional violeta que neutraliza visos amarillos y nutre el cabello teñido o decolorado.", image_url: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500&auto=format&fit=crop&q=60" },
    { id: 2, name: "Tratamiento Reparador Olaplex Hair Perfector", category: "Cuidado Capilar", price: 650.00, stock: 12, description: "Reconstruye los enlaces rotos del cabello dañados por procesos químicos y térmicos.", image_url: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=500&auto=format&fit=crop&q=60" },
    { id: 3, name: "Aceite de Argán Puro Reestructurante 100ml", category: "Cuidado Capilar", price: 390.00, stock: 18, description: "Aporta brillo sublime, suavidad de terciopelo y control de frizz sin sensación pesada.", image_url: "https://images.unsplash.com/photo-1608248597359-07b9737976fe?w=500&auto=format&fit=crop&q=60" },
    { id: 4, name: "Mascarilla de Hidratación Profunda con Keratina", category: "Cuidado Capilar", price: 420.00, stock: 14, description: "Tratamiento intensivo para cabellos secos o procesados con aminoácidos esenciales.", image_url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=60" },
    { id: 5, name: "Cera Fijadora Mate para Caballero Elegance", category: "Barbería & Caballero", price: 230.00, stock: 25, description: "Fijación fuerte y duradera con acabado natural mate sin residuos ni grasa.", image_url: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=500&auto=format&fit=crop&q=60" },
    { id: 6, name: "Aceite Nutritivo para Barba con Vitamina E", category: "Barbería & Caballero", price: 280.00, stock: 20, description: "Humecta la piel bajo la barba, suaviza el vello facial y deja un aroma amaderado fresco.", image_url: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6d?w=500&auto=format&fit=crop&q=60" },
    { id: 7, name: "Serum Rejuvenecedor Vitamina C + Ácido Hialurónico", category: "Cuidado Facial", price: 490.00, stock: 10, description: "Potente antioxidante que unifica el tono de piel, reduce líneas finas e ilumina el rostro.", image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=60" },
    { id: 8, name: "Protector Solar Toque Seco FPS 50+ Facial", category: "Cuidado Facial", price: 390.00, stock: 15, description: "Protección alta contra rayos UVA/UVB con textura ultra ligera de rápida absorción.", image_url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&auto=format&fit=crop&q=60" },
    { id: 9, name: "Esmalte Gel Semipermanente 21 Días Rojo Pasión", category: "Uñas & Spa", price: 160.00, stock: 30, description: "Larga duración con brillo espejo resistente a astilladuras para secado en lámpara UV/LED.", image_url: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=500&auto=format&fit=crop&q=60" },
    { id: 10, name: "Aceite Regenerador para Cutículas Aroma Vainilla", category: "Uñas & Spa", price: 130.00, stock: 22, description: "Nutre profundamente el nacimiento de las uñas manteniéndolas sanas e hidratadas.", image_url: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=500&auto=format&fit=crop&q=60" },
    { id: 11, name: "Protector Térmico Antifrizz L'Oréal Studio", category: "Cuidado Capilar", price: 350.00, stock: 16, description: "Escudo protector hasta 230°C para uso de secadora, plancha y tenaza moldeadora.", image_url: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&auto=format&fit=crop&q=60" },
    { id: 12, name: "Exfoliante Corporal y Facial de Café y Coco", category: "Cuidado Facial", price: 290.00, stock: 12, description: "Remueve células muertas, estimula la circulación y deja la piel renovada y luminosa.", image_url: "https://images.unsplash.com/photo-1567928805192-d35d641494b8?w=500&auto=format&fit=crop&q=60" }
  ],
  services: [
    { id: 1, name: "Corte de Cabello Dama (Lavado y Peinado Express)", category: "Cortes", price: 280.00, duration_mins: 45, description: "Diagnóstico capilar personalizado, lavado relajante con masaje craneal, corte estilizado y peinado express." },
    { id: 2, name: "Corte de Cabello Caballero & Perfilado", category: "Barbería", price: 180.00, duration_mins: 35, description: "Corte clásico o moderno degradado (fade), perfilado de contornos y aplicación de tónico refrescante." },
    { id: 3, name: "Ritual Barba Clásica con Toalla Caliente", category: "Barbería", price: 220.00, duration_mins: 40, description: "Afeitado o perfilado profesional con vaporización de toalla caliente, aceites esenciales y loción balsámica." },
    { id: 4, name: "Corte Infantil (Niña / Niño)", category: "Cortes", price: 160.00, duration_mins: 30, description: "Corte paciente y divertido adaptado a los más pequeños del hogar." },
    { id: 5, name: "Tinte Global / Retoque de Raíz", category: "Colorimetría", price: 680.00, duration_mins: 90, description: "Aplicación de tinte profesional con cobertura 100% de canas, máxima protección y brillo duradero." },
    { id: 6, name: "Efectos de Color: Balayage / Babylights / Ombré", category: "Colorimetría", price: 1650.00, duration_mins: 180, description: "Técnica avanzada de iluminación y degradado personalizado según tono de piel y estilo deseado." },
    { id: 7, name: "Alaciado Permanente con Keratina Brasileña", category: "Tratamientos", price: 1350.00, duration_mins: 150, description: "Elimina 95% del frizz, reduce volumen y aporta brillo extremo hasta por 4 meses." },
    { id: 8, name: "Botox Capilar Hidronutritivo", category: "Tratamientos", price: 580.00, duration_mins: 60, description: "Tratamiento rejuvenecedor que rellena la fibra capilar, recuperando grosor y elasticidad." },
    { id: 9, name: "Manicure Spa con Esmaltado Semipermanente", category: "Uñas & Spa", price: 340.00, duration_mins: 50, description: "Limpieza completa, exfoliación aromática, masaje y aplicación de gelish 21 días." },
    { id: 10, name: "Pedicure Clínico y Relajante Spa", category: "Uñas & Spa", price: 420.00, duration_mins: 60, description: "Hidromasaje en tina con sales relajantes, remoción de asperezas, exfoliación y esmaltado." },
    { id: 11, name: "Peinado Social & Maquillaje Profesional", category: "Eventos & Belleza", price: 950.00, duration_mins: 90, description: "Look deslumbrante para eventos, bodas o graduaciones con fijación de larga duración." },
    { id: 12, name: "Limpieza Facial Profunda con Hidratación Ultrasónica", category: "Cuidado Facial", price: 520.00, duration_mins: 60, description: "Extracción de impurezas, peeling suave ultrasónico, mascarilla nutritiva y fototerapia LED." }
  ],
  staff: [
    { id: 1, name: "Irene Mendoza", specialty: "Directora & Máster Estilista (Color y Tratamientos)" },
    { id: 2, name: "Carlos Valdés", specialty: "Especialista en Barbería, Cortes Modernos y Texturizado" },
    { id: 3, name: "Sofía Navarro", specialty: "Cosmetóloga & Máster en Uñas y Maquillaje" },
    { id: 4, name: "Cualquier Profesional Disponible", specialty: "El estilista con mejor disponibilidad inmediata" }
  ],
  announcements: [
    { id: 1, title: "¡Semana de Renovación Capilar!", content: "Obtén un 15% de descuento en Alaciados con Keratina y Botox Capilar agendando de Martes a Jueves.", badge: "Descuento Especial" },
    { id: 2, title: "Aviso de Citas para Fiestas y Graduaciones", content: "Recomendamos agendar tus servicios de peinado y maquillaje con 48 horas de anticipación para garantizar tu horario preferido.", badge: "Recomendación" },
    { id: 3, title: "Pago Unificado y Recibo Criptográfico", content: "Ahora puedes pagar tu cita y tus productos juntos en un solo pago (Tarjeta, SPEI, PayPal o en Físico) con firma digital SHA-256.", badge: "Novedad Segura" }
  ],
  appointments: [
    { id: 1, folio: "IRENE-261205-101", client_name: "María Fernanda Torres", client_phone: "5512345678", client_email: "mafer.torres@ejemplo.com", service_id: 1, staff_id: 1, service_name: "Corte de Cabello Dama (Lavado y Peinado Express)", staff_name: "Irene Mendoza", appointment_date: "2026-12-06", appointment_time: "10:00", total_amount: 280.00, payment_method: "Pago en Físico (En Sucursal)", payment_status: "Pendiente de Pago al Asistir / Recoger", notes: "Prefiere corte degrafilado", status: "Confirmada" },
    { id: 2, folio: "IRENE-261205-102", client_name: "Alejandro Morales", client_phone: "5587654321", client_email: "alex.morales@ejemplo.com", service_id: 2, staff_id: 2, service_name: "Corte de Cabello Caballero & Perfilado", staff_name: "Carlos Valdés", appointment_date: "2026-12-06", appointment_time: "11:00", total_amount: 180.00, payment_method: "PayPal (Pago Electrónico)", payment_status: "Pagado vía PayPal (Sandbox Simulado)", notes: "Fade con perfilado", status: "Pendiente" }
  ]
};

const isStaticHost = window.location.hostname.endsWith('github.io') || window.location.protocol === 'file:' || !window.location.port;

function initLocalStorage() {
  if (!localStorage.getItem('irene_products')) {
    localStorage.setItem('irene_products', JSON.stringify(SEED_DATA.products));
  }
  if (!localStorage.getItem('irene_services')) {
    localStorage.setItem('irene_services', JSON.stringify(SEED_DATA.services));
  }
  if (!localStorage.getItem('irene_staff')) {
    localStorage.setItem('irene_staff', JSON.stringify(SEED_DATA.staff));
  }
  if (!localStorage.getItem('irene_announcements')) {
    localStorage.setItem('irene_announcements', JSON.stringify(SEED_DATA.announcements));
  }
  if (!localStorage.getItem('irene_appointments')) {
    localStorage.setItem('irene_appointments', JSON.stringify(SEED_DATA.appointments));
  }
  if (!localStorage.getItem('irene_email_logs')) {
    localStorage.setItem('irene_email_logs', JSON.stringify([]));
  }
  if (!localStorage.getItem('irene_signed_docs')) {
    localStorage.setItem('irene_signed_docs', JSON.stringify([]));
  }
}

const state = {
  products: [],
  services: [],
  staff: [],
  announcements: [],
  cart: [],
  selectedCategory: 'Todos',
  booking: {
    serviceId: null,
    staffId: 1,
    date: null,
    time: null,
    servicePrice: 0,
    paymentMethod: 'Tarjeta',
    paypalAuthorized: false,
    paypalTxId: ''
  },
  standalonePayment: {
    method: 'Tarjeta',
    paypalAuthorized: false,
    paypalTxId: ''
  },
  latestSignedDoc: null,
  activeToastEl: null
};

document.addEventListener('DOMContentLoaded', async () => {
  initLocalStorage();
  await loadInitialData();
  setupEventListeners();
  loadCartFromStorage();
  setDefaultBookingDate();
  renderPaymentDetailsPanel('booking');
  renderSecurityCatalogInfo();
  await ensureSampleSignedDocForTesting();
  refreshVerifierDocList();
});

async function loadInitialData() {
  await Promise.all([
    fetchServices(),
    fetchStaff(),
    fetchProducts(),
    fetchAnnouncements()
  ]);
}

function getLocalTodayYYYYMMDD() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function setDefaultBookingDate() {
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const todayStr = getLocalTodayYYYYMMDD();
    dateInput.min = todayStr;
    dateInput.value = todayStr;
    state.booking.date = todayStr;
  }
}

function setupEventListeners() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ---------------- SERVICIOS ---------------- //
async function fetchServices() {
  try {
    if (!isStaticHost) {
      const res = await fetch('/api/services');
      if (res.ok) {
        const data = await res.json();
        state.services = data.services;
        renderServices();
        populateBookingServices();
        return;
      }
    }
  } catch (e) {}

  state.services = JSON.parse(localStorage.getItem('irene_services') || JSON.stringify(SEED_DATA.services));
  renderServices();
  populateBookingServices();
}

function renderServices() {
  const container = document.getElementById('servicesGrid');
  if (!container) return;

  if (state.services.length === 0) {
    container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No hay servicios registrados.</div>';
    return;
  }

  container.innerHTML = state.services.map(s => `
    <div class="service-card">
      <div>
        <div class="service-header">
          <h4 class="service-title">${escapeHtml(s.name)}</h4>
          <span class="service-price">$${formatMoney(s.price)}</span>
        </div>
        <div class="service-meta">
          <span>
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${s.duration_mins || 45} mins aprox.
          </span>
          <span>&bull;</span>
          <span>${escapeHtml(s.category)}</span>
        </div>
        <p class="service-desc">${escapeHtml(s.description || 'Atención personalizada de primera calidad.')}</p>
      </div>
      <div style="display: flex; gap: 8px; margin-top: 15px; flex-wrap: wrap;">
        <button class="btn btn-primary btn-sm" style="flex: 1; min-width: 130px;" onclick="selectServiceForBooking(${s.id})">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Agendar Cita
        </button>
        <button class="btn btn-outline btn-sm" onclick="addToQuote('service', ${s.id}, '${escapeQuote(s.name)}', ${s.price}, '${escapeQuote(s.category)}')">
          + Cotizar
        </button>
      </div>
    </div>
  `).join('');
}

function populateBookingServices() {
  const select = document.getElementById('bookingService');
  if (!select) return;

  select.innerHTML = '<option value="">-- Elige un servicio del catálogo --</option>' +
    state.services.map(s => `
      <option value="${s.id}" data-price="${s.price}" data-duration="${s.duration_mins}">
        ${escapeHtml(s.name)} - $${formatMoney(s.price)} (${s.duration_mins} min)
      </option>
    `).join('');
}

// ---------------- ESTILISTAS / STAFF ---------------- //
async function fetchStaff() {
  try {
    if (!isStaticHost) {
      const res = await fetch('/api/staff');
      if (res.ok) {
        const data = await res.json();
        state.staff = data.staff;
        renderStaffSelect();
        return;
      }
    }
  } catch (e) {}

  state.staff = JSON.parse(localStorage.getItem('irene_staff') || JSON.stringify(SEED_DATA.staff));
  renderStaffSelect();
}

function renderStaffSelect() {
  const select = document.getElementById('bookingStaff');
  if (select) {
    select.innerHTML = state.staff.map(st => `
      <option value="${st.id}">${escapeHtml(st.name)} (${escapeHtml(st.specialty)})</option>
    `).join('');
    if (state.staff.length > 0) {
      state.booking.staffId = parseInt(select.value) || state.staff[0].id;
    }
  }
}

function getSelectedStaffObj() {
  const select = document.getElementById('bookingStaff');
  const staffId = parseInt(select ? select.value : state.booking.staffId) || 1;
  return state.staff.find(st => st.id === staffId) || { id: staffId, name: 'Irene Mendoza', specialty: 'Estilista Principal' };
}

function onBookingStaffChange() {
  const staff = getSelectedStaffObj();
  state.booking.staffId = staff.id;
  const previewStaff = document.getElementById('previewStaffName');
  if (previewStaff) previewStaff.textContent = `${staff.name} — ${staff.specialty}`;
  updateAmountPreview();
  fetchAvailability();
}

// ---------------- CATÁLOGO DE PRODUCTOS ---------------- //
async function fetchProducts(category = null, search = null) {
  try {
    if (!isStaticHost) {
      let url = '/api/products?';
      if (category && category !== 'Todos') url += `category=${encodeURIComponent(category)}&`;
      if (search) url += `search=${encodeURIComponent(search)}&`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        state.products = data.products;
        renderProducts();
        return;
      }
    }
  } catch (e) {}

  let prods = JSON.parse(localStorage.getItem('irene_products') || JSON.stringify(SEED_DATA.products));
  if (category && category !== 'Todos') {
    prods = prods.filter(p => p.category === category);
  }
  if (search) {
    const s = search.toLowerCase();
    prods = prods.filter(p => p.name.toLowerCase().includes(s) || (p.description && p.description.toLowerCase().includes(s)));
  }
  state.products = prods;
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (state.products.length === 0) {
    grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No se encontraron productos en esta categoría o búsqueda.</div>';
    return;
  }

  grid.innerHTML = state.products.map(p => {
    const isLowStock = p.stock <= 5;
    const stockClass = isLowStock ? 'low-stock' : 'in-stock';
    const stockText = p.stock > 0 ? `${p.stock} disponibles` : 'Agotado';

    return `
      <div class="product-card">
        <div class="product-image-container">
          <img src="${p.image_url || 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=500&auto=format&fit=crop&q=60'}" alt="${escapeHtml(p.name)}" loading="lazy">
          <span class="badge-category">${escapeHtml(p.category)}</span>
          <span class="badge-stock ${stockClass}">${stockText}</span>
        </div>
        <div class="product-info">
          <h4 class="product-name">${escapeHtml(p.name)}</h4>
          <p class="product-desc">${escapeHtml(p.description || 'Producto profesional para mantenimiento de tu estilo.')}</p>
          <div class="product-footer">
            <span class="product-price">$${formatMoney(p.price)} <small style="font-size: 11px; font-weight: normal; color: var(--text-muted);">MXN</small></span>
            <button class="btn btn-primary btn-sm" onclick="addToQuote('product', ${p.id}, '${escapeQuote(p.name)}', ${p.price}, '${escapeQuote(p.category)}')">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Agregar a Cotización
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterCategory(categoryName) {
  state.selectedCategory = categoryName;
  document.querySelectorAll('#categoryFilterPills .pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === categoryName);
  });
  const search = document.getElementById('productSearchInput').value.trim();
  fetchProducts(categoryName, search);
}

let searchTimeout = null;
function searchProducts(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    fetchProducts(state.selectedCategory, query.trim());
  }, 300);
}

// ---------------- HORARIOS COHERENTES CON DÍA Y HORA DEL USUARIO ---------------- //
function getBusinessHoursForDate(dateStr) {
  // Parse YYYY-MM-DD in local time safely
  const [y, m, d] = dateStr.split('-').map(Number);
  const localDate = new Date(y, m - 1, d);
  const dayOfWeek = localDate.getDay(); // 0 = Domingo, 6 = Sábado

  const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dayName = dayNames[dayOfWeek];

  if (dayOfWeek === 0) {
    // Domingo: 10:00 - 16:00
    return { dayName, openLabel: '10:00 a 16:00 hrs', slots: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'] };
  }
  if (dayOfWeek === 6) {
    // Sábado: 09:00 - 18:00
    return { dayName, openLabel: '09:00 a 18:00 hrs', slots: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'] };
  }
  // Lunes a Viernes: 09:00 - 19:00
  return { dayName, openLabel: '09:00 a 19:00 hrs', slots: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] };
}

function isSlotInPastForUser(dateStr, timeStr) {
  const now = new Date();
  const todayStr = getLocalTodayYYYYMMDD();
  if (dateStr < todayStr) return true;
  if (dateStr > todayStr) return false;

  // Mismo día: comparar contra la hora + minutos actuales del usuario (mínimo 30 min de margen)
  const [slotHour, slotMin] = timeStr.split(':').map(Number);
  const slotDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), slotHour, slotMin, 0);
  const minAllowedTime = new Date(now.getTime() + 30 * 60000);
  return slotDate <= minAllowedTime;
}

function selectServiceForBooking(serviceId) {
  const select = document.getElementById('bookingService');
  if (select) {
    select.value = serviceId;
    onBookingServiceChange();
    scrollToSection('agendar');
    goToStep(1);
  }
}

function onBookingServiceChange() {
  const select = document.getElementById('bookingService');
  const serviceId = parseInt(select.value);
  const previewBox = document.getElementById('serviceSummaryPreview');
  const staff = getSelectedStaffObj();

  if (!serviceId) {
    state.booking.serviceId = null;
    state.booking.servicePrice = 0;
    if (previewBox) previewBox.style.display = 'none';
    return;
  }

  const service = state.services.find(s => s.id === serviceId);
  if (service) {
    state.booking.serviceId = service.id;
    state.booking.servicePrice = service.price;

    document.getElementById('previewServiceName').textContent = service.name;
    document.getElementById('previewServiceDesc').textContent = `${service.duration_mins} minutos aprox. | ${service.category}`;
    document.getElementById('previewStaffName').textContent = `${staff.name} — ${staff.specialty}`;
    document.getElementById('previewServicePrice').textContent = `$${formatMoney(service.price)} MXN`;
    if (previewBox) previewBox.style.display = 'block';

    updateAmountPreview();
  }
}

async function fetchAvailability() {
  const dateInput = document.getElementById('bookingDate');
  const staffSelect = document.getElementById('bookingStaff');
  const slotsContainer = document.getElementById('timeSlotsContainer');
  const hoursHint = document.getElementById('businessHoursHint');
  const clockHint = document.getElementById('currentClockHint');

  if (!dateInput || !slotsContainer) return;

  const todayStr = getLocalTodayYYYYMMDD();
  dateInput.min = todayStr;

  let dateVal = dateInput.value;
  if (!dateVal || dateVal < todayStr) {
    dateVal = todayStr;
    dateInput.value = todayStr;
  }

  const staffVal = staffSelect ? staffSelect.value : 'all';
  state.booking.date = dateVal;

  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');

  const schedule = getBusinessHoursForDate(dateVal);
  if (hoursHint) {
    hoursHint.textContent = `Horario de atención para ${schedule.dayName}: ${schedule.openLabel}`;
  }
  if (clockHint) {
    clockHint.textContent =
      dateVal === todayStr
        ? `🕒 Tu hora actual es ${hh}:${min} hrs (los horarios pasados de hoy se bloquean automáticamente).`
        : `📅 Mostrando horarios completos disponibles para el ${schedule.dayName} ${dateVal}.`;
  }

  let busyTimes = new Set();
  if (!isStaticHost) {
    try {
      const res = await fetch(`/api/availability?date=${dateVal}&staff_id=${staffVal}`);
      if (res.ok) {
        const data = await res.json();
        (data.slots || []).forEach(s => {
          if (!s.available) busyTimes.add(s.time);
        });
      }
    } catch (e) {}
  }

  // Combinar también con citas guardadas localmente
  const appointments = JSON.parse(localStorage.getItem('irene_appointments') || JSON.stringify(SEED_DATA.appointments));
  appointments.forEach(apt => {
    if (apt.appointment_date === dateVal && apt.status !== 'Cancelada') {
      if (staffVal === 'all' || !apt.staff_id || String(apt.staff_id) === String(staffVal)) {
        busyTimes.add(apt.appointment_time);
      }
    }
  });

  const slots = schedule.slots.map(time => {
    const isPast = isSlotInPastForUser(dateVal, time);
    const isBusy = busyTimes.has(time);
    return {
      time,
      available: !isPast && !isBusy,
      reason: isPast ? 'Hora pasada' : isBusy ? 'Ya reservado' : 'Disponible'
    };
  });

  // Limpiar selección previa si ya no está disponible
  const currentSelected = slots.find(s => s.time === state.booking.time);
  if (!currentSelected || !currentSelected.available) {
    state.booking.time = null;
    const btnNext = document.getElementById('btnToStep3');
    if (btnNext) btnNext.disabled = true;
  }

  renderSlots(slots);
}

function renderSlots(slots) {
  const slotsContainer = document.getElementById('timeSlotsContainer');
  const availableCount = slots.filter(s => s.available).length;

  if (availableCount === 0) {
    slotsContainer.innerHTML = `
      <div style="grid-column: 1/-1; background: #fffbeb; border: 1px solid #fcd34d; color: #78350f; padding: 12px; border-radius: 8px; font-size: 13px;">
        No quedan horarios disponibles para esta fecha (todos han pasado o ya están reservados). Por favor selecciona otra fecha en el calendario.
      </div>
    `;
    return;
  }

  slotsContainer.innerHTML = slots.map(s => {
    if (!s.available) {
      return `<button type="button" class="time-slot-btn disabled" title="${s.reason}" disabled>${s.time}<br><small style="font-size:9.5px;font-weight:500;">${s.reason}</small></button>`;
    }
    const isSelected = state.booking.time === s.time;
    return `
      <button type="button" class="time-slot-btn ${isSelected ? 'selected' : ''}" onclick="selectTimeSlot('${s.time}', this)">
        ${s.time}
      </button>
    `;
  }).join('');
}

function selectTimeSlot(time, element) {
  state.booking.time = time;
  document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('selected'));
  if (element) element.classList.add('selected');

  const btnNext = document.getElementById('btnToStep3');
  if (btnNext) btnNext.disabled = false;

  updateAmountPreview();
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateAmountPreview() {
  const service = state.services.find(s => s.id === state.booking.serviceId);
  const staff = getSelectedStaffObj();
  const totalAmountEl = document.getElementById('summaryTotalAmount');
  const detailsEl = document.getElementById('summaryDetailsText');
  const breakdownList = document.getElementById('unifiedBreakdownList');
  const toggleWrap = document.getElementById('includeCartToggleWrapper');
  const includeCartCheckbox = document.getElementById('includeCartInBooking');

  const hasCartItems = state.cart.length > 0;
  if (toggleWrap) {
    toggleWrap.style.display = hasCartItems ? 'inline-flex' : 'none';
  }

  const includeProducts = hasCartItems && (!includeCartCheckbox || includeCartCheckbox.checked);
  const servicePrice = service ? parseFloat(service.price) : 0;
  const productsSubtotal = includeProducts ? getCartSubtotal() : 0;
  const grandTotal = servicePrice + productsSubtotal;

  if (breakdownList && service) {
    let html = `
      <div class="breakdown-row">
        <div>
          <strong>Servicio seleccionado:</strong><br>
          <span>${escapeHtml(service.name)} (${service.duration_mins} min)</span>
        </div>
        <strong style="color: var(--primary-dark); white-space: nowrap;">$${formatMoney(servicePrice)} MXN</strong>
      </div>
      <div class="breakdown-row highlight-stylist">
        <div>
          <strong>👤 Estilista / Persona que atenderá:</strong><br>
          <span>${escapeHtml(staff.name)}</span>
          <small style="display:block; color: var(--text-muted);">${escapeHtml(staff.specialty)}</small>
        </div>
        <span style="font-size: 12px; color: #0f766e; font-weight: 700; white-space: nowrap;">${state.booking.date || '-'} &bull; ${state.booking.time || '-'} hrs</span>
      </div>
    `;

    if (includeProducts) {
      html += state.cart.map((item, idx) => `
        <div class="breakdown-row">
          <div>
            <strong>🛍️ Producto / Adicional:</strong> ${escapeHtml(item.name)} <span style="color:var(--text-muted);">(x${item.quantity})</span>
            <div style="margin-top: 4px;">
              <button type="button" class="btn-remove-item" style="padding: 3px 8px; font-size: 11px;" onclick="removeQuoteItem(${idx})">
                ✕ Quitar de este pago
              </button>
            </div>
          </div>
          <strong style="color: var(--dark); white-space: nowrap;">$${formatMoney(item.price * item.quantity)} MXN</strong>
        </div>
      `).join('');
    }

    breakdownList.innerHTML = html;
  }

  if (totalAmountEl) {
    totalAmountEl.textContent = `$${formatMoney(grandTotal)} MXN`;
  }
  if (detailsEl && service) {
    const prodNote = includeProducts ? ` + ${state.cart.length} producto(s)` : '';
    detailsEl.textContent = `Servicio: ${service.name}${prodNote} | Atiende: ${staff.name} | Fecha: ${state.booking.date || 'Por elegir'} | Hora: ${state.booking.time || 'Por elegir'}`;
  }
}

function goToStep(stepNumber) {
  if (stepNumber === 2) {
    if (!state.booking.serviceId) {
      alert('Por favor selecciona primero un servicio para continuar.');
      return;
    }
    fetchAvailability();
  }

  if (stepNumber === 3) {
    if (!state.booking.time || isSlotInPastForUser(state.booking.date, state.booking.time)) {
      alert('Por favor selecciona un horario disponible y válido para la fecha elegida.');
      fetchAvailability();
      return;
    }
    updateAmountPreview();
    renderPaymentDetailsPanel('booking');
  }

  document.querySelectorAll('.wizard-step-pane').forEach((pane, idx) => {
    pane.classList.toggle('active', idx === stepNumber - 1);
  });

  for (let i = 1; i <= 3; i++) {
    const progEl = document.getElementById(`progStep${i}`);
    if (progEl) {
      progEl.classList.remove('active', 'completed');
      if (i === stepNumber) progEl.classList.add('active');
      else if (i < stepNumber) progEl.classList.add('completed');
    }
  }
}

// ---------------- MÉTODOS DE PAGO (TARJETA, TRANSFERENCIA, PAYPAL, FÍSICO) ---------------- //
function selectPaymentMethod(context, method, buttonEl) {
  const containerId = context === 'booking' ? 'bookingPaymentMethods' : 'standalonePaymentMethods';
  const container = document.getElementById(containerId);
  if (container) {
    container.querySelectorAll('.payment-method-card').forEach(btn => btn.classList.remove('selected'));
    if (buttonEl) buttonEl.classList.add('selected');
  }

  if (context === 'booking') {
    state.booking.paymentMethod = method;
    state.booking.paypalAuthorized = false;
  } else {
    state.standalonePayment.method = method;
    state.standalonePayment.paypalAuthorized = false;
  }
  renderPaymentDetailsPanel(context);
}

function renderPaymentDetailsPanel(context) {
  const panelId = context === 'booking' ? 'bookingPaymentPanel' : 'standalonePaymentPanel';
  const panel = document.getElementById(panelId);
  if (!panel) return;

  const method = context === 'booking' ? state.booking.paymentMethod : state.standalonePayment.method;
  const prefix = context === 'booking' ? 'bk' : 'st';

  if (method === 'Tarjeta') {
    panel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <strong style="color: var(--dark); font-size: 14px;">💳 Pago Electrónico con Tarjeta (Simulación Segura SSL/Tokenizada)</strong>
        <span style="font-size: 11px; background: #ecfdf5; color: #047857; padding: 3px 8px; border-radius: 99px; font-weight: 700;">No almacena CVV ni número completo</span>
      </div>
      <div class="form-group" style="margin-bottom: 12px;">
        <label class="form-label" for="${prefix}CardHolder">Nombre del Titular *</label>
        <input type="text" id="${prefix}CardHolder" class="form-control" placeholder="Como aparece en la tarjeta">
      </div>
      <div class="form-group" style="margin-bottom: 12px;">
        <label class="form-label" for="${prefix}CardNumber">Número de tarjeta (13 a 19 dígitos) *</label>
        <input type="text" id="${prefix}CardNumber" class="form-control" maxlength="23" placeholder="Ingresa los dígitos de tu tarjeta" oninput="formatCardInput(this)">
        <small style="font-size: 11.5px; color: var(--text-muted);">Acepta tarjetas de 13 a 19 dígitos. Este formulario solo simula el pago; no procesa cargos reales.</small>
      </div>
      <div class="payment-form-grid">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="${prefix}CardExp">Vencimiento (MM/AA) *</label>
          <input type="text" id="${prefix}CardExp" class="form-control" maxlength="5" placeholder="12/28">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="${prefix}CardCvv">CVV *</label>
          <input type="password" id="${prefix}CardCvv" class="form-control" maxlength="4" placeholder="123">
        </div>
      </div>
    `;
  } else if (method === 'Transferencia') {
    const refCode = `IRENE-${Math.floor(10000 + Math.random() * 90000)}`;
    const spei = JSON.parse(localStorage.getItem('irene_spei_settings') || '{}');
    const accountLabel = spei.type === 'cuenta' ? 'Número de cuenta' : 'CLABE interbancaria';
    const accountValue = (spei.account || '').trim();
    panel.innerHTML = `
      <strong style="color: var(--dark); font-size: 14px; display: block; margin-bottom: 10px;">🏦 Transferencia Electrónica SPEI</strong>
      <div class="spei-box">
        <div><strong>Banco Destino:</strong> ${escapeHtml(spei.bank || 'Por configurar')}</div>
        <div><strong>Beneficiario:</strong> ${escapeHtml(spei.beneficiary || 'Por configurar')}</div>
        <div><strong>${accountLabel}:</strong> <code>${escapeHtml(accountValue || 'Configura estos datos en el panel de administración')}</code></div>
        <div><strong>Referencia sugerida:</strong> <code id="${prefix}SpeiSuggestedRef">${refCode}</code></div>
      </div>
      <div class="form-group" style="margin-bottom: 0;">
        <label class="form-label" for="${prefix}SpeiRefInput">Clave de Rastreo / Folio de Transferencia *</label>
        <input type="text" id="${prefix}SpeiRefInput" class="form-control" value="${refCode}" placeholder="Ingresa tu clave de rastreo SPEI">
        <small style="font-size: 11.5px; color: var(--text-muted);">Tu pago se sellará criptográficamente en el comprobante electrónico.</small>
      </div>
    `;
  } else if (method === 'PayPal') {
    const isAuth = context === 'booking' ? state.booking.paypalAuthorized : state.standalonePayment.paypalAuthorized;
    const txId = context === 'booking' ? state.booking.paypalTxId : state.standalonePayment.paypalTxId;
    panel.innerHTML = `
      <strong style="color: var(--dark); font-size: 14px; display: block; margin-bottom: 10px;">🅿️ PayPal Checkout (Sandbox Simulado)</strong>
      <div class="form-group" style="margin-bottom: 12px;">
        <label class="form-label" for="${prefix}PaypalEmail">Correo de tu cuenta PayPal *</label>
        <input type="email" id="${prefix}PaypalEmail" class="form-control" placeholder="cliente@paypal-sandbox.com">
      </div>
      <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 12px;">
        <button type="button" class="paypal-btn-sim" onclick="authorizePaypalSandbox('${context}')">
          <span>Autorizar Pago con PayPal</span>
        </button>
        <span id="${prefix}PaypalStatus" style="font-size: 13px; font-weight: 700; color: ${isAuth ? '#047857' : '#64748b'};">
          ${isAuth ? `✓ Autorizado (${txId})` : 'Pendiente de autorizar'}
        </span>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div style="background: #f0fdfa; border-left: 4px solid var(--primary); padding: 12px; border-radius: 6px; font-size: 13.5px; color: #0f766e;">
        <strong>🏪 Pago en Físico Seleccionado:</strong><br>
        Reservarás tu cita y/o productos ahora sin cargo en línea, y liquidarás el <strong>Total Único en una sola exhibición</strong> directamente en sucursal (efectivo o terminal bancaria) al asistir a tu cita o recoger tu pedido.
      </div>
    `;
  }
}

function formatCardInput(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 19);
  input.value = v.match(/.{1,4}/g)?.join(' ') || '';
}

function authorizePaypalSandbox(context) {
  const prefix = context === 'booking' ? 'bk' : 'st';
  const emailInput = document.getElementById(`${prefix}PaypalEmail`);
  const email = (emailInput ? emailInput.value : '').trim();
  if (!validateEmail(email)) {
    alert('Por favor ingresa un correo válido de tu cuenta PayPal para autorizar el pago simulado.');
    return;
  }
  const txId = `PAYID-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
  if (context === 'booking') {
    state.booking.paypalAuthorized = true;
    state.booking.paypalTxId = txId;
  } else {
    state.standalonePayment.paypalAuthorized = true;
    state.standalonePayment.paypalTxId = txId;
  }
  const statusEl = document.getElementById(`${prefix}PaypalStatus`);
  if (statusEl) {
    statusEl.style.color = '#047857';
    statusEl.textContent = `✓ Autorizado (${txId})`;
  }
}

async function validateAndTokenizePayment(context) {
  const method = context === 'booking' ? state.booking.paymentMethod : state.standalonePayment.method;
  const prefix = context === 'booking' ? 'bk' : 'st';

  if (method === 'Tarjeta') {
    const holder = (document.getElementById(`${prefix}CardHolder`)?.value || '').trim();
    const cardNum = (document.getElementById(`${prefix}CardNumber`)?.value || '').trim();
    const exp = (document.getElementById(`${prefix}CardExp`)?.value || '').trim();
    const cvv = (document.getElementById(`${prefix}CardCvv`)?.value || '').trim();

    if (!holder) return { ok: false, error: 'Ingresa el nombre del titular de la tarjeta.' };
    if (!IreneCrypto.validateLuhn(cardNum)) {
      return { ok: false, error: 'El número de tarjeta no pasó la validación Luhn. Prueba con: 4532 1100 2200 3300.' };
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)) {
      return { ok: false, error: 'Ingresa una fecha de vencimiento válida en formato MM/AA (ej. 12/28).' };
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      return { ok: false, error: 'Ingresa un CVV válido de 3 o 4 dígitos.' };
    }
    const tokenized = await IreneCrypto.tokenizePaymentData('Tarjeta', { cardNumber: cardNum });
    return { ok: true, paymentInfo: tokenized };
  }

  if (method === 'Transferencia') {
    const speiRef = (document.getElementById(`${prefix}SpeiRefInput`)?.value || '').trim();
    if (!speiRef || speiRef.length < 4) {
      return { ok: false, error: 'Ingresa la clave de rastreo o referencia SPEI para continuar.' };
    }
    const tokenized = await IreneCrypto.tokenizePaymentData('Transferencia', { speiRef });
    return { ok: true, paymentInfo: tokenized };
  }

  if (method === 'PayPal') {
    const isAuth = context === 'booking' ? state.booking.paypalAuthorized : state.standalonePayment.paypalAuthorized;
    const email = (document.getElementById(`${prefix}PaypalEmail`)?.value || '').trim();
    if (!validateEmail(email) || !isAuth) {
      return { ok: false, error: 'Ingresa tu correo PayPal y haz clic en "Autorizar Pago con PayPal" antes de continuar.' };
    }
    const tokenized = await IreneCrypto.tokenizePaymentData('PayPal', { paypalEmail: email });
    return { ok: true, paymentInfo: tokenized };
  }

  const tokenized = await IreneCrypto.tokenizePaymentData('Fisico', {});
  return { ok: true, paymentInfo: tokenized };
}

// ---------------- ENVÍO DE CITA + PRODUCTOS EN UN SOLO PAGO ---------------- //
async function submitAppointment() {
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const notes = document.getElementById('bookingNotes').value.trim();
  const staff = getSelectedStaffObj();

  if (!name || !phone || !email) {
    alert('Por favor completa todos tus datos de contacto (Nombre, Teléfono y Correo).');
    return;
  }
  if (!validateEmail(email)) {
    alert('Por favor ingresa un correo electrónico válido para recibir tu confirmación y documento electrónico.');
    return;
  }
  if (!state.booking.time || isSlotInPastForUser(state.booking.date, state.booking.time)) {
    alert('El horario seleccionado ya no es válido. Por favor elige un horario disponible actualizado.');
    goToStep(2);
    return;
  }

  const paymentValidation = await validateAndTokenizePayment('booking');
  if (!paymentValidation.ok) {
    alert(paymentValidation.error);
    return;
  }

  const btnSubmit = document.getElementById('btnSubmitAppointment');
  btnSubmit.disabled = true;
  btnSubmit.innerHTML = 'Procesando pago y sellando documento SHA-256...';

  const service = state.services.find(s => s.id === state.booking.serviceId);
  const includeCartCheckbox = document.getElementById('includeCartInBooking');
  const includeProducts = state.cart.length > 0 && (!includeCartCheckbox || includeCartCheckbox.checked);
  const includedProducts = includeProducts ? state.cart.map(it => ({ ...it })) : [];
  const productsTotal = includedProducts.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const totalAmount = parseFloat(service.price) + productsTotal;

  const folio = `IRENE-${Math.floor(100000 + Math.random() * 900000)}`;
  const paymentInfo = paymentValidation.paymentInfo;

  // Firmar documento electrónico unificado (SHA-256 + ECDSA P-256)
  const docPayload = {
    tipoDocumento: 'Comprobante Electrónico de Cita y Pedido Unificado',
    folio,
    fechaEmision: new Date().toISOString(),
    cliente: { nombre: name, telefono: phone, correo: email },
    cita: {
      servicio: service.name,
      precioServicio: parseFloat(service.price),
      estilistaQueAtendera: staff.name,
      especialidadEstilista: staff.specialty,
      fecha: state.booking.date,
      horario: `${state.booking.time} hrs`
    },
    productosIncluidos: includedProducts.map(p => ({
      nombre: p.name,
      cantidad: p.quantity,
      precioUnitario: p.price,
      subtotal: p.price * p.quantity
    })),
    pagoUnificado: {
      subtotalServicio: parseFloat(service.price),
      subtotalProductos: productsTotal,
      totalUnico: totalAmount,
      moneda: 'MXN',
      metodo: paymentInfo.metodo,
      estado: paymentInfo.estadoPago,
      tokenSeguro: paymentInfo.tokenSeguro,
      autorizacion: paymentInfo.autorizacion,
      mascara: paymentInfo.mascara || null
    }
  };

  const signedDoc = await IreneCrypto.signElectronicDocument(docPayload);
  saveSignedDocument(signedDoc);

  // Enviar al backend si está disponible
  const serverPayload = {
    folio,
    client_name: name,
    client_phone: phone,
    client_email: email,
    service_id: state.booking.serviceId,
    staff_id: staff.id,
    appointment_date: state.booking.date,
    appointment_time: state.booking.time,
    notes,
    products: includedProducts,
    total_amount: totalAmount,
    payment_method: paymentInfo.metodo,
    payment_status: paymentInfo.estadoPago,
    payment_token: paymentInfo.tokenSeguro,
    doc_hash: signedDoc.integridad.hashSHA256,
    doc_signature: signedDoc.integridad.firmaDigital
  };

  let serverResponse = null;
  if (!isStaticHost) {
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serverPayload)
      });
      if (res.ok) {
        serverResponse = await res.json();
      }
    } catch (e) {}
  }

  // Persistir en LocalStorage para compatibilidad GitHub Pages & Verificador
  const appointments = JSON.parse(localStorage.getItem('irene_appointments') || '[]');
  appointments.unshift({
    id: Date.now(),
    folio: serverResponse?.appointment?.folio || folio,
    client_name: name,
    client_phone: phone,
    client_email: email,
    service_id: state.booking.serviceId,
    service_name: service.name,
    staff_id: staff.id,
    staff_name: `${staff.name} (${staff.specialty})`,
    appointment_date: state.booking.date,
    appointment_time: state.booking.time,
    products_included: includedProducts,
    total_amount: totalAmount,
    payment_method: paymentInfo.metodo,
    payment_status: paymentInfo.estadoPago,
    doc_hash: signedDoc.integridad.hashSHA256,
    notes,
    status: paymentInfo.metodo.includes('Físico') ? 'Pendiente' : 'Confirmada',
    created_at: new Date().toLocaleString()
  });
  localStorage.setItem('irene_appointments', JSON.stringify(appointments));

  const emailHtml = generateClientEmailHtml({
    folio: serverResponse?.appointment?.folio || folio,
    clientName: name,
    serviceName: service.name,
    staffName: `${staff.name} (${staff.specialty})`,
    date: state.booking.date,
    time: state.booking.time,
    products: includedProducts,
    total: totalAmount,
    paymentInfo,
    signedDoc
  });

  const emailLogs = JSON.parse(localStorage.getItem('irene_email_logs') || '[]');
  emailLogs.unshift({
    id: Date.now(),
    recipient: email,
    subject: `Comprobante Electrónico Unificado #${folio} - Estética Unisex Irene`,
    body_html: emailHtml,
    appointment_folio: folio,
    sent_at: new Date().toLocaleString(),
    status: 'Entregado con éxito'
  });
  localStorage.setItem('irene_email_logs', JSON.stringify(emailLogs));

  // Si los productos del carrito se pagaron junto con la cita, limpiar carrito
  if (includeProducts) {
    state.cart = [];
    saveCartToStorage();
    updateCartUI();
  }

  const prodWaText = includedProducts.length
    ? `\nProductos incluidos:\n${includedProducts.map(p => `- ${p.name} x${p.quantity}`).join('\n')}`
    : '';
  const waMsg = encodeURIComponent(
    `¡Hola Estética Irene! Acabo de confirmar mi cita y pago unificado.\n` +
    `Folio: #${folio}\nCliente: ${name}\nServicio: ${service.name}\n` +
    `Estilista que atiende: ${staff.name}\n` +
    `Fecha: ${state.booking.date} a las ${state.booking.time} hrs${prodWaText}\n` +
    `Método de pago: ${paymentInfo.metodo} (${paymentInfo.estadoPago})\n` +
    `Total Único: $${formatMoney(totalAmount)} MXN\n` +
    `Hash SHA-256: ${signedDoc.integridad.hashSHA256.slice(0, 20)}...`
  );

  showAppointmentConfirmationModal({
    headline: '¡Cita y Pago Unificado Registrados!',
    appointment: {
      folio: serverResponse?.appointment?.folio || folio,
      client_name: name,
      service_name: service.name,
      staff_name: `${staff.name} — ${staff.specialty}`,
      date: state.booking.date,
      time: state.booking.time,
      products: includedProducts,
      total_amount: totalAmount,
      client_email: email,
      payment_method: `${paymentInfo.metodo} | ${paymentInfo.estadoPago}`
    },
    signedDoc,
    email_preview: { body_html: emailHtml },
    whatsapp_url: `https://api.whatsapp.com/send?phone=${formatWhatsAppPhone(phone)}&text=${waMsg}`
  });

  resetBookingWizard();
  btnSubmit.disabled = false;
  btnSubmit.innerHTML = `
    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    Confirmar Cita y Procesar Pago Único
  `;
}

// ---------------- PAGO INDEPENDIENTE DE PRODUCTOS (DESDE COTIZADOR) ---------------- //
function openStandalonePaymentModal() {
  if (state.cart.length === 0) {
    alert('Tu lista de cotización está vacía. Agrega productos desde el Catálogo.');
    return;
  }
  const total = getCartSubtotal();
  const count = state.cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById('standaloneTotalAmount').textContent = `$${formatMoney(total)} MXN`;
  document.getElementById('standaloneItemsSummary').textContent = `${count} artículo(s): ` + state.cart.map(i => `${i.name} (x${i.quantity})`).join(', ');
  renderPaymentDetailsPanel('standalone');
  document.getElementById('standalonePaymentModal').classList.add('active');
}

function closeStandalonePaymentModal() {
  document.getElementById('standalonePaymentModal').classList.remove('active');
}

async function submitStandaloneOrder() {
  const name = document.getElementById('standaloneClientName').value.trim();
  const phone = document.getElementById('standaloneClientPhone').value.trim();
  const email = document.getElementById('standaloneClientEmail').value.trim();

  if (!name || !phone || !email) {
    alert('Completa nombre, teléfono y correo para emitir tu comprobante electrónico.');
    return;
  }
  if (!validateEmail(email)) {
    alert('Ingresa un correo electrónico válido.');
    return;
  }

  const paymentValidation = await validateAndTokenizePayment('standalone');
  if (!paymentValidation.ok) {
    alert(paymentValidation.error);
    return;
  }

  const paymentInfo = paymentValidation.paymentInfo;
  const items = state.cart.map(it => ({ ...it }));
  const total = getCartSubtotal();
  const folio = `PED-${Math.floor(100000 + Math.random() * 900000)}`;

  const docPayload = {
    tipoDocumento: 'Recibo Electrónico de Pago de Productos / Servicios',
    folio,
    fechaEmision: new Date().toISOString(),
    cliente: { nombre: name, telefono: phone, correo: email },
    productosIncluidos: items.map(p => ({
      nombre: p.name,
      cantidad: p.quantity,
      precioUnitario: p.price,
      subtotal: p.price * p.quantity
    })),
    pagoUnificado: {
      totalUnico: total,
      moneda: 'MXN',
      metodo: paymentInfo.metodo,
      estado: paymentInfo.estadoPago,
      tokenSeguro: paymentInfo.tokenSeguro,
      autorizacion: paymentInfo.autorizacion
    }
  };

  const signedDoc = await IreneCrypto.signElectronicDocument(docPayload);
  saveSignedDocument(signedDoc);

  const emailHtml = generateClientEmailHtml({
    folio,
    clientName: name,
    serviceName: 'Pedido Único de Catálogo',
    staffName: 'Atención en Mostrador — Estética Irene',
    date: getLocalTodayYYYYMMDD(),
    time: 'Entrega / Recolección en Sucursal',
    products: items,
    total,
    paymentInfo,
    signedDoc
  });

  const emailLogs = JSON.parse(localStorage.getItem('irene_email_logs') || '[]');
  emailLogs.unshift({
    id: Date.now(),
    recipient: email,
    subject: `Recibo Electrónico #${folio} - Estética Unisex Irene`,
    body_html: emailHtml,
    appointment_folio: folio,
    sent_at: new Date().toLocaleString(),
    status: 'Entregado con éxito'
  });
  localStorage.setItem('irene_email_logs', JSON.stringify(emailLogs));

  const quotes = JSON.parse(localStorage.getItem('irene_quotes') || '[]');
  quotes.unshift({
    id: Date.now(),
    folio,
    client_name: name,
    client_phone: phone,
    client_email: email,
    items,
    total_amount: total,
    payment_method: paymentInfo.metodo,
    payment_status: paymentInfo.estadoPago,
    doc_hash: signedDoc.integridad.hashSHA256,
    created_at: new Date().toLocaleString()
  });
  localStorage.setItem('irene_quotes', JSON.stringify(quotes));

  state.cart = [];
  saveCartToStorage();
  updateCartUI();
  closeStandalonePaymentModal();

  const waMsg = encodeURIComponent(
    `¡Hola Estética Irene! Realicé el pago único de mis productos.\nFolio: #${folio}\nCliente: ${name}\nMétodo: ${paymentInfo.metodo}\nTotal: $${formatMoney(total)} MXN`
  );

  showAppointmentConfirmationModal({
    headline: '¡Pedido y Comprobante Firmado Emitidos!',
    appointment: {
      folio,
      client_name: name,
      service_name: 'Pedido Único de Productos',
      staff_name: 'Entrega en Sucursal Estética Irene',
      date: getLocalTodayYYYYMMDD(),
      time: 'Horario de tienda',
      products: items,
      total_amount: total,
      client_email: email,
      payment_method: `${paymentInfo.metodo} | ${paymentInfo.estadoPago}`
    },
    signedDoc,
    email_preview: { body_html: emailHtml },
    whatsapp_url: `https://api.whatsapp.com/send?phone=${formatWhatsAppPhone(phone)}&text=${waMsg}`
  });
}

function generateClientEmailHtml({ folio, clientName, serviceName, staffName, date, time, products, total, paymentInfo, signedDoc }) {
  const productsRows = (products && products.length > 0)
    ? `<tr><td style="padding: 8px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Productos:</td><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${products.map(p => `${escapeHtml(p.name)} (x${p.quantity})`).join(', ')}</td></tr>`
    : '';

  return `
    <div style="font-family: sans-serif; background: #fff; border-radius: 10px; padding: 22px; border-top: 5px solid #0d9488;">
      <div style="background: linear-gradient(135deg, #0f766e, #14b8a6); color: white; padding: 18px; border-radius: 8px; text-align: center; margin-bottom: 16px;">
        <h2 style="margin: 0; font-size: 19px;">Estética Unisex Irene</h2>
        <p style="margin: 4px 0 0; font-size: 12.5px; opacity: 0.9;">Comprobante Electrónico Oficial (Pago Unificado)</p>
      </div>
      <p>Hola <strong>${escapeHtml(clientName)}</strong>,</p>
      <p>Tu operación ha sido registrada con éxito. Este comprobante está protegido mediante hash SHA-256 y firma digital ECDSA:</p>
      <div style="text-align: center; margin: 14px 0;">
        <span style="background: #f0fdfa; color: #0f766e; font-weight: bold; padding: 6px 14px; border-radius: 6px; border: 1px solid #ccfbf1;">Folio: #${escapeHtml(folio)}</span>
      </div>
      <table style="width: 100%; font-size: 13px; border-collapse: collapse; margin-bottom: 14px;">
        <tr><td style="padding: 8px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Servicio / Concepto:</td><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtml(serviceName)}</td></tr>
        <tr><td style="padding: 8px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Estilista que atenderá:</td><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtml(staffName)}</td></tr>
        <tr><td style="padding: 8px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Fecha y Hora:</td><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtml(date)} &bull; ${escapeHtml(time)}</td></tr>
        ${productsRows}
        <tr><td style="padding: 8px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Método de Pago:</td><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">${escapeHtml(paymentInfo.metodo)} (${escapeHtml(paymentInfo.estadoPago)})</td></tr>
      </table>
      <div style="background: #f8fafc; border: 1px dashed #0d9488; padding: 12px; border-radius: 6px; text-align: right; margin-bottom: 12px;">
        Total Único: <strong style="color: #0f766e; font-size: 18px;">$${formatMoney(total)} MXN</strong>
      </div>
      <div style="background: #0f172a; color: #5eead4; padding: 10px; border-radius: 6px; font-family: monospace; font-size: 11px; word-break: break-all;">
        SHA-256: ${signedDoc.integridad.hashSHA256}
      </div>
      <p style="font-size: 11px; color: #78350f; margin-top: 10px;">
        * Documento de prueba. La verificación mediante hash no sustituye una certificación formal y no posee validez fiscal.
      </p>
    </div>
  `;
}

function showAppointmentConfirmationModal(data) {
  const apt = data.appointment;
  state.latestSignedDoc = data.signedDoc || null;

  document.getElementById('modalConfirmedHeadline').textContent = data.headline || '¡Cita Registrada Exitosamente!';
  document.getElementById('confirmedFolio').textContent = `#${apt.folio}`;
  document.getElementById('confirmedClientName').textContent = apt.client_name;
  document.getElementById('confirmedService').textContent = apt.service_name;
  document.getElementById('confirmedStaff').textContent = apt.staff_name;
  document.getElementById('confirmedDateTime').textContent = `${apt.date} • ${apt.time}`;
  document.getElementById('confirmedPaymentMethod').textContent = apt.payment_method || 'Pago en Físico';
  document.getElementById('confirmedAmount').textContent = `$${formatMoney(apt.total_amount)} MXN`;
  document.getElementById('confirmedEmailNotice').textContent = apt.client_email;

  const prodRow = document.getElementById('confirmedProductsRow');
  const prodList = document.getElementById('confirmedProductsList');
  if (prodRow && prodList) {
    if (apt.products && apt.products.length > 0) {
      prodRow.style.display = 'flex';
      prodList.textContent = apt.products.map(p => `${p.name} (x${p.quantity})`).join(', ');
    } else {
      prodRow.style.display = 'none';
    }
  }

  if (data.signedDoc) {
    document.getElementById('confirmedDocHash').textContent = data.signedDoc.integridad.hashSHA256;
    document.getElementById('confirmedDocSignature').textContent = data.signedDoc.integridad.firmaDigital;
  }

  const fiscalPreview = document.getElementById('simulatedFiscalNotePreview');
  if (fiscalPreview) fiscalPreview.style.display = 'none';

  const emailWrapper = document.getElementById('emailPreviewContainer');
  if (emailWrapper && data.email_preview) {
    emailWrapper.innerHTML = data.email_preview.body_html;
  }

  const waBtn = document.getElementById('btnSendWhatsAppConfirmation');
  if (waBtn && data.whatsapp_url) {
    waBtn.href = data.whatsapp_url;
  }

  const modal = document.getElementById('appointmentSuccessModal');
  if (modal) modal.classList.add('active');
}

function closeSuccessModal() {
  const modal = document.getElementById('appointmentSuccessModal');
  if (modal) modal.classList.remove('active');
}

function resetBookingWizard() {
  document.getElementById('bookingService').value = '';
  document.getElementById('clientName').value = '';
  document.getElementById('clientPhone').value = '';
  document.getElementById('clientEmail').value = '';
  document.getElementById('bookingNotes').value = '';
  state.booking = {
    serviceId: null,
    staffId: getSelectedStaffObj().id,
    date: getLocalTodayYYYYMMDD(),
    time: null,
    servicePrice: 0,
    paymentMethod: 'Tarjeta',
    paypalAuthorized: false,
    paypalTxId: ''
  };
  const previewBox = document.getElementById('serviceSummaryPreview');
  if (previewBox) previewBox.style.display = 'none';
  goToStep(1);
}

// ---------------- COTIZADOR / CARRITO ---------------- //
function addToQuote(type, id, name, price, category) {
  const existingIndex = state.cart.findIndex(i => i.type === type && i.id === id);
  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += 1;
  } else {
    state.cart.push({ type, id, name, price: parseFloat(price), category, quantity: 1 });
  }

  saveCartToStorage();
  updateCartUI();
  showQuickToast(
    `✓ "${name}" se guardó en tu Cotización (botón "Cotización" arriba y sección "Cotizador" abajo).`,
    () => scrollToSection('cotizador')
  );
}

function updateQuoteItemQuantity(index, newQty) {
  const qty = parseInt(newQty);
  if (qty <= 0) state.cart.splice(index, 1);
  else state.cart[index].quantity = qty;
  saveCartToStorage();
  updateCartUI();
}

function removeQuoteItem(index) {
  const removed = state.cart[index];
  state.cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
  if (removed) {
    showQuickToast(`Se quitó "${removed.name}" de tu lista de cotización.`);
  }
}

function clearCart() {
  if (state.cart.length === 0) return;
  if (confirm('¿Deseas quitar todos los productos de tu lista de cotización?')) {
    state.cart = [];
    saveCartToStorage();
    updateCartUI();
  }
}

function updateCartUI() {
  const badge = document.getElementById('cartCountBadge');
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (badge) badge.textContent = totalCount;

  // Banner informativo en el Catálogo
  const catBanner = document.getElementById('catalogQuoteBanner');
  const bannerCount = document.getElementById('bannerCartCount');
  if (catBanner && bannerCount) {
    if (totalCount > 0) {
      catBanner.style.display = 'flex';
      bannerCount.textContent = totalCount;
    } else {
      catBanner.style.display = 'none';
    }
  }

  // Actualizar también el desglose unificado si el usuario está en Agendar Cita
  updateAmountPreview();

  const emptyNotice = document.getElementById('quoteEmptyNotice');
  const tableWrapper = document.getElementById('quoteTableWrapper');
  const tbody = document.getElementById('quoteItemsTableBody');
  const clearTopBtn = document.getElementById('btnClearCartTop');

  if (!emptyNotice || !tableWrapper || !tbody) return;

  if (clearTopBtn) {
    clearTopBtn.style.display = state.cart.length > 0 ? 'inline-flex' : 'none';
  }

  if (state.cart.length === 0) {
    emptyNotice.style.display = 'block';
    tableWrapper.style.display = 'none';
    return;
  }

  emptyNotice.style.display = 'none';
  tableWrapper.style.display = 'block';

  let subtotal = 0;
  tbody.innerHTML = state.cart.map((item, idx) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    return `
      <tr>
        <td data-label="Elemento"><strong>${escapeHtml(item.name)}</strong></td>
        <td data-label="Categoría"><span style="font-size: 12px; background: #e2e8f0; padding: 2px 6px; border-radius: 4px;">${escapeHtml(item.category)}</span></td>
        <td data-label="Precio Unit.">$${formatMoney(item.price)}</td>
        <td data-label="Cantidad">
          <input type="number" min="1" max="99" value="${item.quantity}" style="width: 65px; padding: 6px; border: 1px solid var(--border); border-radius: 6px;" onchange="updateQuoteItemQuantity(${idx}, this.value)">
        </td>
        <td data-label="Subtotal"><strong>$${formatMoney(itemTotal)}</strong></td>
        <td data-label="Quitar">
          <button type="button" class="btn-remove-item" onclick="removeQuoteItem(${idx})" title="Quitar producto de la cotización">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
            Quitar
          </button>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('quoteTotalItems').textContent = totalCount;
  document.getElementById('quoteSubtotal').textContent = `$${formatMoney(subtotal)} MXN`;
  document.getElementById('quoteGrandTotal').textContent = `$${formatMoney(subtotal)} MXN`;
}

function openQuoteModal() {
  scrollToSection('cotizador');
}

function formatWhatsAppPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('52') && digits.length >= 12) return digits;
  return digits.length === 10 ? `52${digits}` : digits;
}

function generateAndSendQuoteWhatsApp() {
  if (state.cart.length === 0) {
    alert('Añade al menos un producto o servicio para cotizar.');
    return;
  }

  const clientName = prompt('Ingresa tu nombre para personalizar la cotización:') || 'Cliente';
  const recipient = prompt('Número de WhatsApp de destino (10 dígitos, México):') || '';
  if (!recipient) return;
  const totalAmount = getCartSubtotal();
  const itemsText = state.cart.map(it => `• ${it.name} (x${it.quantity}) - $${formatMoney(it.price * it.quantity)}`).join('\n');

  const message = `¡Hola Estética Irene! Quisiera cotizar los siguientes productos y servicios:\n\n${itemsText}\n\n*Total Cotizado Estimado:* $${formatMoney(totalAmount)} MXN\nCliente: ${clientName}\n\n¿Tienen disponibilidad y existencias? ¡Gracias!`;
  const url = `https://api.whatsapp.com/send?phone=${formatWhatsAppPhone(recipient)}&text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

async function saveQuoteToServer() {
  if (state.cart.length === 0) {
    alert('Añade al menos un producto o servicio para cotizar.');
    return;
  }

  const name = prompt('Nombre completo para registrar la cotización:') || 'Cliente Anónimo';
  const phone = prompt('Teléfono o WhatsApp:') || '';
  const totalAmount = getCartSubtotal();
  const folio = `COT-${Math.floor(10000 + Math.random() * 90000)}`;

  const signedQuote = await IreneCrypto.signElectronicDocument({
    tipoDocumento: 'Cotización Electrónica Formalizada',
    folio,
    fechaEmision: new Date().toISOString(),
    cliente: { nombre: name, telefono: phone },
    articulos: state.cart.map(i => ({ nombre: i.name, cantidad: i.quantity, precio: i.price, subtotal: i.price * i.quantity })),
    totalEstimado: totalAmount,
    moneda: 'MXN'
  });
  saveSignedDocument(signedQuote);

  const quotes = JSON.parse(localStorage.getItem('irene_quotes') || '[]');
  quotes.unshift({
    id: Date.now(),
    folio,
    client_name: name,
    client_phone: phone,
    items: state.cart,
    total_amount: totalAmount,
    doc_hash: signedQuote.integridad.hashSHA256,
    created_at: new Date().toLocaleString()
  });
  localStorage.setItem('irene_quotes', JSON.stringify(quotes));

  alert(`Cotización firmada guardada con el Folio: #${folio}.\nTotal: $${formatMoney(totalAmount)} MXN.\nHash SHA-256: ${signedQuote.integridad.hashSHA256.slice(0, 24)}...\nPuedes verificar su integridad en la sección "Seguridad y Docs".`);
}

function saveCartToStorage() {
  try {
    localStorage.setItem('irene_cart', JSON.stringify(state.cart));
  } catch (e) {}
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem('irene_cart');
    if (saved) {
      state.cart = JSON.parse(saved);
      updateCartUI();
    }
  } catch (e) {}
}

// ---------------- SEGURIDAD, DOCUMENTOS ELECTRÓNICOS Y VERIFICADOR ---------------- //
function renderSecurityCatalogInfo() {
  const docsContainer = document.getElementById('electronicDocsList');
  if (docsContainer) {
    docsContainer.innerHTML = IreneCrypto.ELECTRONIC_DOCS_CATALOG.map(d => `
      <div class="doc-item ${d.fiscal ? 'fiscal-sim' : ''}">
        <strong style="display:block; color:var(--dark); margin-bottom:2px;">${escapeHtml(d.tipo)}</strong>
        <span style="color:#475569;">${escapeHtml(d.uso)}</span>
        ${d.leyenda ? `<div style="margin-top:5px; font-weight:700; color:#b45309; font-size:12px;">⚠️ ${escapeHtml(d.leyenda)}</div>` : ''}
      </div>
    `).join('');
  }

  const certsContainer = document.getElementById('certificationMechanismsList');
  if (certsContainer) {
    certsContainer.innerHTML = IreneCrypto.CERTIFICATION_MECHANISMS.map(c => `
      <div class="doc-item">
        <strong style="display:block; color:#0f766e; margin-bottom:2px;">${escapeHtml(c.nombre)}</strong>
        <span style="color:#475569;">${escapeHtml(c.alcance)}</span>
      </div>
    `).join('');
  }
}

function saveSignedDocument(signedDoc) {
  const docs = JSON.parse(localStorage.getItem('irene_signed_docs') || '[]');
  docs.unshift(signedDoc);
  if (docs.length > 30) docs.length = 30;
  localStorage.setItem('irene_signed_docs', JSON.stringify(docs));
  state.latestSignedDoc = signedDoc;
  refreshVerifierDocList();
}

async function ensureSampleSignedDocForTesting() {
  const docs = JSON.parse(localStorage.getItem('irene_signed_docs') || '[]');
  if (docs.length === 0) {
    const sample = await IreneCrypto.signElectronicDocument({
      tipoDocumento: 'Comprobante Electrónico de Cita y Pedido Unificado (Ejemplo)',
      folio: 'IRENE-DEMO-001',
      fechaEmision: '2026-12-05T12:00:00.000Z',
      cliente: { nombre: 'Cliente de Prueba', telefono: '5512345678', correo: 'prueba@esteticairene.mx' },
      cita: {
        servicio: 'Corte de Cabello Dama (Lavado y Peinado Express)',
        precioServicio: 280.00,
        estilistaQueAtendera: 'Irene Mendoza',
        fecha: '2026-12-06',
        horario: '11:00 hrs'
      },
      productosIncluidos: [
        { nombre: 'Aceite de Argán Puro Reestructurante 100ml', cantidad: 1, precioUnitario: 390.00, subtotal: 390.00 }
      ],
      pagoUnificado: {
        totalUnico: 670.00,
        moneda: 'MXN',
        metodo: 'PayPal (Pago Electrónico)',
        estado: 'Pagado vía PayPal (Sandbox Simulado)'
      }
    });
    saveSignedDocument(sample);
  }
}

function refreshVerifierDocList() {
  const select = document.getElementById('verifierDocSelect');
  if (!select) return;
  const docs = JSON.parse(localStorage.getItem('irene_signed_docs') || '[]');
  if (docs.length === 0) return;

  select.innerHTML = docs.map((d, idx) => `
    <option value="${idx}">#${escapeHtml(d.documento.folio)} — ${escapeHtml(d.documento.tipoDocumento)} ($${formatMoney(d.documento.pagoUnificado?.totalUnico || d.documento.totalEstimado || d.documento.total || 0)} MXN)</option>
  `).join('');

  loadDocumentIntoVerifier(0);
}

let activeVerifierOriginalDoc = null;

function loadDocumentIntoVerifier(index) {
  const docs = JSON.parse(localStorage.getItem('irene_signed_docs') || '[]');
  const docObj = docs[parseInt(index) || 0];
  if (!docObj) return;

  activeVerifierOriginalDoc = docObj;
  document.getElementById('verifierJsonInput').value = JSON.stringify(docObj.documento, null, 2);
  document.getElementById('verifierExpectedHash').textContent = docObj.integridad.hashSHA256;
  document.getElementById('verifierSignatureBox').textContent = docObj.integridad.firmaDigital;
  const resBox = document.getElementById('verificationResultBox');
  if (resBox) {
    resBox.className = 'verification-result';
    resBox.style.display = 'none';
  }
}

async function runIntegrityVerification() {
  if (!activeVerifierOriginalDoc) {
    alert('No hay documento seleccionado para verificar.');
    return;
  }

  const resBox = document.getElementById('verificationResultBox');
  let parsedDoc;
  try {
    parsedDoc = JSON.parse(document.getElementById('verifierJsonInput').value);
  } catch (e) {
    resBox.className = 'verification-result invalid';
    resBox.style.display = 'block';
    resBox.innerHTML = '<strong>✗ Error de formato JSON:</strong> El contenido fue editado rompiendo la sintaxis JSON válida.';
    return;
  }

  const check = await IreneCrypto.verifyElectronicDocument({
    documento: parsedDoc,
    integridad: activeVerifierOriginalDoc.integridad
  });

  resBox.style.display = 'block';
  if (check.valid) {
    resBox.className = 'verification-result valid';
    resBox.innerHTML = `
      <strong>✓ VERIFICACIÓN EXITOSA: DOCUMENTO ÍNTEGRO Y FIRMA DIGITAL VÁLIDA</strong><br>
      <span>${escapeHtml(check.reason)}</span><br>
      <small style="display:block; margin-top:6px;">Hash recalculado SHA-256: <code>${check.recalculatedHash}</code></small>
      <small style="display:block; margin-top:4px;"><em>Nota: La verificación mediante hash confirma integridad técnica, pero no sustituye una certificación formal ante autoridad.</em></small>
    `;
  } else {
    resBox.className = 'verification-result invalid';
    resBox.innerHTML = `
      <strong>✗ ALERTA DE INTEGRIDAD: DOCUMENTO ALTERADO O FIRMA INVÁLIDA</strong><br>
      <span>${escapeHtml(check.reason)}</span><br>
      <small style="display:block; margin-top:6px;">Hash esperado: <code>${check.expectedHash}</code></small>
      <small style="display:block; margin-top:4px;">Hash recalculado: <code>${check.recalculatedHash}</code></small>
    `;
  }
}

function simulateDocumentTampering() {
  const textarea = document.getElementById('verifierJsonInput');
  if (!textarea || !textarea.value) return;
  try {
    const obj = JSON.parse(textarea.value);
    if (obj.pagoUnificado && typeof obj.pagoUnificado.totalUnico === 'number') {
      obj.pagoUnificado.totalUnico = 1.00;
    } else if (typeof obj.totalEstimado === 'number') {
      obj.totalEstimado = 1.00;
    } else {
      obj.alteracionSimulada = 'MONTO_MODIFICADO_NO_AUTORIZADO';
    }
    textarea.value = JSON.stringify(obj, null, 2);
    runIntegrityVerification();
  } catch (e) {
    textarea.value = textarea.value + ' ';
    runIntegrityVerification();
  }
}

function restoreOriginalDocumentToVerifier() {
  const select = document.getElementById('verifierDocSelect');
  loadDocumentIntoVerifier(select ? select.value : 0);
  runIntegrityVerification();
}

async function generateSimulatedFiscalNoteForLatest() {
  if (!state.latestSignedDoc) return;
  const orig = state.latestSignedDoc.documento;
  const total = orig.pagoUnificado ? orig.pagoUnificado.totalUnico : 0;
  const subtotalSinIva = +(total / 1.16).toFixed(2);
  const iva = +(total - subtotalSinIva).toFixed(2);

  const fiscalSim = await IreneCrypto.signElectronicDocument({
    tipoDocumento: 'Nota / Pre-Factura Electrónica Simulada (CFDI 4.0 de Prueba)',
    esDocumentoFiscalSimulado: true,
    leyendaObligatoria: 'DOCUMENTO FISCAL SIMULADO PARA PRUEBAS — SIN VALIDEZ FISCAL',
    folioOperacionOrigen: orig.folio,
    folioFiscalSimuladoUUID: `SIM-${Math.random().toString(16).slice(2, 10).toUpperCase()}-4000-IRENE`,
    emisorRFC: 'XAXX010101000 (Simulado)',
    receptorNombre: orig.cliente?.nombre || 'Público en General',
    subtotalSinIVA: subtotalSinIva,
    iva16Porciento: iva,
    total,
    moneda: 'MXN'
  });

  saveSignedDocument(fiscalSim);

  const preview = document.getElementById('simulatedFiscalNotePreview');
  if (preview) {
    preview.style.display = 'block';
    preview.innerHTML = `
      <div style="font-weight: 800; color: #b45309; margin-bottom: 6px;">⚠️ DOCUMENTO FISCAL SIMULADO — SIN VALIDEZ FISCAL</div>
      <div><strong>Folio Simulado:</strong> ${escapeHtml(fiscalSim.documento.folioFiscalSimuladoUUID)}</div>
      <div><strong>Receptor:</strong> ${escapeHtml(fiscalSim.documento.receptorNombre)} | <strong>Subtotal:</strong> $${formatMoney(subtotalSinIva)} | <strong>IVA (16%):</strong> $${formatMoney(iva)} | <strong>Total:</strong> $${formatMoney(total)} MXN</div>
      <div style="margin-top: 6px; font-family: monospace; font-size: 11px; word-break: break-all;"><strong>Hash SHA-256:</strong> ${fiscalSim.integridad.hashSHA256}</div>
      <div style="margin-top: 4px; font-size: 11px; color: #78350f;">La verificación mediante hash no sustituye una certificación formal ante el SAT o un PAC autorizado.</div>
    `;
  }
}

function downloadLatestSignedDocument() {
  if (!state.latestSignedDoc) return;
  const blob = new Blob([JSON.stringify(state.latestSignedDoc, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `documento-firmado-${state.latestSignedDoc.documento.folio || 'irene'}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function inspectLatestDocInVerifier() {
  closeSuccessModal();
  sessionStorage.setItem('irene_admin_open_docs', 'true');
  window.location.href = 'admin.html';
}

// ---------------- AVISOS CONTINUOS ---------------- //
async function fetchAnnouncements() {
  try {
    if (!isStaticHost) {
      const res = await fetch('/api/announcements');
      if (res.ok) {
        const data = await res.json();
        state.announcements = data.announcements;
        renderAnnouncements();
        return;
      }
    }
  } catch (e) {}

  state.announcements = JSON.parse(localStorage.getItem('irene_announcements') || JSON.stringify(SEED_DATA.announcements));
  renderAnnouncements();
}

function renderAnnouncements() {
  const container = document.getElementById('announcementsGrid');
  if (!container) return;

  if (state.announcements.length === 0) {
    container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No hay avisos recientes por el momento.</div>';
    return;
  }

  container.innerHTML = state.announcements.map(a => `
    <div class="announcement-card">
      <span class="badge">${escapeHtml(a.badge || 'Aviso')}</span>
      <h4>${escapeHtml(a.title)}</h4>
      <p>${escapeHtml(a.content)}</p>
    </div>
  `).join('');
}

// ---------------- ENCUESTA DE VALIDACIÓN DEL PMV (GOOGLE FORMS) ---------------- //
function openSurveyModal() {
  window.open('https://forms.gle/UmgKvbkTxQmPfpWo6', '_blank');
}

function closeSurveyModal() {
  const modal = document.getElementById('surveyModal');
  if (modal) modal.classList.remove('active');
}

// ---------------- UTILIDADES ---------------- //
function formatMoney(amount) {
  return parseFloat(amount || 0).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function escapeQuote(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "\\'");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showQuickToast(msg, onCtaClick = null) {
  if (state.activeToastEl) {
    state.activeToastEl.remove();
    state.activeToastEl = null;
  }

  const toast = document.createElement('div');
  toast.className = 'irene-toast';

  const textDiv = document.createElement('div');
  textDiv.style.fontSize = '13.5px';
  textDiv.style.lineHeight = '1.4';
  textDiv.textContent = msg;
  toast.appendChild(textDiv);

  if (onCtaClick) {
    const actions = document.createElement('div');
    actions.className = 'irene-toast-actions';

    const goBtn = document.createElement('button');
    goBtn.type = 'button';
    goBtn.className = 'btn btn-primary btn-sm';
    goBtn.textContent = 'Ir a Cotizador / Pagar →';
    goBtn.onclick = () => {
      onCtaClick();
      toast.remove();
    };

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-secondary btn-sm';
    closeBtn.textContent = 'Seguir aquí';
    closeBtn.onclick = () => toast.remove();

    actions.appendChild(goBtn);
    actions.appendChild(closeBtn);
    toast.appendChild(actions);
  }

  document.body.appendChild(toast);
  state.activeToastEl = toast;

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }
  }, onCtaClick ? 5500 : 2800);
}

// ---------------- MENÚ MÓVIL ---------------- //
function toggleMobileNav() {
  const navLinks = document.getElementById('mainNavLinks');
  const toggleBtn = document.getElementById('mobileMenuToggle');
  if (navLinks) navLinks.classList.toggle('mobile-open');
  if (toggleBtn) toggleBtn.classList.toggle('open');
}

function closeMobileMenu() {
  const navLinks = document.getElementById('mainNavLinks');
  const toggleBtn = document.getElementById('mobileMenuToggle');
  if (navLinks) navLinks.classList.remove('mobile-open');
  if (toggleBtn) toggleBtn.classList.remove('open');
}
