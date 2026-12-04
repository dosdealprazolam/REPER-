const $ = i => document.getElementById(i);
const WA = '51967629555';

const IMG = {
    calcio: 'img/calcio.png',
    luz_ubv: 'img/luz_ubv.png',
    foco_ceramico: 'img/foco_ceramico.png',
    cable_termico: 'img/cable_termico.png',
    luz_uva: 'img/luz_uva.png',
    bombilla_nocturna: 'img/bombilla_nocturna.png',
    papilla_drosofilas: 'img/papilla_drosofilas.png',
    alimento_congelado: 'img/alimento_congelado.png',
    latas_monoproteicas: 'img/latas_monoproteicas.png',
    pejerrey_liofilizado: 'img/pejerrey_liofilizado.png',
    incubadora_reper: 'img/incubadora_reper.png',
    insect_protein: 'img/insect_protein.png',
    insect_food: 'img/insect_food.png',
    ratonina_reper: 'img/ratonina_reper.png',
    larva_deshidratada: 'img/larva_deshidratada.png',
    larcos: 'img/larcos.png',
    mice: 'img/mice_congelado.png',
    incubadora_mediana: 'img/incubadora_mediana.png',
    incubadora_pequena: 'img/incubadora_pequena.png',
    colageno_hidrolizado: 'img/colageno_hidrolizado.png',
    soldado_alimento: 'img/soldado_alimento.png',
    runner_comida: 'img/runner_comida.png',
    lobster_alimento: 'img/lobster_alimento.png'
};

