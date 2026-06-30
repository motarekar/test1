document.addEventListener('DOMContentLoaded', function() {
    const dropdownButtons = document.querySelectorAll('.sort-dropdown');

    dropdownButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.stopPropagation(); // منع انتشار الحدث إلى الأعلى
            const currentMenu = this.nextElementSibling;
            
            // إغلاق جميع القوائم الأخرى
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                if (menu !== currentMenu) {
                    menu.classList.remove('show');
                }
            });

            // فتح/إغلاق القائمة الحالية
            currentMenu.classList.toggle('show');
        });
    });

    // إغلاق القائمة عند النقر في أي مكان آخر في الصفحة
    window.addEventListener('click', function(event) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('show');
        });
    });

    // يمكنك إضافة المزيد من الوظائف هنا، مثل تغيير نص الزر عند اختيار عنصر
    // document.querySelectorAll('.dropdown-menu li').forEach(item => { ... });
});