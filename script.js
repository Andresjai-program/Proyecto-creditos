// Variables globales
let currentSection = 0;
let isAnimating = false;

// Datos simulados del modelo (basados en tu análisis de Python)
const modelData = {
    accuracy: 95.2,
    rocAuc: 0.98,
    precision: 94.8,
    totalRecords: 45000, // Corregido de 10,000 a 45,000
    totalFeatures: 15,
    approvalRate: 78.5,
    confusionMatrix: {
        trueNegative: 8325, // Ajustado proporcionalmente
        falsePositive: 675,  // Ajustado proporcionalmente
        falseNegative: 900,  // Ajustado proporcionalmente
        truePositive: 35100  // Ajustado proporcionalmente
    }
};

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Simulador de Créditos iniciando...');
    initializeApp();
    setupEventListeners();
    animateOnScroll();
    updateMetrics();
    createDistributionChart();
    updateConfusionMatrix();
});

// Función principal de inicialización
function initializeApp() {
    console.log('🚀 Simulador de Créditos iniciando...');
    
    // Mostrar loading inicial
    showLoadingAnimation();
    
    // Simular carga de datos
    setTimeout(() => {
        hideLoadingAnimation();
        animateHeroSection();
    }, 1500);
}

// Configurar event listeners
function setupEventListeners() {
    // Navegación móvil
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Formulario de predicción
    const predictionForm = document.getElementById('predictionForm');
    if (predictionForm) {
        predictionForm.addEventListener('submit', handlePrediction);
    }
    
    // Navegación suave
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            scrollToSection(targetId);
            
            // Cerrar menú móvil si está abierto
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
    
    // Scroll events para efectos visuales
    window.addEventListener('scroll', handleScroll);
    
    // Botones de acción
    const actionButtons = document.querySelectorAll('.btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.classList.contains('btn-primary')) {
                createRippleEffect(e);
            }
        });
    });
}

// Función para navegación suave
function scrollToSection(sectionId) {
    console.log('Navegando a:', sectionId);
    const targetSection = document.querySelector(sectionId);
    if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        // Actualizar navegación activa
        updateActiveNavigation(sectionId);
    } else {
        console.error('Sección no encontrada:', sectionId);
    }
}

// Actualizar navegación activa
function updateActiveNavigation(sectionId) {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
        }
    });
}

// Manejar scroll para efectos visuales
function handleScroll() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    
    // Efecto de header al hacer scroll
    if (scrolled > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Animaciones al hacer scroll
    animateOnScroll();
    
    // Actualizar navegación activa basada en scroll
    updateActiveNavigationOnScroll();
}

// Actualizar navegación activa basada en scroll
function updateActiveNavigationOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Animaciones al hacer scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.analisis-card, .info-card, .form-container, .simulador-card, .explicacion-card, .variable-item, .info-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate-in');
        }
    });
}

