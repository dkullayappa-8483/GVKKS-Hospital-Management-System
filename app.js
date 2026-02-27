/**
 * Vydhyashala App Logic
 * Hackathon Project Implementation
 */

// --- I18N Translation Dictionary ---
const I18N = {
    'en': {
        'app_title': 'MediAccess',
        'app_desc': 'Hospital Management System',
        'select_loc': 'Select Your Location',
        'lbl_state': 'State',
        'lbl_district': 'District',
        'lbl_city': 'City / Area',
        'btn_explore': 'Explore Hospitals',
        'opt_state': 'Choose a State',
        'opt_dist': 'Choose a District',
        'opt_dist_first': 'Choose District first',
        'opt_city': 'Choose a City',
        'opt_city_first': 'Choose City first',
        'nav_dash': 'Dashboard',
        'nav_change': 'Change Location',
        'btn_amb': 'Ambulance Alert',
        'btn_portal': 'Patient Portal',
        'btn_admin': 'Admin (Add Hospital)',
        'bb_title': 'Blood Bank',
        'bb_desc': 'Register & Donate',
        'search_hosp': 'Search by disease or specs...',
        'btn_back': 'Back',
        'btn_rate': 'Rate Us',
        'tab_docs': 'Doctors & Appointments',
        'tab_fac': 'Facilities & Beds',
        'tab_pharm': 'Medical Centre',
        'tab_tests': 'Clinics & Tests'
    },
    'te': {
        'app_title': 'మెడియాక్సెస్',
        'app_desc': 'హాస్పిటల్ మేనేజ్‌మెంట్ సిస్టమ్',
        'select_loc': 'మీ స్థానాన్ని ఎంచుకోండి',
        'lbl_state': 'రాష్ట్రం',
        'lbl_district': 'జిల్లా',
        'lbl_city': 'నగరం / ప్రాంతం',
        'btn_explore': 'ఆసుపత్రులను అన్వేషించండి',
        'opt_state': 'రాష్ట్రాన్ని ఎంచుకోండి',
        'opt_dist': 'జిల్లాను ఎంచుకోండి',
        'opt_dist_first': 'ముందుగా జిల్లాను ఎంచుకోండి',
        'opt_city': 'నగరాన్ని ఎంచుకోండి',
        'opt_city_first': 'ముందుగా నగరాన్ని ఎంచుకోండి',
        'nav_dash': 'డాష్‌బోర్డ్',
        'nav_change': 'స్థానం మార్చండి',
        'btn_amb': 'అంబులెన్స్ అలర్ట్',
        'btn_portal': 'పేషెంట్ పోర్టల్',
        'btn_admin': 'అడ్మిన్ యాడ్ హాస్పిటల్',
        'bb_title': 'బ్లడ్ బ్యాంక్',
        'bb_desc': 'నమోదు & దానం',
        'search_hosp': 'వ్యాధి లేదా స్పెషాలిటీ ద్వార శోధించండి...',
        'btn_back': 'వెనక్కి',
        'btn_rate': 'రేట్ చేయండి',
        'tab_docs': 'వైద్యులు & అపాయింట్‌మెంట్లు',
        'tab_fac': 'సదుపాయాలు & బెడ్స్',
        'tab_pharm': 'మెడికల్ సెంటర్',
        'tab_tests': 'క్లినిక్‌లు & పరీక్షలు'
    },
    'hi': {
        'app_title': 'मेडीएक्सेस',
        'app_desc': 'अस्पताल प्रबंधन प्रणाली',
        'select_loc': 'अपना स्थान चुनें',
        'lbl_state': 'राज्य',
        'lbl_district': 'ज़िला',
        'lbl_city': 'शहर / क्षेत्र',
        'btn_explore': 'अस्पतालों का अन्वेषण करें',
        'opt_state': 'एक राज्य चुनें',
        'opt_dist': 'एक ज़िला चुनें',
        'opt_dist_first': 'पहले ज़िला चुनें',
        'opt_city': 'एक शहर चुनें',
        'opt_city_first': 'पहले शहर चुनें',
        'nav_dash': 'डैशबोर्ड',
        'nav_change': 'स्थान बदलें',
        'btn_amb': 'एम्बुलेंस अलर्ट',
        'btn_portal': 'रोगी पोर्टल',
        'btn_admin': 'व्यवस्थापक (अस्पताल जोड़ें)',
        'bb_title': 'ब्लड बैंक',
        'bb_desc': 'पंजीकरण और दान',
        'search_hosp': 'बीमारी या विशेषज्ञता से खोजें...',
        'btn_back': 'वापस',
        'btn_rate': 'हमें रेट करें',
        'tab_docs': 'डॉक्टर और अपॉइंटमेंट',
        'tab_fac': 'सुविधाएं और बिस्तर',
        'tab_pharm': 'मेडिकल सेंटर',
        'tab_tests': 'क्लिनिक और परीक्षण'
    }
};

