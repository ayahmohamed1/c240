/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 * يمكنك تغيير أي صورة بكل سهولة إما:
 * 1) استبدال ملف الصورة مباشرة في مجلد public (مثل: couple.jpg أو children.png)
 * 2) أو تعديل المسار هنا في هذا الملف مباشرة.
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 الصور (جميع الصور موجودة في مجلد public ويمكن استبدالها وتغييرها بسهولة)
  // =========================================================================
  images: {
    // صورة العروسين في معرض الصور
    couple: "/couple.jpg",

    // 3. صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // 4. صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // 5. صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // 6. صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // 7. صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "We're getting married",

  // أسماء العروسين بالخط الإنجليزي المائل
  scriptNames: "Ahmed & Menna",

  // ترويسة الدعوة
  headerTitleEn: "THE WEDDING OF AHMED & MENNA",
  headerTitleAr: "حفل زفاف أحمد ومنة",

  // بيانات العريس
  groom: {
    name: "Ahmed",
    nameAr: "أحمد",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Menna",
    nameAr: "منة",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate our wedding.",

  // صورة واحدة في معرض الصور
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/gallery1.jpg", alt: "صورة العروسين" },
    ],
    photoMainPortrait: "/couple.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING CELEBRATION WILL TAKE PLACE AT:",
    timeDisplay: "7:00 p.m.",
    dateDisplay: "29/12/2026",
    // تاريخ ووقت الزفاف لحساب العد التنازلي: 29 ديسمبر 2026 الساعة 7 مساءً
    targetDateTime: "2026-12-29T19:00:00"
  },

  // تفاصيل المكان وخريطة Google Maps
  location: {
    title: "LOCATION",
    venueName: "قاعة الماسة",
    address: "ميدان الرماية - مجمع قاعات لموار",
    // رابط خريطة Google Maps المرسل من المستخدم
    googleMapsUrl: "https://maps.app.goo.gl/35APW3fjXEiJFbjU8?g_st=aw",
    // تضمين خريطة Google Maps
    mapEmbedIframe: "https://maps.google.com/maps?q=ميدان+الرماية+مجمع+قاعات+لموار+قاعة+الماسة&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Name",
    messagePlaceholder: "Leave a message for Ahmed & Menna...",
    submitText: "SEND RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your message has been received with love for Ahmed & Menna ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};

