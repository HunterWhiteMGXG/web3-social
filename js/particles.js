// ==================== 粒子系统 ====================

// 为Demo预览卡片创建粒子效果
const particlesCanvas = document.getElementById('particles-preview');

if (particlesCanvas) {
    const pCtx = particlesCanvas.getContext('2d');
    
    function resizeParticles() {
        particlesCanvas.width = particlesCanvas.offsetWidth;
        particlesCanvas.height = particlesCanvas.offsetHeight;
    }
    
    resizeParticles();
    window.addEventListener('resize', resizeParticles);

    class Particle {
        constructor(canvas) {
            this.canvas = canvas;
            this.reset();
        }

        reset() {
            this.x = Math.random() * this.canvas.width;
            this.y = Math.random() * this.canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.radius = Math.random() * 3 + 1;
            this.color = `hsl(${Math.random() * 60 + 240}, 70%, 60%)`;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
        }

        draw(ctx) {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(particlesCanvas));
    }

    function animateParticles() {
        pCtx.fillStyle = 'rgba(10, 14, 39, 0.1)';
        pCtx.fillRect(0, 0, particlesCanvas.width, particlesCanvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw(pCtx);
        });

        // 连接附近粒子
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    pCtx.strokeStyle = `rgba(102, 126, 234, ${1 - distance / 100})`;
                    pCtx.lineWidth = 1;
                    pCtx.beginPath();
                    pCtx.moveTo(particles[i].x, particles[i].y);
                    pCtx.lineTo(particles[j].x, particles[j].y);
                    pCtx.stroke();
                }
            }
        }

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
}

// ==================== WebGL预览 ====================
const webglCanvas = document.getElementById('webgl-preview');

if (webglCanvas) {
    const gl = webglCanvas.getContext('webgl');
    
    function resizeWebGL() {
        webglCanvas.width = webglCanvas.offsetWidth;
        webglCanvas.height = webglCanvas.offsetHeight;
        if (gl) {
            gl.viewport(0, 0, webglCanvas.width, webglCanvas.height);
        }
    }
    
    resizeWebGL();
    window.addEventListener('resize', resizeWebGL);

    if (gl) {
        let rotation = 0;

        // 简单的WebGL渲染（彩色旋转三角形）
        const vertexShaderSource = `
            attribute vec2 position;
            attribute vec3 color;
            varying vec3 vColor;
            uniform float rotation;
            
            void main() {
                float c = cos(rotation);
                float s = sin(rotation);
                mat2 rotationMatrix = mat2(c, -s, s, c);
                vec2 rotatedPos = rotationMatrix * position;
                gl_Position = vec4(rotatedPos, 0.0, 1.0);
                vColor = color;
            }
        `;

        const fragmentShaderSource = `
            precision mediump float;
            varying vec3 vColor;
            
            void main() {
                gl_FragColor = vec4(vColor, 1.0);
            }
        `;

        function createShader(gl, type, source) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            return shader;
        }

        const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
        const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);

        const program = gl.createProgram();
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        gl.useProgram(program);

        // 顶点数据
        const vertices = new Float32Array([
            // Position    Color
             0.0,  0.5,   1.0, 0.0, 0.0,  // 顶部 - 红色
            -0.5, -0.5,   0.0, 1.0, 0.0,  // 左下 - 绿色
             0.5, -0.5,   0.0, 0.0, 1.0   // 右下 - 蓝色
        ]);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        const positionLocation = gl.getAttribLocation(program, 'position');
        const colorLocation = gl.getAttribLocation(program, 'color');
        const rotationLocation = gl.getUniformLocation(program, 'rotation');

        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 20, 0);

        gl.enableVertexAttribArray(colorLocation);
        gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 20, 8);

        function renderWebGL() {
            rotation += 0.02;
            
            gl.clearColor(0.04, 0.05, 0.15, 1.0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            
            gl.uniform1f(rotationLocation, rotation);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            
            requestAnimationFrame(renderWebGL);
        }

        renderWebGL();
    }
}