let currentLang = 'en';

// --- MOCK DATA ---
const DATA = {
    apLocations: {
        'Andhra Pradesh': {
            'Alluri Sitharama Raju': ['Paderu', 'Araku Valley', 'Chintapalli', 'Rampachodavaram'],
            'Anakapalli': ['Anakapalli', 'Chodavaram', 'Madugula', 'Narsipatnam'],
            'Anantapur': ['Anantapur', 'Tadipatri', 'Guntakal', 'Kalyandurg', 'Rayadurg'],
            'Annamayya': ['Rayachoti', 'Madanapalle', 'Rajampet', 'Tamballapalle'],
            'Bapatla': ['Bapatla', 'Chirala', 'Repalle', 'Vemuru'],
            'Chittoor': ['Chittoor', 'Nagari', 'Palamaner', 'Punganur', 'Kuppam'],
            'Dr. B.R. Ambedkar Konaseema': ['Amalapuram', 'Kothapeta', 'Razole', 'Mummidivaram'],
            'East Godavari': ['Rajahmundry', 'Kovvur', 'Nidadavole', 'Gopalapuram'],
            'Eluru': ['Eluru', 'Chintalapudi', 'Denduluru', 'Kaakaluru', 'Polavaram'],
            'Guntur': ['Guntur', 'Tenali', 'Mangalagiri', 'Ponnur', 'Tadikonda'],
            'Kakinada': ['Kakinada', 'Peddapuram', 'Tuni', 'Prathipadu', 'Pithapuram'],
            'Krishna': ['Machilipatnam', 'Gudivada', 'Avanigadda', 'Pedana'],
            'Kurnool': ['Kurnool', 'Adoni', 'Yemmiganur', 'Pattikonda', 'Mantralayam'],
            'Nandyal': ['Nandyal', 'Allagadda', 'Banaganapalle', 'Dhone', 'Srisailam'],
            'NTR': ['Vijayawada', 'Nandigama', 'Jaggayyapeta', 'Mylavaram', 'Tiruvuru'],
            'Palnadu': ['Narasaraopet', 'Chilakaluripet', 'Gurazala', 'Macherla', 'Sattenapalle'],
            'Parvathipuram Manyam': ['Parvathipuram', 'Kurupam', 'Palakonda', 'Salur'],
            'Prakasam': ['Ongole', 'Markapuram', 'Giddalur', 'Kanigiri', 'Darshi'],
            'Srikakulam': ['Srikakulam', 'Palasa', 'Amadalavalasa', 'Narasannapeta', 'Pathapatnam'],
            'Sri Sathya Sai': ['Puttaparthi', 'Dharmavaram', 'Hindupur', 'Kadiri', 'Penukonda'],
            'SPSR Nellore': ['Nellore', 'Kavali', 'Atmakur', 'Kovur', 'Pellakur'],
            'Tirupati': ['Tirupati', 'Srikalahasti', 'Chandragiri', 'Sullurpeta', 'Gudur'],
            'Visakhapatnam': ['Visakhapatnam', 'Bheemili', 'Gajuwaka', 'Pendurthi'],
            'Vizianagaram': ['Vizianagaram', 'Bobbili', 'Cheepurupalli', 'Gajapathinagaram'],
            'West Godavari': ['Bhimavaram', 'Tadepalligudem', 'Tanuku', 'Narasapuram', 'Palakollu'],
            'YSR Kadapa': ['Kadapa', 'Proddatur', 'Badvel', 'Pulivendula', 'Kamalapuram']
        }
    },
    hospitals: [
        // Keeping initial standard locations pre-loaded for demo
        { id: 1, name: 'Sri Balaji Hospital', location: 'Anantapur', rating: 4.8, specs: 'General, Orthopedics' },
        { id: 2, name: 'Prakash Dental', location: 'Anantapur', rating: 4.5, specs: 'Dental Care, Surgery' },
        { id: 3, name: 'Akbar Eye Hospital', location: 'Anantapur', rating: 4.6, specs: 'Ophthalmology, Lasik' },
        { id: 4, name: 'Super Speciality Hospital', location: 'Puttaparthi', rating: 4.9, specs: 'Cardiology, Neurology, Oncology' },
        { id: 5, name: 'Neelima Hospital', location: 'Puttaparthi', rating: 4.2, specs: 'Pediatrics, General' },
        { id: 6, name: 'Surya Hospital', location: 'Puttaparthi', rating: 4.4, specs: 'Gynecology, ENT' }
    ],
    doctorNames: ['Dr. Ramesh', 'Dr. Suresh', 'Dr. Swetha', 'Dr. Anjali', 'Dr. Prakash', 'Dr. Kavya', 'Dr. Abdul', 'Dr. Rajesh', 'Dr. Lakshmi', 'Dr. Kiran'],
    qualifications: ['MBBS, MD', 'MS, FRCS', 'BDS, MDS', 'MBBS, DCH', 'MD Cardiology'],
    tests: ['Blood Test', 'Diabetes (HbA1c)', 'Blood Pressure', 'Thyroid Profile', 'Lipid Profile', 'ECG', 'X-Ray'],
    medicines: [
        { name: 'Paracetamol 500mg', qty: 50, sheets: 5, available: true },
        { name: 'Amoxicillin 250mg', qty: 20, sheets: 2, available: true },
        { name: 'Cetirizine 10mg', qty: 0, sheets: 0, available: false },
        { name: 'Ibuprofen 400mg', qty: 30, sheets: 3, available: true },
        { name: 'Metformin 500mg', qty: 100, sheets: 10, available: true },
        { name: 'Aspirin 75mg', qty: 40, sheets: 4, available: true },
        { name: 'Vitamin C 1000mg', qty: 0, sheets: 0, available: false },
        { name: 'Azithromycin 500mg', qty: 15, sheets: 1, available: true },
        { name: 'Omeprazole 20mg', qty: 60, sheets: 6, available: true },
        { name: 'Losartan 50mg', qty: 25, sheets: 2, available: true },
        { name: 'Pantoprazole 40mg', qty: 0, sheets: 0, available: false },
        { name: 'Dolo 650', qty: 80, sheets: 8, available: true },
        { name: 'Atorvastatin 10mg', qty: 45, sheets: 4, available: true },
        { name: 'Levocetirizine 5mg', qty: 55, sheets: 5, available: true },
        { name: 'Ciprofloxacin 500mg', qty: 0, sheets: 0, available: false }
    ],
    patients: {
        '1': {
            name: 'Gnanesh', disease: 'Type 2 Diabetes', status: 'Stable',
            precautions: ['Monitor blood sugar regularly', 'Take Metformin 500mg daily', 'Exercise for 30 mins'],
            diet: 'Low carb, high fiber diet. Avoid sugary foods and refined carbs.',
            foods: ['Leafy greens', 'Whole grains', 'Lean protein (Chicken, Fish)', 'Nuts and seeds']
        },
        '2': {
            name: 'Ravi Teja', disease: 'Hypertension', status: 'Needs attention',
            precautions: ['Monitor blood pressure weekly', 'Avoid stress', 'Take Losartan daily'],
            diet: 'DASH Diet: Low sodium, rich in potassium and magnesium.',
            foods: ['Bananas', 'Spinach', 'Oats', 'Low-fat dairy', 'Berries']
        },
        '3': {
            name: 'Anusha', disease: 'Anemia', status: 'Recovering',
            precautions: ['Take Iron supplements', 'Avoid tea/coffee with meals', 'Get fresh air'],
            diet: 'High iron and Vitamin C diet to boost absorption.',
            foods: ['Red meat', 'Spinach', 'Citrus fruits', 'Lentils', 'Pomegranates']
        },
        '4': {
            name: 'Kiran', disease: 'Viral Fever', status: 'Critical',
            precautions: ['Strict bed rest', 'Keep hydrated', 'Isolate to prevent spread', 'Take Paracetamol SOS'],
            diet: 'Light, easily digestible, and fluid-rich diet.',
            foods: ['Soups', 'Coconut water', 'Congee / Porridge', 'Boiled vegetables', 'Fruits']
        }
    },
    bloodGroups: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
};

