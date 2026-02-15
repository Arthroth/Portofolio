// 1. Fungsi untuk memuat Meta, Header, dan Footer
const loadComponents = async () => {
    const components = [
        { id: 'meta-placeholder', file: 'meta.html', isHead: true },
        { id: 'header-placeholder', file: 'header.html', isHead: false },
        { id: 'footer-placeholder', file: 'footer.html', isHead: false }
    ];

    for (const comp of components) {
        const placeholder = comp.isHead ? document.head : document.getElementById(comp.id);
        if (placeholder) {
            try {
                const response = await fetch(comp.file);
                const data = await response.text();
                if (comp.isHead) {
                    placeholder.insertAdjacentHTML('beforeend', data);
                } else {
                    placeholder.innerHTML = data;
                }
            } catch (err) {
                console.error(`Gagal memuat ${comp.file}:`, err);
            }
        }
    }
    
    // Inisialisasi ulang AOS setelah semua komponen masuk
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: false });
        AOS.refresh();
    }
    setActiveLink();
};

// 2. Fungsi Menandai Menu Aktif
const setActiveLink = () => {
    const page = window.location.pathname.split("/").pop() || "index.html";
    const links = {
        "index.html": "nav-home",
        "about.html": "nav-about",
        "contact.html": "nav-contact",
        "project.html": "nav-project"
    };
    document.getElementById(links[page])?.classList.add('active');
};

// 3. Efek Navbar Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
        window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
    }
});

// 4. Jalankan saat DOM siap
document.addEventListener('DOMContentLoaded', loadComponents);