
        // === Lógica de Traducción ===

        const translations = {
            'en': {
                'title': 'Attendance QR - School Attendance Control',
                'metaDescription': 'Digitize school attendance with QR scanning, anti-fraud validation, and automatic reports for educational institutions.',
                'navLogo': 'Attendance QR',
                'navBeneficios': 'Benefits',
                'navComoFunciona': 'How It Works',
                'navReportes': 'Reports',
                'navCta': 'Book a Demo',
                'heroTitle': 'Log attendance in seconds.<br><span class="text-primary">Validate every credential instantly.</span>',
                'heroSubtitle': 'Digitize your attendance list with your smartphone. No extra hardware, with anti-fraud validation and automatic reports.',
                'heroBtnCta': '<span class="material-symbols-outlined align-middle mr-2">event</span>Book a Demo',
                'heroBtnDemo': 'Watch Video Demo',
                'scannerTitle': 'Scanning Credential...',
                'scannerStatus': 'Camera Active. Connected to Supabase.',
                'stepsTitle': 'Full Control in <span class="text-primary">3 Simple Steps</span>',
                'stepsSubtitle': 'Optimized for teachers. Start your class in seconds, not minutes.',
                'step1Title': '1. Scan the QR',
                'step1Desc': 'Open the app, point your camera at the IPN credential (or any QR), and you are set.',
                'step2Title': '2. Validate Instantly',
                'step2Desc': 'The app verifies authenticity, prevents duplicates, and logs attendance in Supabase.',
                'step3Title': '3. Generate Reports',
                'step3Desc': 'View absences, presents, and late arrivals per student or group. Ready to share.',
                'featuresTitle': 'Designed for <span class="text-primary">Institutions</span>',
                'featuresSubtitle': 'From the classroom to the academic office, we cover the entire workflow.',
                'feature1': 'Supabase Integration',
                'feature2': 'Anti-Fraud (Hash)',
                'feature3': 'Session Management',
                'feature4': 'Lateness Control',
                'feature5': 'Real-time Sync',
                'feature6': 'Offline Mode',
                'feature7': 'IPN Focus',
                'feature8': 'Audit Trail',
                'reportsTitle': 'Analytics that <span class="text-primary">Drive Decisions</span>',
                'reportsSubtitle': 'Clear metrics for directors, coordinators, and teachers. All in one place.',
                'chartTitle': 'Attendance Report (Group 3CM1)',
                'chartLabels': ['Present', 'Absent', 'Late'],
                'chartTooltip': '<strong class="text-text-headings mr-1">This means:</strong> Quickly identify absenteeism patterns to improve student retention.',
                'reportsPresentTitle': 'Present (18)',
                'reportsPresentDesc': 'Validated and synced records. Accurate real-time count.',
                'reportsLateTitle': 'Late (3)',
                'reportsLateDesc': 'Automatic calculation of delay minutes vs. scheduled class time.',
                'reportsAbsentTitle': 'Absent (2)',
                'reportsAbsentDesc': 'Reports ready to share with school administration or academic follow-up.',
                'ctaTitle': 'Ready to Digitize Your Institution?',
                'ctaSubtitle': 'Book a free demo and discover why IPN and other institutions trust our solution.',
                'ctaButton': '<span class="material-symbols-outlined align-middle mr-2">event_available</span> Book a 30-min Demo',
                'ctaTag1': 'SaaS Integration',
                'ctaTag2': 'Onboarding Support',
                'ctaTag3': 'Anti-Fraud Validated',
                'footerLogo': 'Attendance QR',
                'footerSubtitle': 'Digitizing school attendance.',
                'footerRights': '&copy; 2025 Attendance QR. All rights reserved.',
            },
            'es': {
                'title': 'Asistencia QR - Control de Asistencia Escolar',
                'metaDescription': 'Digitaliza la asistencia escolar con escaneo QR, validación antifraude y reportes automáticos para instituciones educativas.',
                'navLogo': 'Asistencia QR',
                'navBeneficios': 'Beneficios',
                'navComoFunciona': 'Cómo Funciona',
                'navReportes': 'Reportes',
                'navCta': 'Agenda una demo',
                'heroTitle': 'Registra la asistencia en segundos.<br><span class="text-primary">Valida cada credencial al instante.</span>',
                'heroSubtitle': 'Digitaliza el pase de lista con tu smartphone. Sin hardware extra, con validación anti-fraude y reportes automáticos.',
                'heroBtnCta': '<span class="material-symbols-outlined align-middle mr-2">event</span>Agenda una demo',
                'heroBtnDemo': 'Ver Video Demo',
                'scannerTitle': 'Escaneando Credencial...',
                'scannerStatus': 'Cámara Activa. Conectado a Supabase.',
                'stepsTitle': 'Control total en <span class="text-primary">3 pasos simples</span>',
                'stepsSubtitle': 'Optimizado para docentes. Inicia tu clase en segundos, no en minutos.',
                'step1Title': '1. Escanea el QR',
                'step1Desc': 'Abre la app, apunta tu cámara a la credencial del IPN (o cualquier QR) y listo.',
                'step2Title': '2. Valida al Instante',
                'step2Desc': 'La app verifica autenticidad, previene duplicados y registra la asistencia en Supabase.',
                'step3Title': '3. Genera Reportes',
                'step3Desc': 'Visualiza faltas, presentes y tardanzas por alumno o grupo. Listo para compartir.',
                'featuresTitle': 'Diseñado para <span class="text-primary">Instituciones</span>',
                'featuresSubtitle': 'Desde el aula hasta la dirección académica, cubrimos todo el flujo.',
                'feature1': 'Integración Supabase',
                'feature2': 'Anti-Fraude (Hash)',
                'feature3': 'Gestión de Sesiones',
                'feature4': 'Control de Tardanzas',
                'feature5': 'Sincronización Real',
                'feature6': 'Modo Offline',
                'feature7': 'Foco en IPN',
                'feature8': 'Trazabilidad (Auditoría)',
                'reportsTitle': 'Analítica que <span class="text-primary">Toma Decisiones</span>',
                'reportsSubtitle': 'Métricas claras para directores, coordinadores y docentes. Todo en un solo lugar.',
                'chartTitle': 'Reporte de Asistencia (Grupo 3CM1)',
                'chartLabels': ['Presentes', 'Faltas', 'Tardanzas'],
                'chartTooltip': '<strong class="text-text-headings mr-1">Esto significa:</strong> Identifica patrones de ausentismo rápidamente para mejorar la retención estudiantil.',
                'reportsPresentTitle': 'Presentes (18)',
                'reportsPresentDesc': 'Registros validados y sincronizados. Conteo exacto en tiempo real.',
                'reportsLateTitle': 'Tardanzas (3)',
                'reportsLateDesc': 'Cálculo automático de minutos de retraso vs. hora de clase programada.',
                'reportsAbsentTitle': 'Faltas (2)',
                'reportsAbsentDesc': 'Reportes listos para compartir con control escolar o seguimiento académico.',
                'ctaTitle': '¿Listo para Digitalizar tu Institución?',
                'ctaSubtitle': 'Agenda una demo gratuita y descubre por qué el IPN y otras instituciones confían en nuestra solución.',
                'ctaButton': '<span class="material-symbols-outlined align-middle mr-2">event_available</span> Agendar una Demo de 30 min',
                'ctaTag1': 'Integración SaaS',
                'ctaTag2': 'Soporte Onboarding',
                'ctaTag3': 'Validado Anti-fraude',
                'footerLogo': 'Asistencia QR',
                'footerSubtitle': 'Digitalizando la asistencia escolar.',
                'footerRights': '&copy; 2025 Asistencia QR. Todos los derechos reservados.',
            }
        };

        const btnEN = document.getElementById('lang-en');
        const btnES = document.getElementById('lang-es');
        let attendanceChart; // Variable para la gráfica

        function setLanguage(lang) {
            localStorage.setItem('language', lang);
            document.documentElement.lang = lang;

            if (lang === 'en') {
                btnEN.classList.remove('opacity-60', 'text-text-body');
                btnEN.classList.add('opacity-100', 'text-primary');
                btnES.classList.remove('opacity-100', 'text-primary');
                btnES.classList.add('opacity-60', 'text-text-body');
            } else {
                btnES.classList.remove('opacity-60', 'text-text-body');
                btnES.classList.add('opacity-100', 'text-primary');
                btnEN.classList.remove('opacity-100', 'text-primary');
                btnEN.classList.add('opacity-60', 'text-text-body');
            }

            document.querySelectorAll('[data-key]').forEach(element => {
                const key = element.getAttribute('data-key');
                if (translations[lang] && translations[lang][key]) {
                    // Actualizar meta description
                    if (element.tagName === 'META') {
                        element.setAttribute('content', translations[lang][key]);
                    } else {
                        element.innerHTML = translations[lang][key];
                    }
                }
            });

            // Actualizar la gráfica
            if (attendanceChart && translations[lang]['chartLabels']) {
                attendanceChart.data.labels = translations[lang]['chartLabels'];
                attendanceChart.update();
            }
        }

        btnEN.addEventListener('click', () => setLanguage('en'));
        btnES.addEventListener('click', () => setLanguage('es'));

        // === Fin Lógica de Traducción ===


        // Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Gráfica de Asistencia
        const ctx = document.getElementById('attendanceChart');
        if (ctx) {
            attendanceChart = new Chart(ctx.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: [], // Se llenarán con la función setLanguage
                    datasets: [{
                        data: [18, 2, 3], // Datos de ejemplo
                        backgroundColor: [
                            '#28a745', // Verde (Presentes)
                            '#dc3545', // Rojo (Faltas)
                            '#ffc107'  // Amarillo (Tardanzas)
                        ],
                        borderColor: ['#fff', '#fff', '#fff'],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 15,
                                font: { size: 13, family: 'Manrope' }
                            }
                        }
                    }
                }
            });
        }

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Cargar Idioma al iniciar
        document.addEventListener('DOMContentLoaded', () => {
            const savedLang = localStorage.getItem('language') || 'en'; // 'en' es el predeterminado
            setLanguage(savedLang);
        });
    