// Mostrar animación de carga
function showLoadingAnimation() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading-overlay';
    loadingDiv.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>Iniciando Simulador de Créditos...</p>
            <small>Simulador Educativo</small>
        </div>
    `;
    
    document.body.appendChild(loadingDiv);
    
    // Agregar estilos CSS dinámicamente
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            color: white;
            font-family: 'Inter', sans-serif;
        }
        
        .loading-spinner {
            text-align: center;
        }
        
        .spinner {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(255,255,255,0.3);
            border-top: 4px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        
        .loading-spinner p {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }
        
        .loading-spinner small {
            font-size: 1rem;
            opacity: 0.8;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    
    document.head.appendChild(style);
}

// Ocultar animación de carga
function hideLoadingAnimation() {
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.remove();
        }, 300);
    }
}

// Animación de la sección hero
function animateHeroSection() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroFeatures = document.querySelector('.hero-features');
    const heroButtons = document.querySelector('.hero-buttons');
    const floatingCard = document.querySelector('.floating-card');
    const heroBadge = document.querySelector('.hero-badge');
    
    if (heroBadge) {
        heroBadge.style.opacity = '0';
        heroBadge.style.transform = 'translateY(30px) scale(0.8)';
        setTimeout(() => {
            heroBadge.style.transition = 'all 0.8s ease-out';
            heroBadge.style.opacity = '1';
            heroBadge.style.transform = 'translateY(0) scale(1)';
        }, 100);
    }
    
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroTitle.style.transition = 'all 0.8s ease-out';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroSubtitle.style.transition = 'all 0.8s ease-out';
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 500);
    }
    
    if (heroFeatures) {
        heroFeatures.style.opacity = '0';
        heroFeatures.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroFeatures.style.transition = 'all 0.8s ease-out';
            heroFeatures.style.opacity = '1';
            heroFeatures.style.transform = 'translateY(0)';
        }, 700);
    }
    
    if (heroButtons) {
        heroButtons.style.opacity = '0';
        heroButtons.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroButtons.style.transition = 'all 0.8s ease-out';
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 900);
    }
    
    if (floatingCard) {
        floatingCard.style.opacity = '0';
        floatingCard.style.transform = 'translateY(30px) scale(0.8)';
        setTimeout(() => {
            floatingCard.style.transition = 'all 1s ease-out';
            floatingCard.style.opacity = '1';
            floatingCard.style.transform = 'translateY(0) scale(1)';
        }, 1100);
    }
}

// Actualizar métricas en tiempo real
function updateMetrics() {
    // Simular contador animado para las métricas
    animateCounter('total-records', modelData.totalRecords);
    animateCounter('total-features', modelData.totalFeatures);
    animateCounter('approval-rate', modelData.approvalRate, '%');
}

// Animación de contador
function animateCounter(elementId, targetValue, suffix = '') {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let currentValue = 0;
    const increment = targetValue / 60; // Más suave para números grandes
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(timer);
        }
        
        if (suffix === '%') {
            element.textContent = currentValue.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(currentValue).toLocaleString();
        }
    }, 25);
}

// Crear gráfico de distribución
function createDistributionChart() {
    const canvas = document.getElementById('distributionChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Datos simulados para el gráfico
    const data = {
        labels: ['Aprobados', 'Rechazados'],
        datasets: [{
            data: [modelData.approvalRate, 100 - modelData.approvalRate],
            backgroundColor: ['#10b981', '#ef4444'],
            borderColor: ['#059669', '#dc2626'],
            borderWidth: 2
        }]
    };
    
    // Crear gráfico simple con Canvas
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    
    // Limpiar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar gráfico de dona
    let currentAngle = 0;
    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
    
    data.datasets[0].data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = data.datasets[0].backgroundColor[index];
        ctx.fill();
        ctx.strokeStyle = data.datasets[0].borderColor[index];
        ctx.lineWidth = 2;
        ctx.stroke();
        
        currentAngle += sliceAngle;
    });
    
    // Agregar texto de porcentajes
    currentAngle = 0;
    data.datasets[0].data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;
        const midAngle = currentAngle + sliceAngle / 2;
        const textX = centerX + Math.cos(midAngle) * (radius * 0.7);
        const textY = centerY + Math.sin(midAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${value.toFixed(1)}%`, textX, textY);
        
        currentAngle += sliceAngle;
    });
}

// Actualizar matriz de confusión
function updateConfusionMatrix() {
    const confusionMatrix = modelData.confusionMatrix;
    
    // Actualizar valores de la matriz
    const tnElement = document.querySelector('.true-negative .cell-value');
    const fpElement = document.querySelector('.false-positive .cell-value');
    const fnElement = document.querySelector('.false-negative .cell-value');
    const tpElement = document.querySelector('.true-positive .cell-value');
    
    if (tnElement) tnElement.textContent = `TN: ${confusionMatrix.trueNegative.toLocaleString()}`;
    if (fpElement) fpElement.textContent = `FP: ${confusionMatrix.falsePositive.toLocaleString()}`;
    if (fnElement) fnElement.textContent = `FN: ${confusionMatrix.falseNegative.toLocaleString()}`;
    if (tpElement) tpElement.textContent = `TP: ${confusionMatrix.truePositive.toLocaleString()}`;
}

// Manejar formulario de predicción
function handlePrediction(e) {
    e.preventDefault();
    console.log('Formulario enviado');
    
    const formData = new FormData(e.target);
    const predictionData = {
        income: parseFloat(formData.get('income')),
        credit_score: parseInt(formData.get('credit_score')),
        loan_amount: parseFloat(formData.get('loan_amount')),
        employment_length: parseFloat(formData.get('employment_length'))
    };
    
    console.log('Datos de predicción:', predictionData);
    
    // Simular procesamiento de IA
    showPredictionLoading();
    
    setTimeout(() => {
        const result = simulatePrediction(predictionData);
        showPredictionResult(result);
    }, 2000);
}

