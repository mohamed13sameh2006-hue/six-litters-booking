
function book() {

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let people = document.getElementById("people").value;

    // تحقق من البيانات
    if (name === "" || phone === "" || date === "" || time === "" || people === "" || people <= 0) {
        alert("من فضلك املى كل البيانات بشكل صحيح");
        return;
    }

    // تكوين الرسالة
    let message = `حجز جديد في كافيه Six Litters:
الاسم: ${name}
رقم العميل: ${phone}
التاريخ: ${date}
الوقت: ${time}
عدد الأفراد: ${people}`;

    // تحويل الرسالة
    let encodedMessage = encodeURIComponent(message);

    // رقم واتساب
    let whatsappNumber = "201558572206";

    // إنشاء الرابط
    let url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // فتح واتساب
    window.open(url, "_blank");
}