// Catálogo Veterinario Especializado en Reptiles
const PR = [
    {
        id: 'calcio_reper',
        n: 'Calcio Puro con D3 Grado Veterinario',
        c: 'suplementos',
        p: 'S/ 80',
        val: 80,
        i: 'calcio',
        spec: 'Saurios, Geckos y Tortugas',
        badge: 'Prevención MBD',
        t: 'Micro-pulverizado libre de fósforo enriquecido con vitamina D3. Esencial para la osificación, prevención de Enfermedad Ósea Metabólica (MBD/EOM) y viabilidad de cáscaras en hembras reproductoras.'
    },
    {
        id: 'luz_ubv_tropical',
        n: 'Lámpara UBV Tropical 20W/25W',
        c: 'luz',
        p: 'S/ 55',
        val: 55,
        i: 'luz_ubv',
        spec: 'Reptiles Diurnos Tropicales',
        badge: 'Fotobiología UBV',
        t: 'Emisión focalizada en espectro 290–320 nm requerida para la síntesis endógena de colecalciferol (D3) y asimilación de calcio. Ideal para camaleones, lagartos y tortugas.'
    },
    {
        id: 'foco_ceramico',
        n: 'Emisor Térmico Cerámico Infrarrojo',
        c: 'luz',
        p: 'S/ 45',
        val: 45,
        i: 'foco_ceramico',
        spec: 'Serpientes, Geckos y Varánidos',
        badge: 'Gradiente Nocturno',
        t: 'Genera calor infrarrojo de onda larga sin radiación lumínica. Mantiene la temperatura metabólica basal 24/7 sin desestabilizar el fotoperiodo ni el ciclo circadiano del reptil.'
    },
    {
        id: 'cable_termico',
        n: 'Cable Térmico con Doble Silicona',
        c: 'luz',
        p: 'S/ 45',
        val: 45,
        i: 'cable_termico',
        spec: 'Reptiles Terrestres y Fosos',
        badge: 'Calor Conductivo',
        t: 'Proporciona calor por conducción desde la base del terrario. Esencial para estimular la motilidad gastrointestinal y digestión óptima en serpientes y geckos terrestres.'
    },
    {
        id: 'luz_uva_halogeno',
        n: 'Lámpara Halógena UVA Basking Spot',
        c: 'luz',
        p: 'S/ 45',
        val: 45,
        i: 'luz_uva',
        spec: 'Pogonas, Iguanas y Tortugas',
        badge: 'Zona de Asoleo',
        t: 'Proyecta un gradiente térmico focal con radiación UVA. Indispensable para la percepción cromática tetra-cromática de los reptiles, estimulación del apetito y comportamiento natural de asoleo.'
    },
    {
        id: 'bombilla_nocturna',
        n: 'Bombilla Nocturna Moonlight Heat',
        c: 'luz',
        p: 'S/ 45',
        val: 45,
        i: 'bombilla_nocturna',
        spec: 'Especies Nocturnas y Crepusculares',
        badge: 'Calor sin Estrés',
        t: 'Emisión de calor suave con tenue luz azul-púrpura que simula el claro de luna. Permite la monitorización etológica del reptil nocturno sin inducir estrés foto-lumínico.'
    },
    {
        id: 'colageno_hidrolizado',
        n: 'Colágeno Hidrolizado Veterinario',
        c: 'suplementos',
        p: 'S/ 80',
        val: 80,
        i: 'colageno_hidrolizado',
        spec: 'Todo tipo de Reptiles',
        badge: 'Ecdisis y Articulaciones',
        t: 'Aminoácidos bioactivos de alta solubilidad. Facilita la muda de piel (ecdisis), regeneración de escamas, salud de plastrón y elasticidad articular en ejemplares juveniles o en recuperación.'
    },
    {
        id: 'larva_mosca_soldado',
        n: 'Larva Viva de Mosca Soldado (1000 u.)',
        c: 'alimento_vivo',
        p: 'S/ 35',
        val: 35,
        i: 'soldado_alimento',
        spec: 'Pogonas, Camaleones y Geckos',
        badge: 'Alto Calcio Natural',
        t: 'Hermetia illucens criadas con estándares higiénicos. Ratio Ca:P naturalmente balanceado (1.5:1 a 2:1), ricas en ácido láurico antimicrobial. Disponibles en porciones de 250, 500 y 1000 larvas.'
    },
    {
        id: 'cucaracha_red_runner',
        n: 'Cucaracha Red Runner (Alimento Vivo)',
        c: 'alimento_vivo',
        p: 'S/ 30',
        val: 30,
        i: 'runner_comida',
        spec: 'Saurios y Anfibios Insectívoros',
        badge: 'Digestibilidad Superior',
        t: 'Shelfordella lateralis de exoesqueleto blando que no causa impacción intestinal. Alto movimiento que desencadena el instinto predatorio. Seleccionadas por tallas desde crías hasta adultas.'
    },
    {
        id: 'cucaracha_lobster',
        n: 'Cucaracha Lobster (Alimento Vivo)',
        c: 'alimento_vivo',
        p: 'S/ 25',
        val: 25,
        i: 'lobster_alimento',
        spec: 'Reptiles Insectívoros Medianos/Grandes',
        badge: 'Aporte Proteico 36%',
        t: 'Nauphoeta cinerea cultivadas en bioterio controlado. Textura idónea para dragones barbudos, geckos tokay y monitores que requieren presas energéticas y de gran palatabilidad.'
    },
    {
        id: 'insect_food',
        n: 'Insect Food REPER (Fórmula Gut-Loading)',
        c: 'alimento',
        p: 'S/ 45',
        val: 45,
        i: 'insect_food',
        spec: 'Nutrición de Presas Vivas',
        badge: 'Carga Intestinal Clínica',
        t: 'Complejo balanceado con 25 nutrientes, prebióticos, probióticos y minerales quelados. Transfiere micronutrientes vitales directamente al reptil mediante la técnica de gut-loading.'
    },
    {
        id: 'insect_protein',
        n: 'Insect Protein Formula (75–85% Prot.)',
        c: 'alimento',
        p: 'S/ 65',
        val: 65,
        i: 'insect_protein',
        spec: 'Hembras Gestantes y Crías',
        badge: 'Alta Concentración',
        t: 'Concentrado proteico purificado para animales en post-oviposición, pérdida de masa muscular o dietas reconstituyentes bajo supervisión clínica o en temporadas de reproducción.'
    },
    {
        id: 'larva_deshidratada',
        n: 'Larva Deshidratada de Grado Zoológico',
        c: 'alimento',
        p: 'S/ 65',
        val: 65,
        i: 'larva_deshidratada',
        spec: 'Tortugas de Agua, Lagartos y Omnívoros',
        badge: 'Conservación Segura',
        t: 'Insectos seleccionados y deshidratados a baja temperatura para preservar ácidos grasos esenciales y aminoácidos sin riesgo de descomposición ni necesidad de refrigeración.'
    },
    {
        id: 'papilla_drosofilas',
        n: 'Papilla para Cultivo de Drosófilas',
        c: 'alimento',
        p: 'S/ 36',
        val: 36,
        i: 'papilla_drosofilas',
        spec: 'Dendrobates, Geckos Enanos y Crías',
        badge: 'Antifúngico Seguro',
        t: 'Sustrato nutritivo enriquecido con inhibidores orgánicos de moho. Garantiza generaciones masivas y vigorosas de moscas de la fruta sin alas para neonatos y especies micro-herpetológicas.'
    },
    {
        id: 'pejerrey_liofilizado',
        n: 'Pejerrey Liofilizado de Mar Peruano',
        c: 'alimento',
        p: 'S/ 40',
        val: 40,
        i: 'pejerrey_liofilizado',
        spec: 'Tortugas Acuáticas y Caimanes',
        badge: 'Omega-3 Marino',
        t: 'Liofilización al vacío tras cocción térmica. Elimina completamente la tiaminasa activa y parásitos marinos mientras mantiene calcio esquelético íntegro y sabor natural irresistible.'
    },
    {
        id: 'latas_monoproteicas',
        n: 'Latas Húmedas Monoproteicas',
        c: 'alimento',
        p: 'S/ 25',
        val: 25,
        i: 'latas_monoproteicas',
        spec: 'Tupinambis, Varánidos y Omnívoros',
        badge: 'Dieta de Exclusión',
        t: 'Alimento húmedo estéril con una única fuente de proteína cárnica. Ideal para reptiles con intolerancias gastrointestinales, convalecientes o como suplemento reconstituyente.'
    },
    {
        id: 'ratonina_reper',
        n: 'Ratonina REPER (Alimento Bioterio)',
        c: 'alimento',
        p: 'S/ 12',
        val: 12,
        i: 'ratonina_reper',
        spec: 'Cría de Roedores para Presas',
        badge: 'Nutrición Base 19.5% Prot.',
        t: 'Pellet balanceado formulated para roedores de bioterio. Garantiza que las presas destinadas a tus ofidios crezcan con perfiles nutricionales completos y vísceras saludables.'
    },
    {
        id: 'incubadora_pequena',
        n: 'Incubadora Digital Compacta REPER (18 Huevos)',
        c: 'incubacion',
        p: 'S/ 350',
        val: 350,
        i: 'incubadora_pequena',
        spec: 'Geckos, Serpientes y Pequeños Saurios',
        badge: 'Control Térmico PID',
        t: 'Sistema automático con microcontrolador digital, pantalla LED, visualización periférica 360°, flujo de aire uniforme y estabilidad térmica con precisión de ±0.1 °C.'
    },
    {
        id: 'incubadora_mediana',
        n: 'Incubadora Mediana con Humidificación',
        c: 'incubacion',
        p: 'S/ 550',
        val: 550,
        i: 'incubadora_mediana',
        spec: 'Tortugas, Pitones, Boas y Caimanes',
        badge: 'Humedad & Grados Estables',
        t: 'Control digital microclimático de temperatura y humedad relativa. Esencial para evitar la desecación de puestas herpetológicas o malformaciones embrionarias por gradientes inestables.'
    },
    {
        id: 'incubadora_profesional',
        n: 'Incubadora Profesional Master REPER',
        c: 'incubacion',
        p: 'S/ 750',
        val: 750,
        i: 'incubadora_reper',
        spec: 'Criaderos Zoológicos y Especialistas',
        badge: 'Capacidad Zoológica',
        t: 'Construcción reforzada de alto aislamiento para incubación intensiva de múltiples especies de quelonios y ofidios. Control de temperatura multizona para determinación de sexo por TSD.'
    }
];