// Mostrar loading de predicción
function showPredictionLoading() {
    const resultContainer = document.getElementById('resultContainer');
    const resultStatus = document.getElementById('resultStatus');
    const resultIcon = document.getElementById('resultIcon');
    
    if (resultContainer && resultStatus && resultIcon) {
        resultContainer.style.display = 'block';
        resultStatus.textContent = 'Analizando datos con IA...';
        resultIcon.className = 'fas fa-spinner fa-spin result-icon';
        
        // Scroll suave al resultado
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Simular predicción (reemplazar con tu modelo real)
function simulatePrediction(data) {
    // Algoritmo simple de simulación basado en los datos
    let score = 0;
    
    // Ingresos (peso: 30%)
    if (data.income >= 8000) score += 30;
    else if (data.income >= 5000) score += 20;
    else if (data.income >= 3000) score += 10;
    
    // Puntuación de crédito (peso: 35%)
    if (data.credit_score >= 750) score += 35;
    else if (data.credit_score >= 650) score += 25;
    else if (data.credit_score >= 550) score += 15;
    
    // Ratio de préstamo (peso: 20%)
    const loanRatio = data.loan_amount / data.income;
    if (loanRatio <= 3) score += 20;
    else if (loanRatio <= 5) score += 15;
    else if (loanRatio <= 7) score += 10;
    
    // Años de empleo (peso: 15%)
    if (data.employment_length >= 5) score += 15;
    else if (data.employment_length >= 3) score += 10;
    else if (data.employment_length >= 1) score += 5;
    
    const isApproved = score >= 70;
    const confidence = Math.min(score + Math.random() * 10, 100);
    
    return {
        approved: isApproved,
        confidence: confidence.toFixed(1),
        score: score,
        details: generatePredictionDetails(data, score)
    };
}

// Generar detalles de la predicción
function generatePredictionDetails(data, score) {
    const details = [];
    
    if (data.income >= 8000) {
        details.push('✅ Ingresos altos - Excelente capacidad de pago');
    } else if (data.income < 3000) {
        details.push('⚠️ Ingresos bajos - Considerar monto menor');
    }
    
    if (data.credit_score >= 750) {
        details.push('✅ Excelente historial crediticio');
    } else if (data.credit_score < 550) {
        details.push('⚠️ Historial crediticio requiere mejora');
    }
    
    const loanRatio = data.loan_amount / data.income;
    if (loanRatio <= 3) {
        details.push('✅ Ratio de préstamo favorable');
    } else if (loanRatio > 7) {
        details.push('⚠️ Ratio de préstamo muy alto');
    }
    
    if (data.employment_length >= 5) {
        details.push('✅ Estabilidad laboral comprobada');
    } else if (data.employment_length < 1) {
        details.push('⚠️ Empleo reciente - Mayor riesgo');
    }
    
    return details;
}

// Mostrar resultado de la predicción
function showPredictionResult(result) {
    const resultStatus = document.getElementById('resultStatus');
    const resultIcon = document.getElementById('resultIcon');
    const confidenceValue = document.getElementById('confidenceValue');
    const resultDetails = document.getElementById('resultDetails');
    
    if (!resultStatus || !resultIcon || !confidenceValue || !resultDetails) {
        console.error('Elementos del resultado no encontrados');
        return;
    }
    
    // Actualizar estado
    if (result.approved) {
        resultStatus.textContent = '¡Crédito Aprobado! 🎉';
        resultIcon.className = 'fas fa-check-circle result-icon approved';
    } else {
        resultStatus.textContent = 'Crédito Rechazado ❌';
        resultIcon.className = 'fas fa-times-circle result-icon rejected';
    }
    
    // Actualizar confianza
    confidenceValue.textContent = `${result.confidence}%`;
    
    // Mostrar detalles
    resultDetails.innerHTML = result.details.map(detail => 
        `<div class="detail-item">${detail}</div>`
    ).join('');
    
    // Animación de entrada
    resultDetails.style.opacity = '0';
    resultDetails.style.transform = 'translateY(20px)';
    setTimeout(() => {
        resultDetails.style.transition = 'all 0.5s ease-out';
        resultDetails.style.opacity = '1';
        resultDetails.style.transform = 'translateY(0)';
    }, 100);
}

// Efecto ripple en botones
function createRippleEffect(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Función para actualizar métricas en tiempo real (cada 8 segundos)
setInterval(() => {
    // Simular pequeñas variaciones en las métricas
    modelData.accuracy += (Math.random() - 0.5) * 0.1;
    modelData.rocAuc += (Math.random() - 0.5) * 0.01;
    
    // Mantener valores dentro de rangos realistas
    modelData.accuracy = Math.max(94, Math.min(96, modelData.accuracy));
    modelData.rocAuc = Math.max(0.97, Math.min(0.99, modelData.rocAuc));
    
    // Actualizar visualización si es necesario
    updateMetrics();
}, 8000);

// Función para agregar efectos de parallax suave
function addParallaxEffect() {
    const shapes = document.querySelectorAll('.shape');
    const scrolled = window.pageYOffset;
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        shape.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.02}deg)`;
    });
}

// Agregar event listener para parallax
window.addEventListener('scroll', addParallaxEffect);

// Función para agregar efectos de hover en las tarjetas
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.analisis-card, .info-card, .simulador-card, .info-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Agregar efectos de hover cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', addCardHoverEffects);

// Agregar estilos para efectos adicionales
const additionalStyles = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Insertar estilos adicionales
const styleElement = document.createElement('style');
styleElement.textContent = additionalStyles;
document.head.appendChild(styleElement);

console.log('✨ Simulador de Créditos JavaScript cargado exitosamente!');
console.log('📊 Dataset actualizado: 45,000 registros');
console.log('🎓 Simulador educativo activado');
console.log('🔧 Navegación y funcionalidades configuradas');
