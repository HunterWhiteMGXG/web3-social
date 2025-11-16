// ==================== Demo详情页面功能 ====================

function openDemo(demoName) {
    alert(`Demo "${demoName}" 的详细页面正在开发中...\n\n这里将展示：\n- 完整的交互演示\n- 源代码查看\n- 技术说明\n- 在线编辑器`);
    
    // 实际项目中，这里可以打开模态框或跳转到详情页
    console.log(`Opening demo: ${demoName}`);
}

// ==================== 3D卡片交互 ====================
const card3d = document.querySelector('.card-3d');

if (card3d) {
    const demoCard = card3d.closest('.demo-card');
    
    demoCard.addEventListener('mousemove', (e) => {
        const rect = demoCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card3d.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    demoCard.addEventListener('mouseleave', () => {
        card3d.style.transform = 'rotateX(0) rotateY(0)';
    });
}

// ==================== Demo卡片悬停效果 ====================
const demoCards = document.querySelectorAll('.demo-card');

demoCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== 技能卡片交互 ====================
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // 高亮相关的demo
        const category = this.dataset.category;
        console.log(`Highlighting demos related to: ${category}`);
    });
});

// ==================== 响应式设备展示动画 ====================
const devices = document.querySelectorAll('.device');

if (devices.length > 0) {
    let deviceIndex = 0;
    
    setInterval(() => {
        devices.forEach((device, index) => {
            if (index === deviceIndex) {
                device.style.transform = 'scale(1.2)';
                device.style.opacity = '1';
            } else {
                device.style.transform = 'scale(1)';
                device.style.opacity = '0.5';
            }
        });
        
        deviceIndex = (deviceIndex + 1) % devices.length;
    }, 2000);
}

// ==================== 性能指标动画 ====================
const metrics = document.querySelectorAll('.metric-value');

if (metrics.length > 0) {
    const metricsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                let current = 0;
                const increment = target / 50;
                
                const updateCounter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(updateCounter);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, 30);
                
                metricsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    metrics.forEach(metric => metricsObserver.observe(metric));
}

// ==================== SVG路径动画 ====================
const svgPaths = document.querySelectorAll('.svg-demo path, .svg-demo circle');

svgPaths.forEach(path => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
});

// ==================== 添加交互提示 ====================
function addInteractionHints() {
    const demoPreview = document.querySelectorAll('.demo-preview');
    
    demoPreview.forEach(preview => {
        const hint = document.createElement('div');
        hint.className = 'interaction-hint';
        hint.textContent = '点击查看详情';
        hint.style.cssText = `
            position: absolute;
            bottom: 10px;
            right: 10px;
            background: rgba(102, 126, 234, 0.9);
            color: white;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 12px;
            opacity: 0;
            transition: opacity 0.3s;
            pointer-events: none;
        `;
        
        preview.style.position = 'relative';
        preview.appendChild(hint);
        
        preview.addEventListener('mouseenter', () => {
            hint.style.opacity = '1';
        });
        
        preview.addEventListener('mouseleave', () => {
            hint.style.opacity = '0';
        });
    });
}

// 页面加载完成后执行
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addInteractionHints);
} else {
    addInteractionHints();
}

// ==================== 导出功能 ====================
window.openDemo = openDemo;
