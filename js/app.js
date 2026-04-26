document.addEventListener("DOMContentLoaded", () => {
    const notifications = [
        "🔥 خصم 50% على قسم الملابس!",
        "🎁 وصلت تشكيلة هدايا جديدة",
        "🍅 خضار طازجة من المزرعة الآن",
        "⚡ فلاش سيل: أجهزة إلكترونية بنصف السعر",
        "🚚 مبروك! فعلنا التوصيل المجاني اليوم",
        "👗 تشكيلة الصيف متاحة الآن",
        "🎉 اشتري قطعة واحصل على الثانية مجاناً",
        "💎 قسم المجوهرات تم افتتاحه للتو",
        "🛒 زبون من رام الله اشترى للتو من قسم الهدايا",
        "⏰ سارع! التخفيضات تنتهي منتصف الليل"
    ];

    const container = document.querySelector('.floating-notifications');
    if (!container) return; // التأكد من وجود الحاوية في الصفحة
    
    container.innerHTML = ''; // تفريغ الحاوية القديمة

    notifications.forEach((text, index) => {
        let item = document.createElement('div');
        item.className = 'notification-item';
        item.innerText = text;
        
        // تأخير ظهور كل إشعار لعمل تأثير تتابعي خرافي
        item.style.animation = `moveDown 25s linear infinite`;
        item.style.animationDelay = `${index * 2.5}s`;
        item.style.opacity = '0'; // يبدأ مخفياً
        
        container.appendChild(item);
    });
});