// Presas congeladas bioseguras
const FZ = [
    {
        id: 'raton_congelado_adulto',
        n: 'Ratón Adulto Ultracongelado (28–32 g)',
        d: 'Presas producidas en bioterio cerrado, alimentadas con Ratonina REPER, sacrificadas éticamente con CO2 y congeladas a -20 °C. Cero riesgo de heridas por mordedura y libres de endoparásitos.',
        i: 'mice',
        t: [
            ['1 unidad (Prueba)', 1, 8],
            ['Pack de 10 unidades', 10, 70],
            ['Pack de 36 unidades (Ahorro Criador)', 36, 234]
        ]
    }
];

// Consejos Clínicos y Efemérides Herpetológicas
const VET_TIPS = [
    {
        n: 'Prevención de MBD (Enfermedad Ósea)',
        c: 'suplementos',
        t: 'El 80% de las consultas veterinarias en saurios se deben a deficiencia de calcio y luz UBV. Un suplemento sin fósforo es la mejor medicina preventiva.'
    },
    {
        n: 'Importancia del Gut-Loading',
        c: 'alimento',
        t: 'Un insecto recién comprado tiene su tracto vacío. Si no lo alimentas con nutrientes 24h antes, tu reptil solo ingerirá quitina sin valor vitamínico.'
    },
    {
        n: 'Gradiente de Termorregulación',
        c: 'luz',
        t: 'Sin calor adecuado en el "basking spot", las enzimas digestivas del reptil se inactivan, provocando fermentación y regurgitación del alimento.'
    },
    {
        n: 'Ciclos de Muda (Ecdisis) y Humedad',
        c: 'suplementos',
        t: 'La retención de muda en gecos y serpientes causa constricción vascular y pérdida de falanges. Mantén siempre un refugio húmedo con musgo.'
    },
    {
        n: 'Presas Vivas vs. Congeladas',
        c: 'congelado',
        t: 'Un roedor vivo acorralado puede morder la columna o los ojos de tu serpiente en segundos. Las presas descongeladas al baño maría son 100% seguras.'
    },
    {
        n: 'Renovación de Focos UBV',
        c: 'luz',
        t: 'Las bombillas UBV continúan emitiendo luz visible aunque su radiación UV haya caducado. Es recomendable reemplazarlas cada 6 a 9 meses.'
    },
    {
        n: '21 de octubre: Día de los Reptiles',
        c: 'todo',
        t: 'Cerca del 20% de los reptiles del mundo están amenazados. Cuidarlos bajo estándares zoológicos y nutrición científica promueve su conservación.'
    }
];

