// Translations object with all text content in Spanish and English
const translations = {
    es: {
        nav: {
            home: 'Inicio',
            portfolio: 'Portfolio',
            about: 'Sobre Mí',
            contact: 'Contacto'
        },
        hero: {
            subtitle: 'Modelo Profesional',
            description: 'Editorial | Fashion | Commercial',
            cta: 'Ver Portfolio'
        },
        portfolio: {
            title: 'Portfolio',
            subtitle: 'Una selección de mi trabajo más reciente'
        },
        gallery: {
            item1: {
                title: 'Editorial Fashion',
                subtitle: 'Vogue Collection 2024'
            },
            item2: {
                title: 'High Fashion',
                subtitle: 'Spring Collection'
            },
            item3: {
                title: 'Commercial',
                subtitle: 'Beauty Campaign'
            },
            item4: {
                title: 'Editorial Portrait',
                subtitle: 'Elle Magazine'
            },
            item5: {
                title: 'Pasarela',
                subtitle: 'Fashion Week 2024'
            },
            item6: {
                title: 'Lifestyle',
                subtitle: 'Brand Ambassador'
            }
        },
        about: {
            title: 'Sobre Mí',
            bio1: 'Soy Tatiana, modelo profesional con base en La Plata, Argentina. Mi pasión por el arte y la expresión visual me ha llevado a trabajar en diversos proyectos de moda y publicidad.',
            bio2: 'Especializada en moda editorial, comercial y pasarela, me destaco por mi versatilidad y profesionalismo en cada proyecto. Con 22 años, traigo frescura y dedicación a cada sesión fotográfica.',
            stats: {
                age: 'Años',
                height: 'cm de altura',
                dedication: 'Dedicación'
            },
            details: {
                title: 'Detalles del Perfil',
                height: 'Altura:',
                weight: 'Peso:',
                chest: 'Busto:',
                waist: 'Cintura:',
                hips: 'Cadera:',
                dress: 'Talla vestido:',
                shoe: 'Calzado:',
                hair: 'Cabello:',
                hairColor: 'Rubio',
                eyes: 'Ojos:',
                eyeColor: 'Castaño Claro',
                skin: 'Piel:',
                skinColor: 'Clara',
                tattoo: 'Tatuajes:',
                tattooValue: 'No',
                piercing: 'Piercings:',
                piercingValue: 'No',
                compCard: 'Descargar Comp Card',
                portfolio: 'Descargar Portfolio'
            }
        },
        contact: {
            title: 'Contacto',
            subtitle: '¿Interesado en trabajar juntos?',
            email: 'Email',
            phone: 'Teléfono',
            age: 'Edad',
            years: 'años',
            location: 'Ubicación'
        },
        footer: {
            rights: 'Todos los derechos reservados.'
        }
    },
    en: {
        nav: {
            home: 'Home',
            portfolio: 'Portfolio',
            about: 'About Me',
            contact: 'Contact'
        },
        hero: {
            subtitle: 'Professional Model',
            description: 'Editorial | Fashion | Commercial',
            cta: 'View Portfolio'
        },
        portfolio: {
            title: 'Portfolio',
            subtitle: 'A selection of my most recent work'
        },
        gallery: {
            item1: {
                title: 'Editorial Fashion',
                subtitle: 'Vogue Collection 2024'
            },
            item2: {
                title: 'High Fashion',
                subtitle: 'Spring Collection'
            },
            item3: {
                title: 'Commercial',
                subtitle: 'Beauty Campaign'
            },
            item4: {
                title: 'Editorial Portrait',
                subtitle: 'Elle Magazine'
            },
            item5: {
                title: 'Runway',
                subtitle: 'Fashion Week 2024'
            },
            item6: {
                title: 'Lifestyle',
                subtitle: 'Brand Ambassador'
            }
        },
        about: {
            title: 'About Me',
            bio1: 'I am Tatiana, a professional model based in La Plata, Argentina. My passion for art and visual expression has led me to work on various fashion and advertising projects.',
            bio2: 'Specialized in editorial fashion, commercial, and runway, I stand out for my versatility and professionalism in every project. At 22 years old, I bring freshness and dedication to every photo shoot.',
            stats: {
                age: 'Years',
                height: 'cm height',
                dedication: 'Dedication'
            },
            details: {
                title: 'Profile Details',
                height: 'Height:',
                weight: 'Weight:',
                chest: 'Chest:',
                waist: 'Waist:',
                hips: 'Hips:',
                dress: 'Dress Size:',
                shoe: 'Shoe Size:',
                hair: 'Hair:',
                hairColor: 'Blonde',
                eyes: 'Eyes:',
                eyeColor: 'Light Brown',
                skin: 'Skin:',
                skinColor: 'Light',
                tattoo: 'Tattoos:',
                tattooValue: 'No',
                piercing: 'Piercings:',
                piercingValue: 'No',
                compCard: 'Download Comp Card',
                portfolio: 'Download Portfolio'
            }
        },
        contact: {
            title: 'Contact',
            subtitle: 'Interested in working together?',
            email: 'Email',
            phone: 'Phone',
            age: 'Age',
            years: 'years old',
            location: 'Location'
        },
        footer: {
            rights: 'All rights reserved.'
        }
    }
};

// Get current language from localStorage or default to Spanish
let currentLang = localStorage.getItem('language') || 'es';

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    updateContent();
    updateActiveButton();
}

// Function to update all text content
function updateContent() {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let translation = translations[currentLang];
        
        // Navigate through nested object
        for (let k of keys) {
            translation = translation[k];
        }
        
        if (translation) {
            element.textContent = translation;
        }
    });
}

// Function to update active language button
function updateActiveButton() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateContent();
    updateActiveButton();
    
    // Add click event to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, changeLanguage, currentLang };
}