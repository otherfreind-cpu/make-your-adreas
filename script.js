document.getElementById('dressForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const weight = parseFloat(document.getElementById('weight').value);
    const color = document.getElementById('color').value;
    const length = parseFloat(document.getElementById('length').value);
    const style = document.getElementById('style').value;
    
    if (isNaN(weight) || isNaN(length) || !color || !style) {
        alert('يرجى ملء جميع الحقول بشكل صحيح');
        return;
    }
    
    // تصنيف الحجم بناءً على الوزن (مثال بسيط)
    let size = 'Small';
    let width = 100;
    let height = 200;
    if (weight < 50) {
        size = 'Small';
        width = 80;
        height = 180;
    } else if (weight >= 50 && weight < 70) {
        size = 'Medium';
        width = 100;
        height = 200;
    } else {
        size = 'Large';
        width = 120;
        height = 220;
    }
    
    // رسم الفستان باستخدام Canvas
    const canvas = document.getElementById('dressCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // جسم الفستان (مستطيل)
    ctx.fillStyle = color;
    ctx.fillRect(150 - width / 2, 100, width, height);
    
    // الجزء العلوي (مثلث)
    ctx.beginPath();
    ctx.moveTo(150 - width / 2, 100);
    ctx.lineTo(150 + width / 2, 100);
    ctx.lineTo(150, 50);
    ctx.closePath();
    ctx.fill();
    
    // نص تفاصيل الأسلوب
    ctx.fillStyle = 'black';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    let styleText = 'تصميم بسيط';
    if (style.toLowerCase() === 'سهرة') {
        styleText = 'تطريز لامع';
    } else if (style.toLowerCase() === 'زفاف') {
        styleText = 'ذيل طويل';
    }
    ctx.fillText(styleText, 150, 150 + height / 2);
    
    // عرض الوصف
    document.getElementById('description').innerText = `تصميم فستان ${size} - طول: ${length} سم - لون: ${color} - أسلوب: ${style}`;
    
    // إظهار النتيجة
    document.getElementById('result').style.display = 'block';
});