// Generador de enlaces WhatsApp
const link = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

// Estado global de la aplicación
let currentCategory = 'todo';
let searchQuery = '';
let cart = [];

// Banners rotativos de salud veterinaria
let currentTipIdx = Math.floor(Math.random() * VET_TIPS.length);
let tipPaused = false;
const prefersReducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;

function setTip(idx) {
    currentTipIdx = (idx + VET_TIPS.length) % VET_TIPS.length;
    const tip = VET_TIPS[currentTipIdx];
    const rn = $('rn'), rx = $('rx'), rv = $('rv');
    if (rn) rn.textContent = tip.n;
    if (rx) rx.textContent = tip.t;
    if (rv) rv.style.display = tip.c ? 'inline-flex' : 'none';
}

function showNextTip(idx) {
    const s = $('rs');
    if (prefersReducedMotion || !s) return setTip(idx);
    s.classList.add('out');
    setTimeout(() => {
        setTip(idx);
        s.classList.remove('out');
    }, 350);
}

const rvEl = $('rv');
if (rvEl) {
    rvEl.onclick = () => {
        const c = VET_TIPS[currentTipIdx].c;
        const behavior = prefersReducedMotion ? 'auto' : 'smooth';
        if (c === 'congelado') {
            $('congelado').scrollIntoView({ behavior });
        } else {
            currentCategory = c || 'todo';
            updateCategoryButtons();
            drawCatalog();
            $('catalogo').scrollIntoView({ behavior });
        }
    };
}

const rbEl = $('rb');
if (rbEl) {
    rbEl.onmouseenter = rbEl.onfocusin = () => tipPaused = true;
    rbEl.onmouseleave = rbEl.onfocusout = () => tipPaused = false;
}

setInterval(() => {
    if (!tipPaused && !document.hidden) {
        showNextTip(Math.floor(Math.random() * VET_TIPS.length));
    }
}, 7000);
setTip(currentTipIdx);

// Carrusel de Hero
const carouselImages = document.querySelectorAll('.hero-carousel img.carousel-img');
const badgeTextEl = $('heroBadgeText');
if (carouselImages.length > 0) {
    let currentCarIdx = 0;
    setInterval(() => {
        carouselImages[currentCarIdx].classList.remove('active');
        currentCarIdx = (currentCarIdx + 1) % carouselImages.length;
        carouselImages[currentCarIdx].classList.add('active');
        if (badgeTextEl) {
            badgeTextEl.innerHTML = carouselImages[currentCarIdx].getAttribute('data-texto');
        }
    }, 4500);
}

