document.addEventListener("DOMContentLoaded", function () {
    const specsSection = document.querySelector(".specs-section");
    if (!specsSection) return;

    const mobileContainer = document.createElement("div");
    mobileContainer.style.marginTop = "45px";
    mobileContainer.innerHTML = `
        <h2 class="section-title" style="font-size: 1.9rem; margin-bottom: 30px;">📱 متطلبات التشغيل للهواتف (Android & iOS)</h2>
        <div class="specs-grid">
            <div class="spec-box">
                <h3>🤖 هواتف أندرويد (Android)</h3>
                <ul class="spec-list">
                    <li><strong>النظام:</strong> Android 10.0 أو أحدث</li>
                    <li><strong>الحد الأدنى للمعالج:</strong> Snapdragon 778G / Dimensity 1080</li>
                    <li><strong>المعالج الموصى به:</strong> Snapdragon 8 Gen 1 أو أحدث</li>
                    <li><strong>الرامات:</strong> 6 GB (الحد الأدنى) • 8 GB (الموصى به)</li>
                    <li><strong>المساحة:</strong> 3 GB</li>
                </ul>
            </div>
            <div class="spec-box recommended">
                <h3>🍎 هواتف آيفون (Apple iOS)</h3>
                <ul class="spec-list">
                    <li><strong>النظام:</strong> iOS 14.0 أو أحدث</li>
                    <li><strong>الحد الأدنى للجهاز:</strong> iPhone 11 (معالج A13)</li>
                    <li><strong>الجهاز الموصى به:</strong> iPhone 13 Pro أو أحدث (A15+)</li>
                    <li><strong>الرامات:</strong> 4 GB (الحد الأدنى) • 6 GB (الموصى به)</li>
                    <li><strong>المساحة:</strong> 3 GB</li>
                </ul>
            </div>
        </div>
    `;
    const note = specsSection.querySelector(".graphics-note");
    specsSection.insertBefore(mobileContainer, note);
});