class AppState {
    constructor() {
        this.selectedState = 'Andhra Pradesh'; // Default based on requirements
        this.selectedDistrict = null;
        this.selectedCity = null;

        this.selectedHospital = null;
        this.currentPatient = null;
        this.hospitals = [...DATA.hospitals];
        this.doctorsMap = {}; // Maps hospital ID to doctor list

        // Init mock doctors for each hospital
        this.hospitals.forEach(h => this.generateDoctorsForHospital(h.id));
    }

    generateDoctorsForHospital(hospitalId) {
        let docs = [];
        for (let i = 0; i < 4; i++) {
            let name = DATA.doctorNames[Math.floor(Math.random() * DATA.doctorNames.length)];
            let qual = DATA.qualifications[Math.floor(Math.random() * DATA.qualifications.length)];
            docs.push({ id: `doc_${hospitalId}_${i}`, name, qual, rating: (Math.random() * 1 + 4).toFixed(1) });
        }
        this.doctorsMap[hospitalId] = docs;
    }
}

const state = new AppState();

// --- UI Core Logic ---
const app = {
    init: () => {
        console.log('Vydhyashala Initialization Started');
        // Any init logic
    },

    navigate: (viewId) => {
        document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
            targetView.classList.remove('hidden');
            targetView.classList.add('active');
        }

        const header = document.getElementById('main-header');
        if (viewId === 'location') {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
            document.getElementById('current-location-badge').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${state.selectedCity}, ${state.selectedDistrict}`;
        }
    },

    // --- Location Drill-down Logic ---
    populateStates: () => {
        const stateSelect = document.getElementById('select-state');
        stateSelect.innerHTML = `<option value="" disabled>Choose a State</option>`;

        // Populate based on DATA.apLocations keys
        Object.keys(DATA.apLocations).forEach(st => {
            const opt = document.createElement('option');
            opt.value = st;
            opt.innerText = st;
            stateSelect.appendChild(opt);
        });

        // Auto-select AP since it's the required focus
        stateSelect.value = 'Andhra Pradesh';
        app.onStateChange();
    },

    onStateChange: () => {
        state.selectedState = document.getElementById('select-state').value;
        const distSelect = document.getElementById('select-district');
        const citySelect = document.getElementById('select-city');
        const btn = document.getElementById('btn-explore');

        // Reset children
        distSelect.innerHTML = `<option value="" disabled selected>Choose a District</option>`;
        citySelect.innerHTML = `<option value="" disabled selected>Choose District first</option>`;

        distSelect.disabled = false;
        citySelect.disabled = true;
        btn.disabled = true;

        // Populate districts
        const districts = Object.keys(DATA.apLocations[state.selectedState]);
        districts.sort().forEach(d => {
            const opt = document.createElement('option');
            opt.value = d;
            opt.innerText = d;
            distSelect.appendChild(opt);
        });
    },

    onDistrictChange: () => {
        state.selectedDistrict = document.getElementById('select-district').value;
        const citySelect = document.getElementById('select-city');
        const btn = document.getElementById('btn-explore');

        // Reset cities
        citySelect.innerHTML = `<option value="" disabled selected>Choose a City</option>`;
        citySelect.disabled = false;
        btn.disabled = true;

        // Populate cities
        const cities = DATA.apLocations[state.selectedState][state.selectedDistrict];
        cities.sort().forEach(c => {
            const opt = document.createElement('option');
            opt.value = c;
            opt.innerText = c;
            citySelect.appendChild(opt);
        });
    },

    onCityChange: () => {
        state.selectedCity = document.getElementById('select-city').value;
        document.getElementById('btn-explore').disabled = false;
    },

    exploreCity: () => {
        // If hospital list for city is empty, dynamically generate some to prove it works
        const existing = state.hospitals.filter(h => h.location === state.selectedCity);
        if (existing.length === 0) {
            app.generateMockHospitalsForCity(state.selectedCity);
        }

        document.getElementById('display-loc').innerText = state.selectedCity;

        // Update admin portal select to fix the current city context
        document.getElementById('new-h-loc').innerHTML = `<option value="${state.selectedCity}">${state.selectedCity}</option>`;

        app.navigate('home');
        app.renderHospitals();
    },

    changeLanguage: (lang) => {
        currentLang = lang;
        const langMap = {
            'en': 'English',
            'te': 'Telugu (తెలుగు)',
            'hi': 'Hindi (हिंदी)'
        };

        // Translate all data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (I18N[currentLang][key]) {
                // If it's an input/textarea with placeholder
                if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                    el.placeholder = I18N[currentLang][key];
                } else if (el.tagName === 'OPTION') {
                    el.innerText = I18N[currentLang][key];
                } else {
                    // It's a text node element, keep any child icons intact
                    const icon = el.querySelector('i');
                    if (icon) {
                        el.innerHTML = '';
                        el.appendChild(icon);
                        el.innerHTML += ' ' + I18N[currentLang][key];
                    } else {
                        el.innerText = I18N[currentLang][key];
                    }
                }
            }
        });

        // Retrigger dropdown populations to translate placeholder options
        app.populateStates();

        app.showToast(`Language updated to ${langMap[lang]}. All content will now load in ${langMap[lang]}.`, 'success');
    },

    generateMockHospitalsForCity: (city) => {
        const hospitalTypes = ['General Hospital', 'Multi-Speciality', 'Care Center', 'Kims Hospital', 'Apollo Clinic', 'City Health Centre'];
        const numToGen = Math.floor(Math.random() * 3) + 3; // 3 to 5 hospitals

        for (let i = 0; i < numToGen; i++) {
            const newId = state.hospitals.length + 1;
            const hType = hospitalTypes[Math.floor(Math.random() * hospitalTypes.length)];
            const name = `${city} ${hType}`;
            const rating = (Math.random() * 1.5 + 3.5).toFixed(1);

            state.hospitals.push({
                id: newId,
                name: name,
                location: city,
                rating: rating,
                specs: 'General Care, Emergency, OPD'
            });
            state.generateDoctorsForHospital(newId);
        }
    },

    renderHospitals: (filterText = '') => {
        const grid = document.getElementById('hospitals-grid');
        grid.innerHTML = '';

        let filtered = state.hospitals.filter(h => h.location === state.selectedCity);
        if (filterText) {
            filtered = filtered.filter(h =>
                h.name.toLowerCase().includes(filterText.toLowerCase()) ||
                h.specs.toLowerCase().includes(filterText.toLowerCase())
            );
        }

        if (filtered.length === 0) {
            grid.innerHTML = '<p class="text-muted">No hospitals found matching your criteria.</p>';
            return;
        }

        filtered.forEach(h => {
            const card = document.createElement('div');
            card.className = 'glass-panel hospital-card';
            card.innerHTML = `
                <h3>${h.name}</h3>
                <div class="rating-stars">
                    ${app.getStars(h.rating)} (${h.rating})
                </div>
                <p><i class="fa-solid fa-stethoscope"></i> ${h.specs}</p>
                <button class="btn btn-secondary w-full" onclick="app.openHospital(${h.id})">View Services & Book</button>
            `;
            grid.appendChild(card);
        });
    },

    filterHospitals: () => {
        const text = document.getElementById('hospital-search').value;
        app.renderHospitals(text);
    },

    openHospital: (id) => {
        state.selectedHospital = state.hospitals.find(h => h.id === id);
        const h = state.selectedHospital;

        document.getElementById('hd-name').innerText = h.name;
        document.getElementById('hd-rating').innerHTML = `${app.getStars(h.rating)} (${h.rating})`;
        document.getElementById('hd-specs').innerText = `Specialities: ${h.specs}`;

        app.switchTab('doctors');
        app.navigate('hospital');

        // Render facilities
        const isIcuBooked = Math.random() > 0.5;
        const icuText = isIcuBooked ?
            `<span class="text-danger">Fully Booked (ID: ICU-10${Math.floor(Math.random() * 9)})</span>
             <button class="btn btn-danger btn-sm mt-1" onclick="app.callStaff()"><i class="fa-solid fa-bell"></i> Alert Staff</button>` :
            `<span class="text-success">${Math.floor(Math.random() * 5) + 1} Available</span>`;

        document.getElementById('icu-status').innerHTML = icuText;

        const beds = Math.floor(Math.random() * 50);
        document.getElementById('bed-status').innerHTML = `
            <span class="value">${beds} Beds</span>
            <span class="text-sm">Available next week: <strong class="text-success">+${Math.floor(Math.random() * 10)}</strong></span>
        `;
        document.getElementById('h-blood-status').innerHTML = `<button class="btn btn-outline btn-sm" onclick="app.openBloodBank()"><i class="fa-solid fa-search"></i> Check Availability</button>`;
        document.getElementById('h-ambulance-status').innerHTML = `<span class="text-success"><i class="fa-solid fa-check"></i> 2 Available Now</span>`;

        app.renderDoctors();
        app.renderTests();
        app.renderMedicines('');
    },

    renderDoctors: () => {
        const list = document.getElementById('doctors-list');
        list.innerHTML = '';
        const docs = state.doctorsMap[state.selectedHospital.id];

        docs.forEach(doc => {
            const el = document.createElement('div');
            el.className = 'glass-panel text-center';
            el.innerHTML = `
                <div class="mb-1"><i class="fa-solid fa-user-doctor" style="font-size: 3rem; color: var(--secondary)"></i></div>
                <h3>${doc.name}</h3>
                <p class="text-sm mb-1">${doc.qual}</p>
                <div class="rating-stars mb-1">${app.getStars(doc.rating)}</div>
                <button class="btn btn-primary btn-sm" onclick="app.bookAppointment('${doc.name}')">Book Appointment</button>
            `;
            list.appendChild(el);
        });
    },

    bookAppointment: (doctorName) => {
        document.getElementById('apt-doc-name').innerText = doctorName;
        app.openModal('appointment-modal');
    },

    renderTests: () => {
        const list = document.getElementById('tests-list');
        list.innerHTML = '';
        DATA.tests.forEach(test => {
            const el = document.createElement('div');
            el.className = 'glass-panel flex-between mb-1';
            el.innerHTML = `
                <div>
                    <h4>${test}</h4>
                    <span class="text-sm"><i class="fa-solid fa-indian-rupee-sign"></i> ${Math.floor(Math.random() * 500 + 200)}</span>
                </div>
                <button class="btn btn-outline btn-sm" onclick="app.processPayment('test', '${test}')">Book Test</button>
            `;
            list.appendChild(el);
        });
    },

    renderMedicines: (filterText = '') => {
        const list = document.getElementById('medicine-list');
        list.innerHTML = '';

        let meds = DATA.medicines;
        if (filterText) {
            meds = meds.filter(m => m.name.toLowerCase().includes(filterText.toLowerCase()));
        }

        meds.forEach(m => {
            const badge = m.available ? `<span class="badge-status badge-available">In Stock</span>` : `<span class="badge-status badge-unavailable">Not Available</span>`;
            const qtyText = m.available ? `${m.qty} tabs (${m.sheets} sheets)` : '-';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${m.name}</strong></td>
                <td>${badge}</td>
                <td>${qtyText}</td>
            `;
            list.appendChild(tr);
        });
    },

    filterMedicines: () => {
        const text = document.getElementById('medicine-search').value;
        app.renderMedicines(text);
    },

    switchTab: (tabId) => {
        document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

        document.getElementById(`tab-${tabId}`).classList.remove('hidden');
        event.currentTarget.classList.add('active');
    },

    // --- Actions ---
    triggerAmbulance: () => {
        app.showToast('🚨 Triggering emergency alert to nearest hospital... Please hold on.', 'danger');
        setTimeout(() => {
            const h = state.hospitals.find(h => h.location === state.selectedCity);
            const target = h ? h.name : 'Nearest Center';
            app.showToast(`✅ Ambulance dispatched from ${target}. ETA: 5 mins.`, 'success');
        }, 1500);
    },

    callStaff: () => {
        app.showToast('🔔 Staff has been alerted to the ICU room.', 'info');
    },

    processPayment: (type, title = '') => {
        if (type === 'appointment') {
            const date = document.getElementById('apt-date').value;
            if (!date) return app.showToast('Please select a date first', 'danger');

            app.closeModal('appointment-modal');
            app.showToast('💳 Processing Online Payment...', 'info');
            setTimeout(() => {
                const token = "APT-" + Math.floor(1000 + Math.random() * 9000);
                app.showToast(`✅ Payment Successful! WhatsApp token generated: ${token}`, 'success');
            }, 1000);
        } else if (type === 'test') {
            app.showToast(`💳 Processing Payment for ${title}...`, 'info');
            setTimeout(() => {
                const token = "TST-" + Math.floor(1000 + Math.random() * 9000);
                app.showToast(`✅ Payment Successful! Appointments sent to WhatsApp. Token: ${token}`, 'success');
            }, 1000);
        }
    },

    openBloodBank: () => {
        document.getElementById('bb-loc').innerText = state.selectedCity;
        const availGrid = document.getElementById('bb-availability');
        availGrid.innerHTML = '';

        DATA.bloodGroups.forEach((bg, idx) => {
            const isAvail = Math.random() > 0.3;
            const units = isAvail ? Math.floor(Math.random() * 20) + 1 : 0;
            const styleClass = isAvail ? 'success' : 'danger';

            const div = document.createElement('div');
            div.className = `glass-panel text-center pulse-hover`;
            div.style.padding = '1rem';
            div.innerHTML = `
                <h3 class="text-${styleClass}">${bg}</h3>
                <span class="badge ${isAvail ? 'bg-success' : 'bg-danger'}">${units} Units</span>
            `;
            availGrid.appendChild(div);
        });

        app.openModal('blood-bank-modal');
    },

    registerDonor: () => {
        const name = document.getElementById('donor-name').value;
        const group = document.getElementById('donor-group').value;
        const phone = document.getElementById('donor-phone').value;
        if (!name || !phone) return app.showToast('Please fill all details', 'danger');

        app.showToast(`🩸 Thank you ${name} for registering to donate ${group} blood! Center staff will contact you at ${phone}.`, 'success');
        document.getElementById('donor-name').value = '';
        document.getElementById('donor-phone').value = '';
        app.closeModal('blood-bank-modal');
    },

    // --- Admin ---
    addHospital: () => {
        const name = document.getElementById('new-h-name').value;
        const loc = document.getElementById('new-h-loc').value;
        const specs = document.getElementById('new-h-specs').value;

        if (!name || !loc || !specs) return app.showToast('Fill all fields', 'warning');

        const newId = state.hospitals.length + 1;
        state.hospitals.push({ id: newId, name, location: loc, rating: 5.0, specs });
        state.generateDoctorsForHospital(newId);

        app.showToast(`✅ Admin: Successfully added ${name} to ${loc}`, 'success');
        app.closeModal('admin-modal');
        if (state.selectedCity === loc) app.renderHospitals();
    },

    // --- Patient Portal UI ---
    openPatientPortal: () => {
        app.navigate('patient-portal');
        document.getElementById('patient-login-form').classList.remove('hidden');
        document.getElementById('patient-dashboard').classList.add('hidden');
    },

    loginPatient: () => {
        const id = document.getElementById('patient-id-input').value;
        if (DATA.patients[id]) {
            state.currentPatient = DATA.patients[id];
            const p = state.currentPatient;

            document.getElementById('pd-name').innerText = p.name;
            document.getElementById('pd-id').innerText = id;

            const diseaseAlert = p.status === 'Critical' ? 'alert-danger' : (p.status === 'Stable' ? 'alert-success' : 'alert-warning');
            document.getElementById('pd-disease').innerHTML = `<div class="alert ${diseaseAlert}"><strong>Disease:</strong> ${p.disease} (${p.status})</div>`;

            document.getElementById('pd-precautions').innerHTML = p.precautions.map(i => `<li>${i}</li>`).join('');
            document.getElementById('pd-diet-desc').innerText = p.diet;
            document.getElementById('pd-foods').innerHTML = p.foods.map(i => `<li>${i}</li>`).join('');

            document.getElementById('patient-login-form').classList.add('hidden');
            document.getElementById('patient-dashboard').classList.remove('hidden');

            // clear chatbot history
            document.getElementById('chatbot-messages').innerHTML = `<div class="msg ai">Hello ${p.name}! I am your AI assistant. How can I help you regarding your ${p.disease} today?</div>`;

            app.showToast(`Welcome back, ${p.name}`, 'success');
        } else {
            app.showToast('Invalid ID. Patient not found.', 'danger');
        }
    },

    consultEmergencyDoctor: () => {
        app.showToast('Establishing emergency consult link...', 'danger');
        setTimeout(() => app.showToast('Doctor online. Initiating secure video channel...', 'success'), 1500);
    },

    // --- Chatbot ---
    handleChatKeyPress: (e) => {
        if (e.key === 'Enter') app.sendChatMessage();
    },

    sendChatMessage: () => {
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;

        const chatBox = document.getElementById('chatbot-messages');
        chatBox.innerHTML += `<div class="msg user">${text}</div>`;
        input.value = '';
        chatBox.scrollTop = chatBox.scrollHeight;

        // Mock AI response
        setTimeout(() => {
            const disease = state.currentPatient ? state.currentPatient.disease : 'your condition';
            let response = "I strongly recommend following the diet schedule and drinking plenty of water.";
            if (text.toLowerCase().includes('fruit')) {
                response = "Fruits like berries and apples are great. Avoid overripe fruits if you are monitoring sugar levels.";
            } else if (text.toLowerCase().includes('pain') || text.toLowerCase().includes('emergency')) {
                response = "If you are experiencing severe pain, please use the Emergency Consult immediately or press the ambulance alert!";
            } else {
                response = `Regarding ${disease}, stick to the precautions listed above. Would you like me to book a follow-up test?`;
            }

            chatBox.innerHTML += `<div class="msg ai">${response}</div>`;
            chatBox.scrollTop = chatBox.scrollHeight;
        }, 1000);
    },

    // --- Utility Functions ---
    getStars: (rating) => {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5 ? 1 : 0;
        let starsHTML = '';
        for (let i = 0; i < fullStars; i++) starsHTML += '<i class="fa-solid fa-star"></i>';
        if (halfStar) starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
        for (let i = starsHTML.match(/fa-star/g).length; i < 5; i++) starsHTML += '<i class="fa-regular fa-star"></i>';
        return starsHTML;
    },

    openModal: (id) => document.getElementById(id).classList.remove('hidden'),
    closeModal: (id) => document.getElementById(id).classList.add('hidden'),

    showToast: (msg, type = 'info') => {
        const t = document.createElement('div');
        t.className = `toast toast-${type}`;

        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'danger') icon = 'fa-triangle-exclamation';

        t.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${msg}</span>`;
        document.getElementById('toast-container').appendChild(t);

        setTimeout(() => {
            t.classList.add('hide');
            setTimeout(() => t.remove(), 300);
        }, 3000);
    }
};

window.onload = () => {
    app.init();
    app.populateStates();
};
