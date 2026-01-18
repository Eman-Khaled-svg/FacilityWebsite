 const pressureSlider = document.getElementById('pressure');
        const radiusSlider = document.getElementById('radius');
        const thicknessSlider = document.getElementById('thickness');
        
        const pressureValue = document.getElementById('pressure-value');
        const radiusValue = document.getElementById('radius-value');
        const thicknessValue = document.getElementById('thickness-value');
        
        const hoopStressDisplay = document.getElementById('hoop-stress');
        const longStressDisplay = document.getElementById('long-stress');
        const stressRatioDisplay = document.getElementById('stress-ratio');
        
        const canvas = document.getElementById('stressChart');
        const ctx = canvas.getContext('2d');

        function resizeCanvas() {
            const container = canvas.parentElement;
            canvas.width = container.offsetWidth - 32;
            canvas.height = 350;
            calculate();
        }
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function calculate() {
            const p = parseFloat(pressureSlider.value);
            const r = parseFloat(radiusSlider.value);
            const t = parseFloat(thicknessSlider.value);
            
            pressureValue.textContent = p.toFixed(1);
            radiusValue.textContent = r.toFixed(0);
            thicknessValue.textContent = t.toFixed(1);
            
            const hoopStress = (p * r) / t;
            const longStress = (p * r) / (2 * t);
            const ratio = hoopStress / longStress;
            
            hoopStressDisplay.textContent = hoopStress.toFixed(1) + ' MPa';
            longStressDisplay.textContent = longStress.toFixed(1) + ' MPa';
            stressRatioDisplay.textContent = ratio.toFixed(2);
            
            drawChart(hoopStress, longStress);
        }

        function drawChart(hoop, longitudinal) {
            const w = canvas.width;
            const h = canvas.height;
            const padding = 60;
            const barWidth = 100;
            
            ctx.clearRect(0, 0, w, h);
            
            ctx.fillStyle = '#f8f9fa';
            ctx.fillRect(0, 0, w, h);
            
            const maxStress = Math.max(hoop, longitudinal, 50);
            const chartH = h - 2 * padding;
            const hoopH = (hoop / maxStress) * chartH;
            const longH = (longitudinal / maxStress) * chartH;
            
            ctx.strokeStyle = '#495057';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, h - padding);
            ctx.lineTo(w - padding, h - padding);
            ctx.stroke();
            
            const bar1X = w / 3 - barWidth / 2;
            const bar2X = 2 * w / 3 - barWidth / 2;
            
            const gradient1 = ctx.createLinearGradient(0, h - padding - hoopH, 0, h - padding);
            gradient1.addColorStop(0, '#0056b3');
            gradient1.addColorStop(1, '#007bff');
            ctx.fillStyle = gradient1;
            ctx.fillRect(bar1X, h - padding - hoopH, barWidth, hoopH);
            
            ctx.strokeStyle = '#0056b3';
            ctx.lineWidth = 2;
            ctx.strokeRect(bar1X, h - padding - hoopH, barWidth, hoopH);
            
            const gradient2 = ctx.createLinearGradient(0, h - padding - longH, 0, h - padding);
            gradient2.addColorStop(0, '#1e7e34');
            gradient2.addColorStop(1, '#28a745');
            ctx.fillStyle = gradient2;
            ctx.fillRect(bar2X, h - padding - longH, barWidth, longH);
            
            ctx.strokeStyle = '#1e7e34';
            ctx.lineWidth = 2;
            ctx.strokeRect(bar2X, h - padding - longH, barWidth, longH);
            
            ctx.fillStyle = '#000';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            
            ctx.fillText('Hoop Stress', bar1X + barWidth / 2, h - padding + 25);
            ctx.fillText('(σh)', bar1X + barWidth / 2, h - padding + 42);
            
            ctx.fillText('Longitudinal Stress', bar2X + barWidth / 2, h - padding + 25);
            ctx.fillText('(σl)', bar2X + barWidth / 2, h - padding + 42);
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px sans-serif';
            if (hoopH > 50) {
                ctx.fillText(hoop.toFixed(1), bar1X + barWidth / 2, h - padding - hoopH / 2 + 6);
                ctx.font = '12px sans-serif';
                ctx.fillText('MPa', bar1X + barWidth / 2, h - padding - hoopH / 2 + 22);
            }
            
            ctx.font = 'bold 16px sans-serif';
            if (longH > 50) {
                ctx.fillText(longitudinal.toFixed(1), bar2X + barWidth / 2, h - padding - longH / 2 + 6);
                ctx.font = '12px sans-serif';
                ctx.fillText('MPa', bar2X + barWidth / 2, h - padding - longH / 2 + 22);
            }
            
            ctx.fillStyle = '#495057';
            ctx.font = '12px sans-serif';
            ctx.textAlign = 'right';
            
            const steps = 5;
            for (let i = 0; i <= steps; i++) {
                const val = (maxStress / steps) * i;
                const y = h - padding - (chartH / steps) * i;
                
                ctx.fillText(val.toFixed(0), padding - 10, y + 4);
                
                ctx.strokeStyle = '#dee2e6';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(w - padding, y);
                ctx.stroke();
            }
            
            ctx.save();
            ctx.translate(20, h / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillStyle = '#000';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Stress (MPa)', 0, 0);
            ctx.restore();
        }

        pressureSlider.addEventListener('input', calculate);
        radiusSlider.addEventListener('input', calculate);
        thicknessSlider.addEventListener('input', calculate);

        calculate();