// Renderizado de Alimento Congelado
const fzEl = $('fz');
if (fzEl) {
    fzEl.innerHTML = FZ.map(p => `
        <article class="fz">
            <img src="${IMG[p.i] || 'img/mice_congelado.png'}" alt="${p.n}" loading="lazy">
            <div class="fb">
                <span class="tag-accent" style="width:fit-content">Cadena de Frío Garantizada</span>
                <h3>${p.n}</h3>
                <p>${p.d}</p>
                <ul class="tr">
                    ${p.t.map(([label, qty, price]) => `
                        <li>
                            <span>${label}${qty > 1 ? `<small>S/ ${(price / qty).toFixed(2)} por unidad</small>` : ''}</span>
                            <b>S/ ${price}</b>
                        </li>
                    `).join('')}
                </ul>
                <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
                    <button class="b" onclick="addCustomProductToCart('${p.id}', '${p.n}', 70, '${IMG[p.i]}')">
                        + Añadir Pack de 10 a lista
                    </button>
                    <a class="b o s" target="_blank" rel="noopener" href="${link('Hola REPER, quiero consultar por disponibilidad y envíos de: ' + p.n)}">
                        Consultar por WhatsApp
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

// Categorías del Catálogo
const CATEGORIES = [
    { id: 'todo', label: 'Todo el Catálogo' },
    { id: 'suplementos', label: 'Suplementos & Calcio' },
    { id: 'luz', label: 'Iluminación UBV & Calor' },
    { id: 'alimento_vivo', label: 'Alimento Vivo' },
    { id: 'alimento', label: 'Nutrición & Gut-Loading' },
    { id: 'incubacion', label: 'Incubación & Manejo' }
];

function updateCategoryButtons() {
    const ch = $('ch');
    if (!ch) return;
    ch.querySelectorAll('button').forEach(btn => {
        btn.classList.toggle('on', btn.dataset.cat === currentCategory);
    });
}

const chEl = $('ch');
if (chEl) {
    chEl.innerHTML = CATEGORIES.map(c => `
        <button class="${c.id === currentCategory ? 'on' : ''}" data-cat="${c.id}">${c.label}</button>
    `).join('');

    chEl.onclick = e => {
        const btn = e.target.closest('button');
        if (btn && btn.dataset.cat) {
            currentCategory = btn.dataset.cat;
            updateCategoryButtons();
            drawCatalog();
        }
    };
}

// Filtrado y Renderizado del Catálogo
function drawCatalog() {
    const gr = $('gr');
    const resultsMeta = $('resultsMeta');
    const noResults = $('noResults');
    if (!gr) return;

    let items = PR;

    // Filtro por categoría
    if (currentCategory !== 'todo') {
        items = items.filter(p => p.c === currentCategory);
    }

    // Filtro por búsqueda
    const q = searchQuery.trim().toLowerCase();
    if (q) {
        items = items.filter(p => 
            p.n.toLowerCase().includes(q) ||
            p.t.toLowerCase().includes(q) ||
            (p.spec && p.spec.toLowerCase().includes(q)) ||
            (p.badge && p.badge.toLowerCase().includes(q))
        );
    }

    // Actualizar metadata de resultados
    if (resultsMeta) {
        const catObj = CATEGORIES.find(c => c.id === currentCategory);
        const catName = catObj ? catObj.label : 'Productos';
        resultsMeta.textContent = `Mostrando ${items.length} ${items.length === 1 ? 'producto' : 'productos'} en ${catName}${q ? ` para "${searchQuery}"` : ''}`;
    }

    if (items.length === 0) {
        gr.innerHTML = '';
        if (noResults) noResults.style.display = 'block';
        return;
    }

    if (noResults) noResults.style.display = 'none';

    gr.innerHTML = items.map(p => `
        <article class="cd" data-id="${p.id}">
            <div class="ph">
                <img src="${IMG[p.i] || 'img/placeholder.png'}" alt="${p.n}" loading="lazy">
            </div>
            <div class="cb">
                <div class="cb-top">
                    <span class="species-indicator">🦎 ${p.spec || 'Reptiles'}</span>
                    <h3>${p.n}</h3>
                </div>
                <p>${p.t}</p>
                <div class="ft">
                    <div class="price-row">
                        <span class="pr">${p.p}</span>
                        <span class="price-unit">por mayor y menor</span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-add-cart" onclick="addToCart('${p.id}')">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>
                            <span class="txt-desktop">Añadir a lista</span>
                            <span class="txt-mobile">Añadir</span>
                        </button>
                        <a class="btn-direct-wa" target="_blank" rel="noopener" title="Pedir este producto directamente" href="${link(`Hola REPER, deseo consultar y pedir el producto veterinario: ${p.n} (${p.p})`)}">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.17c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.14.1-3.32-.8-2.79-1.15-4.57-4.01-4.71-4.2-.14-.19-1.13-1.5-1.13-2.86 0-1.36.71-2.03.96-2.31.25-.28.55-.35.73-.35.18 0 .37.01.53.02.17.01.4-.06.63.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.15.31-.3.48-.15.17-.31.38-.45.51-.15.15-.3.32-.13.62.17.3.77 1.27 1.66 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.65-.07.18-.19.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.79.84 2.1 1 .31.15.51.23.59.36.07.14.07.79-.17 1.47z"/></svg>
                        </a>
                    </div>
                </div>
            </div>
        </article>
    `).join('');
}

// Control de búsqueda en vivo
const searchInput = $('searchInput');
const clearSearchBtn = $('clearSearch');
let searchDebounceTimer;

if (searchInput) {
    searchInput.addEventListener('input', e => {
        clearTimeout(searchDebounceTimer);
        searchQuery = e.target.value;
        if (clearSearchBtn) {
            clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
        }
        searchDebounceTimer = setTimeout(() => {
            drawCatalog();
        }, 200);
    });
}

if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        drawCatalog();
    });
}

const resetFiltersBtn = $('resetFiltersBtn');
if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
        currentCategory = 'todo';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (clearSearchBtn) clearSearchBtn.style.display = 'none';
        updateCategoryButtons();
        drawCatalog();
    });
}

// Enlaces UBV filtrantes
document.querySelectorAll('.ubv-link, .ubv-filter-btn').forEach(linkEl => {
    linkEl.onclick = e => {
        e.preventDefault();
        currentCategory = 'luz';
        updateCategoryButtons();
        drawCatalog();
        $('catalogo').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };
});

// Sistema de Pedido / Carrito Veterinario
function addToCart(productId) {
    const prod = PR.find(p => p.id === productId);
    if (!prod) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: prod.id,
            name: prod.n,
            price: prod.val,
            priceFormatted: prod.p,
            img: IMG[prod.i] || 'img/placeholder.png',
            qty: 1
        });
    }

    renderCart();
    openCartDrawer();
}

function addCustomProductToCart(id, name, price, imgUrl) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            priceFormatted: `S/ ${price}`,
            img: imgUrl,
            qty: 1
        });
    }
    renderCart();
    openCartDrawer();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    renderCart();
}

function renderCart() {
    const cartCountEl = $('cartCount');
    const cartItemsEl = $('cartItems');
    const cartFooterEl = $('cartFooter');
    const cartTotalEl = $('cartTotal');
    const sendCartWaBtn = $('sendCartWaBtn');

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    if (cartCountEl) cartCountEl.textContent = totalQty;

    if (!cartItemsEl) return;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="cart-empty">
                <p>Tu lista de pedido está vacía</p>
                <span>Explora el catálogo y agrega productos para armar tu cotización veterinaria personalizada.</span>
            </div>
        `;
        if (cartFooterEl) cartFooterEl.style.display = 'none';
        return;
    }

    if (cartFooterEl) cartFooterEl.style.display = 'block';
    if (cartTotalEl) cartTotalEl.textContent = `S/ ${totalPrice.toFixed(2)}`;

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="cart-item-price">${item.priceFormatted}</span>
            </div>
            <div class="cart-stepper">
                <button onclick="changeQty('${item.id}', -1)" aria-label="Disminuir cantidad">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty('${item.id}', 1)" aria-label="Aumentar cantidad">+</button>
            </div>
        </div>
    `).join('');

    // Preparar mensaje de WhatsApp con el pedido estructurado
    let orderMsg = `Hola REPER, deseo cotizar y hacer el siguiente pedido veterinario para reptiles:\n\n`;
    cart.forEach((item, index) => {
        orderMsg += `${index + 1}. ${item.name} x${item.qty} (S/ ${(item.price * item.qty).toFixed(2)})\n`;
    });
    orderMsg += `\n*Subtotal Estimado: S/ ${totalPrice.toFixed(2)}*\n`;
    orderMsg += `Por favor confirmen stock, costos de envío a mi ciudad y asesoría técnica. ¡Gracias!`;

    if (sendCartWaBtn) {
        sendCartWaBtn.href = link(orderMsg);
    }
}

// Manejo del Drawer del Carrito
const cartDrawer = $('cartDrawer');
const cartOverlay = $('cartOverlay');
const cartTrigger = $('cartTrigger');
const cartClose = $('cartClose');

function openCartDrawer() {
    if (cartDrawer) cartDrawer.classList.add('open');
    if (cartOverlay) cartOverlay.classList.add('open');
}

function closeCartDrawer() {
    if (cartDrawer) cartDrawer.classList.remove('open');
    if (cartOverlay) cartOverlay.classList.remove('open');
}

if (cartTrigger) cartTrigger.addEventListener('click', openCartDrawer);
if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

// Menú Móvil Hamburger y Búsqueda Rápida
const menuToggle = $('menuToggle');
const mobileNav = $('mobileNav');
const mobileSearchBtn = $('mobileSearchBtn');

if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', () => {
        if (mobileNav && mobileNav.classList.contains('open')) {
            mobileNav.classList.remove('open');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
        $('catalogo').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setTimeout(() => {
            if (searchInput) searchInput.focus();
        }, 350);
    });
}

if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    mobileNav.querySelectorAll('.m-link').forEach(linkEl => {
        linkEl.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    mobileNav.querySelectorAll('.m-cat-link').forEach(catBtn => {
        catBtn.addEventListener('click', () => {
            currentCategory = catBtn.dataset.cat || 'todo';
            updateCategoryButtons();
            drawCatalog();
            mobileNav.classList.remove('open');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            $('catalogo').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    });
}

// Acordeón Interactivo de FAQ
document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const parent = btn.parentElement;
        const isActive = parent.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
        if (!isActive) {
            parent.classList.add('active');
        }
    });
});

// Enlaces directos a WhatsApp
if ($('wa0')) $('wa0').href = link('Hola REPER, quiero consultar con un especialista sobre la salud y productos para mi reptil');
if ($('wa1')) $('wa1').href = link('Hola REPER, quiero coordinar un pedido veterinario y consultar sobre envíos');
if ($('wa2')) $('wa2').href = link('Hola REPER, quiero consultar por productos veterinarios para reptiles');
if ($('wa3')) $('wa3').href = link('Hola REPER, solicito lista de precios por mayor para clínicas y criaderos');
if ($('waMobile')) $('waMobile').href = link('Hola REPER, deseo asesoría técnica y hacer un pedido');
if ($('waUbv')) $('waUbv').href = link('Hola REPER, deseo saber qué lámpara UBV o calor es la adecuada para mi reptil');
if ($('wa-float')) $('wa-float').href = link('Hola REPER, tengo una consulta sobre productos para mi reptil');

// Control de Tema Claro / Oscuro
function setTema(t) {
    document.documentElement.setAttribute('data-tema', t);
    localStorage.setItem('reper_tema', t);
    document.querySelectorAll('#sw button').forEach(b => b.classList.toggle('on', b.dataset.tema === t));
}

const sw = $('sw');
if (sw) {
    sw.onclick = e => {
        const btn = e.target.closest('button');
        if (btn && btn.dataset.tema) setTema(btn.dataset.tema);
    };
}

const savedTema = localStorage.getItem('reper_tema') || 'base';
setTema(savedTema);

// Botón "Volver arriba"
const scrollTopBtn = $('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// Render inicial
drawCatalog();
renderCart();

// Duplicar nodos de .brands-track para bucle marquee infinito
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.brands-track');
    if (track) {
        const items = Array.from(track.children);
        items.forEach(node => {
            const clone = node.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        });
    }
});
