/*
 * MarkdownPoint - Plugin for Obsidian
 * Copyright (c) 2026 Johan Sanneblad
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

// Copied from Notebook Navigator, which owns the MarkdownPoint banner. Do not edit by hand.

export interface MarkdownPointBannerText {
    heading: string;
    credit: string;
    messages: readonly { headline: string; subtext: string }[];
}

/** Keyed by Obsidian's language codes, as the plugin's own catalogs are */
export const markdownPointBannerText: Readonly<Record<string, MarkdownPointBannerText>> = {
    ar: {
        heading: 'هل تصنع عروضًا تقديمية؟',
        credit: 'من تطوير Johan Sanneblad',
        messages: [
            {
                headline: 'اكتب شرائحك في Obsidian.',
                subtext: 'ثم نسّقها وأضف الحركة في MarkdownPoint.'
            },
            {
                headline: 'عروض تقديمية جميلة مجانًا.',
                subtext: 'لا اشتراك ولا إعلانات. مجاني فحسب.'
            },
            {
                headline: 'كل عرض تقديمي مجلد على حاسوبك.',
                subtext: 'كل ما تصنعه ملكك.'
            },
            {
                headline: 'أضف الحركة كما في Apple Motion.',
                subtext: 'بالإطارات المفتاحية والمسارات والتحويلات.'
            },
            {
                headline: 'استخدم نماذج ثلاثية الأبعاد في شرائحك.',
                subtext: 'استورد GLB أو glTF، أو ولّد نموذجًا بـ Meshy.'
            },
            {
                headline: 'حرّر مع الآخرين في Dropbox أو OneDrive.',
                subtext: 'في الوقت الفعلي مع المؤشرات والتعليقات.'
            },
            {
                headline: 'شاهد نصوص كل الشرائح في مكان واحد.',
                subtext: 'اختر «View › Outline» وحرّر Markdown مباشرةً.'
            },
            {
                headline: 'محاذاة تلقائية تعمل كما يجب.',
                subtext: 'صُفّ العناصر حسب المسافات والأحجام والزوايا.'
            },
            {
                headline: 'صدّر عروضك مقاطع فيديو بدقة 4K.',
                subtext: 'مع الحركات والأصوات والموسيقى.'
            },
            {
                headline: 'شخصيات ثلاثية الأبعاد تستطيع المشي والركض.',
                subtext: 'استخدم Agent المدمج لتحريك أي عنصر.'
            },
            {
                headline: 'ميّز الكلمات بـ ==علامات التساوي==.',
                subtext: '**العريض** و*المائل* يعملان أيضًا.'
            },
            {
                headline: 'دعم كامل للمخططات والجداول.',
                subtext: 'أعمدة وأشرطة وخطوط ومخططات دائرية والمزيد.'
            },
            {
                headline: 'شارك عروضك كصفحات ويب.',
                subtext: 'انشرها بحساب مجاني.'
            },
            {
                headline: 'إضاءة ثلاثية الأبعاد متقدمة مثل Blender.',
                subtext: 'أضواء نقطية واتجاهية وبقعية ومساحية.'
            },
            {
                headline: 'تتبّع عروضك في Git.',
                subtext: 'العرض ملف MD وملف JSON.'
            },
            {
                headline: 'ركّز على المحتوى دون تشتيت.',
                subtext: 'حرّر في Obsidian، ورتّب في MarkdownPoint.'
            },
            {
                headline: 'دعم متقدم للسمات.',
                subtext: 'اصنع سمتك الخاصة أو تصفّح المعرض على الإنترنت.'
            },
            {
                headline: 'فيزياء مدمجة للأجسام الصلبة.',
                subtext: 'اجعل مشاهدك ثلاثية الأبعاد تنبض بالحياة.'
            },
            {
                headline: 'عمليات متقدمة على الأشكال.',
                subtext: 'وحّد أو اطرح أو قاطع أو استبعد الأشكال.'
            },
            {
                headline: 'دعم الكود وLaTeX وMermaid.',
                subtext: 'كل ما تتوقعه من محرر Markdown.'
            },
            {
                headline: 'مجاني للاستخدام الشخصي والتجاري.',
                subtext: 'متاح لـ Mac أو Windows.'
            }
        ]
    },
    de: {
        heading: 'Erstellst du Präsentationen?',
        credit: 'von Johan Sanneblad',
        messages: [
            {
                headline: 'Schreib deine Folien in Obsidian.',
                subtext: 'Dann gestalte und animiere sie in MarkdownPoint.'
            },
            {
                headline: 'Schöne Präsentationen gratis.',
                subtext: 'Kein Abo, keine Werbung. Einfach gratis.'
            },
            {
                headline: 'Jede Präsentation ist ein lokaler Ordner.',
                subtext: 'Alles, was du erstellst, gehört dir.'
            },
            {
                headline: 'Animiere wie in Apple Motion.',
                subtext: 'Mit Keyframes, Pfaden und Morphs.'
            },
            {
                headline: 'Nutze 3D-Modelle auf deinen Folien.',
                subtext: 'Importiere GLB oder glTF, oder generiere mit Meshy.'
            },
            {
                headline: 'Bearbeite live in Dropbox oder OneDrive.',
                subtext: 'Mit Zeigern und Kommentaren der anderen.'
            },
            {
                headline: 'Sieh alle Folientexte an einem Ort.',
                subtext: 'Öffne die Gliederung, bearbeite Markdown direkt.'
            },
            {
                headline: 'Einrasten, das einfach funktioniert.',
                subtext: 'Ausrichten nach Abstand, Größe und Winkel.'
            },
            {
                headline: 'Exportiere Präsentationen als 4K-Videos.',
                subtext: 'Mit Animationen, Tönen und Musik.'
            },
            {
                headline: '3D-Figuren, die gehen und laufen können.',
                subtext: 'Animiere jedes Objekt mit dem eingebauten Agent.'
            },
            {
                headline: 'Markieren mit ==Gleichheitszeichen==.',
                subtext: '**Fett** und *kursiv* gehen auch.'
            },
            {
                headline: 'Diagramme und Tabellen voll unterstützt.',
                subtext: 'Säulen, Balken, Linien, Kreisdiagramme und mehr.'
            },
            {
                headline: 'Teile Präsentationen als Webseiten.',
                subtext: 'Veröffentliche sie mit einem Gratis-Account.'
            },
            {
                headline: 'Erweiterte 3D-Beleuchtung wie in Blender.',
                subtext: 'Punktlicht, gerichtetes Licht, Spot- und Flächenlicht.'
            },
            {
                headline: 'Verwalte deine Präsentationen in Git.',
                subtext: 'Eine Präsentation ist eine MD- und eine JSON-Datei.'
            },
            {
                headline: 'Konzentrier dich ungestört auf den Inhalt.',
                subtext: 'In Obsidian bearbeiten, in MarkdownPoint anordnen.'
            },
            {
                headline: 'Erweiterte Unterstützung für Themen.',
                subtext: 'Erstelle eigene oder durchsuche die Online-Galerie.'
            },
            {
                headline: 'Eingebaute Starrkörperphysik.',
                subtext: 'Bring Leben in deine 3D-Szenen.'
            },
            {
                headline: 'Erweiterte Formoperationen.',
                subtext: 'Verbinde, subtrahiere, überschneide, schließ aus.'
            },
            {
                headline: 'Code, LaTeX und Mermaid unterstützt.',
                subtext: 'Alles, was du von einem Markdown-Editor erwartest.'
            },
            {
                headline: 'Privat und beruflich gratis.',
                subtext: 'Verfügbar für Mac oder Windows.'
            }
        ]
    },
    en: {
        heading: 'Do you make presentations?',
        credit: 'by Johan Sanneblad',
        messages: [
            {
                headline: 'Write your slides in Obsidian.',
                subtext: 'Then lay out and animate in MarkdownPoint.'
            },
            {
                headline: 'Beautiful presentations for free.',
                subtext: 'No subscription, no ads. Just free.'
            },
            {
                headline: 'Every presentation is a local folder.',
                subtext: 'You own everything you create.'
            },
            {
                headline: 'Animate like in Apple Motion.',
                subtext: 'With keyframes, paths, and morphs.'
            },
            {
                headline: 'Use 3D models in your slides.',
                subtext: 'Import GLB or glTF, or generate one with Meshy.'
            },
            {
                headline: 'Edit together in Dropbox or OneDrive.',
                subtext: 'Real-time with pointers and comments.'
            },
            {
                headline: 'See every slide’s text in one place.',
                subtext: 'View outline and edit Markdown directly.'
            },
            {
                headline: 'Snapping that just works.',
                subtext: 'Line up by spacing, size, and angle.'
            },
            {
                headline: 'Export presentations as 4K videos.',
                subtext: 'With animations, sounds and music.'
            },
            {
                headline: '3D characters that can walk and run.',
                subtext: 'Use the built-in agent to animate any object.'
            },
            {
                headline: 'Highlight words with ==equal signs==.',
                subtext: '**Bold** and *italic* work fine too.'
            },
            {
                headline: 'Full support for charts and tables.',
                subtext: 'Columns, bars, lines, pie charts and more.'
            },
            {
                headline: 'Share presentations as web pages.',
                subtext: 'Publish them with a free account.'
            },
            {
                headline: 'Advanced 3D lighting like Blender.',
                subtext: 'Point, directional, spot, and area lights.'
            },
            {
                headline: 'Track your presentations in Git.',
                subtext: 'A presentation is an MD file and a JSON file.'
            },
            {
                headline: 'Focus on content without distractions.',
                subtext: 'Edit in Obsidian, arrange in MarkdownPoint.'
            },
            {
                headline: 'Advanced theming support.',
                subtext: 'Build your own or browse the online gallery.'
            },
            {
                headline: 'Rigid-body physics built-in.',
                subtext: 'Make your 3D scenes come alive.'
            },
            {
                headline: 'Advanced shape operations.',
                subtext: 'Unite, subtract, intersect, or exclude shapes.'
            },
            {
                headline: 'Code, LaTeX and Mermaid support.',
                subtext: 'Everything you expect from a Markdown editor.'
            },
            {
                headline: 'Free for personal and commercial use.',
                subtext: 'Available for Mac or Windows.'
            }
        ]
    },
    es: {
        heading: '¿Creas presentaciones?',
        credit: 'por Johan Sanneblad',
        messages: [
            {
                headline: 'Escribe tus diapositivas en Obsidian.',
                subtext: 'Luego maqueta y anima en MarkdownPoint.'
            },
            {
                headline: 'Presentaciones bonitas, gratis.',
                subtext: 'Sin suscripción ni anuncios. Gratis, sin más.'
            },
            {
                headline: 'Cada presentación es una carpeta local.',
                subtext: 'Todo lo que creas es tuyo.'
            },
            {
                headline: 'Anima como en Apple Motion.',
                subtext: 'Con fotogramas clave, trayectorias y morphs.'
            },
            {
                headline: 'Usa modelos 3D en tus diapositivas.',
                subtext: 'Importa GLB o glTF, o genera uno con Meshy.'
            },
            {
                headline: 'Edita con otros en Dropbox o OneDrive.',
                subtext: 'En tiempo real con punteros y comentarios.'
            },
            {
                headline: 'Ve todo el texto en un solo lugar.',
                subtext: 'Abre el esquema y edita el Markdown directamente.'
            },
            {
                headline: 'Ajuste magnético sin complicaciones.',
                subtext: 'Alinea por espaciado, tamaño y ángulo.'
            },
            {
                headline: 'Exporta presentaciones en vídeo 4K.',
                subtext: 'Con animaciones, sonidos y música.'
            },
            {
                headline: 'Personajes 3D que caminan y corren.',
                subtext: 'Anima cualquier objeto con el agente integrado.'
            },
            {
                headline: 'Resalta con ==signos de igual==.',
                subtext: '**Negrita** y *cursiva* también funcionan bien.'
            },
            {
                headline: 'Compatibilidad total con gráficas y tablas.',
                subtext: 'Columnas, barras, líneas, sectores y más.'
            },
            {
                headline: 'Comparte presentaciones en la web.',
                subtext: 'Publícalas con una cuenta gratis.'
            },
            {
                headline: 'Iluminación 3D avanzada como Blender.',
                subtext: 'Luces de tipo punto, direccional, foco y área.'
            },
            {
                headline: 'Versiona tus presentaciones con Git.',
                subtext: 'Una presentación es un archivo MD y otro JSON.'
            },
            {
                headline: 'Céntrate en el contenido sin distracciones.',
                subtext: 'Edita en Obsidian, organiza en MarkdownPoint.'
            },
            {
                headline: 'Funciones avanzadas de temas.',
                subtext: 'Crea el tuyo o explora la galería en línea.'
            },
            {
                headline: 'Física de cuerpos rígidos integrada.',
                subtext: 'Da vida a tus escenas 3D.'
            },
            {
                headline: 'Operaciones avanzadas con figuras.',
                subtext: 'Unir, restar, intersecar o excluir figuras.'
            },
            {
                headline: 'Compatible con código, LaTeX y Mermaid.',
                subtext: 'Todo lo que esperas de un editor de Markdown.'
            },
            {
                headline: 'Gratis para uso personal y comercial.',
                subtext: 'Disponible para Mac o Windows.'
            }
        ]
    },
    fa: {
        heading: 'ارائه می‌سازید؟',
        credit: 'ساختهٔ Johan Sanneblad',
        messages: [
            {
                headline: 'اسلایدهایتان را در Obsidian بنویسید.',
                subtext: 'سپس در MarkdownPoint چیدمان و متحرک‌سازی کنید.'
            },
            {
                headline: 'ارائه‌های زیبا به‌رایگان.',
                subtext: 'نه اشتراکی، نه تبلیغی. کاملاً رایگان.'
            },
            {
                headline: 'هر ارائه یک پوشه روی رایانهٔ شماست.',
                subtext: 'هر چه می‌سازید مال خودتان است.'
            },
            {
                headline: 'مثل Apple Motion متحرک‌سازی کنید.',
                subtext: 'با کی‌فریم، مسیر و مورف.'
            },
            {
                headline: 'از مدل‌های سه‌بعدی در اسلایدها استفاده کنید.',
                subtext: 'فایل GLB یا glTF وارد کنید یا با Meshy یکی تولید کنید.'
            },
            {
                headline: 'در Dropbox یا OneDrive با هم ویرایش کنید.',
                subtext: 'هم‌زمان، با نشانگرها و نظرها.'
            },
            {
                headline: 'متن همهٔ اسلایدها را یکجا ببینید.',
                subtext: 'در View > Outline مستقیم Markdown را ویرایش کنید.'
            },
            {
                headline: 'چسبیدنی که بی‌دردسر کار می‌کند.',
                subtext: 'بر اساس فاصله، اندازه و زاویه تراز کنید.'
            },
            {
                headline: 'از ارائه‌ها ویدیوی 4K خروجی بگیرید.',
                subtext: 'با انیمیشن‌ها، صداها و موسیقی.'
            },
            {
                headline: 'شخصیت‌های سه‌بعدی راه می‌روند و می‌دوند.',
                subtext: 'با Agent داخلی هر شیئی را متحرک کنید.'
            },
            {
                headline: 'کلمه‌ها را با ==علامت مساوی== هایلایت کنید.',
                subtext: '**درشت‌نویس** و *کج‌نویس* هم به‌خوبی کار می‌کنند.'
            },
            {
                headline: 'پشتیبانی کامل از نمودار و جدول.',
                subtext: 'ستونی، میله‌ای، خطی، دایره‌ای و انواع دیگر.'
            },
            {
                headline: 'ارائه را به‌صورت صفحهٔ وب به اشتراک بگذارید.',
                subtext: 'با یک حساب رایگان منتشر کنید.'
            },
            {
                headline: 'نورپردازی پیشرفتهٔ سه‌بعدی مثل Blender.',
                subtext: 'نورهای نقطه‌ای، جهت‌دار، نورافکن و سطحی.'
            },
            {
                headline: 'ارائه‌هایتان را با Git مدیریت کنید.',
                subtext: 'هر ارائه یک فایل MD و یک فایل JSON است.'
            },
            {
                headline: 'بدون حواس‌پرتی روی محتوا تمرکز کنید.',
                subtext: 'در Obsidian ویرایش کنید، در MarkdownPoint بچینید.'
            },
            {
                headline: 'پشتیبانی پیشرفته از پوسته‌ها.',
                subtext: 'پوستهٔ خودتان را بسازید یا گالری آنلاین را مرور کنید.'
            },
            {
                headline: 'فیزیک اجسام صلب در خود برنامه.',
                subtext: 'صحنه‌های سه‌بعدی‌تان را زنده کنید.'
            },
            {
                headline: 'عملیات پیشرفته روی شکل‌ها.',
                subtext: 'ادغام، تفریق، اشتراک یا استثنای شکل‌ها.'
            },
            {
                headline: 'پشتیبانی از کد، LaTeX و Mermaid.',
                subtext: 'هر آنچه از یک ویرایشگر Markdown انتظار دارید.'
            },
            {
                headline: 'رایگان برای استفادهٔ شخصی و تجاری.',
                subtext: 'برای Mac یا Windows موجود است.'
            }
        ]
    },
    fr: {
        heading: 'Vous créez des présentations ?',
        credit: 'par Johan Sanneblad',
        messages: [
            {
                headline: 'Écrivez vos diapos dans Obsidian.',
                subtext: 'Puis mettez en page et animez dans MarkdownPoint.'
            },
            {
                headline: 'De belles présentations, gratuitement.',
                subtext: 'Ni abonnement ni pub. Tout simplement gratuit.'
            },
            {
                headline: 'Chaque présentation est un dossier local.',
                subtext: 'Tout ce que vous créez vous appartient.'
            },
            {
                headline: 'Animez comme dans Apple Motion.',
                subtext: 'Avec images clés, tracés et morphs.'
            },
            {
                headline: 'Utilisez des modèles 3D dans vos diapos.',
                subtext: 'Importez un GLB ou glTF, ou générez avec Meshy.'
            },
            {
                headline: 'Collaborez dans Dropbox ou OneDrive.',
                subtext: 'En temps réel, avec pointeurs et commentaires.'
            },
            {
                headline: 'Voyez tout le texte en un seul endroit.',
                subtext: 'Dans la structure, modifiez directement le Markdown.'
            },
            {
                headline: 'Un magnétisme qui marche tout seul.',
                subtext: 'Alignez par espacement, taille et angle.'
            },
            {
                headline: 'Exportez vos présentations en vidéo 4K.',
                subtext: 'Avec animations, sons et musique.'
            },
            {
                headline: 'Personnages 3D qui marchent et courent.',
                subtext: 'Animez tout objet avec Agent, intégré à l’app.'
            },
            {
                headline: 'Surlignez avec des ==signes égal==.',
                subtext: '**Gras** et *italique* fonctionnent aussi.'
            },
            {
                headline: 'Graphiques et tableaux entièrement gérés.',
                subtext: 'Colonnes, barres, courbes, secteurs et plus encore.'
            },
            {
                headline: 'Partagez vos présentations en pages web.',
                subtext: 'Publiez-les avec un compte gratuit.'
            },
            {
                headline: 'Éclairage 3D avancé comme dans Blender.',
                subtext: 'Lumières point, directionnelle, spot et surface.'
            },
            {
                headline: 'Versionnez vos présentations avec Git.',
                subtext: 'Une présentation est un fichier MD et un JSON.'
            },
            {
                headline: 'Restez concentré sur le contenu.',
                subtext: 'Obsidian pour écrire, MarkdownPoint pour agencer.'
            },
            {
                headline: 'Prise en charge avancée des thèmes.',
                subtext: 'Créez le vôtre ou parcourez la galerie en ligne.'
            },
            {
                headline: 'Physique des corps rigides intégrée.',
                subtext: 'Donnez vie à vos scènes 3D.'
            },
            {
                headline: 'Opérations avancées sur les figures.',
                subtext: 'Unir, soustraire, croiser ou exclure des figures.'
            },
            {
                headline: 'Code, LaTeX et Mermaid pris en charge.',
                subtext: 'Tout ce que vous attendez d’un éditeur Markdown.'
            },
            {
                headline: 'Gratuit pour un usage perso et pro.',
                subtext: 'Disponible pour Mac ou Windows.'
            }
        ]
    },
    id: {
        heading: 'Apakah Anda membuat presentasi?',
        credit: 'oleh Johan Sanneblad',
        messages: [
            {
                headline: 'Tulis slide Anda di Obsidian.',
                subtext: 'Lalu tata dan animasikan di MarkdownPoint.'
            },
            {
                headline: 'Presentasi indah secara gratis.',
                subtext: 'Tanpa langganan, tanpa iklan. Gratis saja.'
            },
            {
                headline: 'Setiap presentasi adalah folder lokal.',
                subtext: 'Semua yang Anda buat adalah milik Anda.'
            },
            {
                headline: 'Buat animasi seperti di Apple Motion.',
                subtext: 'Dengan keyframe, jalur, dan morph.'
            },
            {
                headline: 'Gunakan model 3D di slide Anda.',
                subtext: 'Impor GLB atau glTF, atau hasilkan dengan Meshy.'
            },
            {
                headline: 'Edit bersama di Dropbox atau OneDrive.',
                subtext: 'Secara real-time dengan pointer dan komentar.'
            },
            {
                headline: 'Lihat teks semua slide di satu tempat.',
                subtext: 'Buka View > Outline dan edit Markdown langsung.'
            },
            {
                headline: 'Snap yang berfungsi tanpa repot.',
                subtext: 'Rapikan berdasarkan jarak, ukuran, dan sudut.'
            },
            {
                headline: 'Ekspor presentasi sebagai video 4K.',
                subtext: 'Dengan animasi, suara, dan musik.'
            },
            {
                headline: 'Karakter 3D yang bisa berjalan dan berlari.',
                subtext: 'Animasikan objek apa pun dengan Agent bawaan.'
            },
            {
                headline: 'Sorot dengan ==tanda sama dengan==.',
                subtext: '**Tebal** dan *miring* juga berfungsi.'
            },
            {
                headline: 'Dukungan penuh untuk grafik dan tabel.',
                subtext: 'Kolom, batang, garis, grafik pai, dan lainnya.'
            },
            {
                headline: 'Bagikan presentasi sebagai halaman web.',
                subtext: 'Terbitkan dengan akun gratis.'
            },
            {
                headline: 'Pencahayaan 3D lanjutan seperti Blender.',
                subtext: 'Cahaya titik, terarah, sorot, dan area.'
            },
            {
                headline: 'Lacak presentasi Anda di Git.',
                subtext: 'Presentasi berupa satu file MD dan satu file JSON.'
            },
            {
                headline: 'Fokus pada konten tanpa gangguan.',
                subtext: 'Edit di Obsidian, tata di MarkdownPoint.'
            },
            {
                headline: 'Dukungan tema lanjutan.',
                subtext: 'Buat tema sendiri atau telusuri galeri online.'
            },
            {
                headline: 'Fisika benda tegar bawaan.',
                subtext: 'Hidupkan adegan 3D Anda.'
            },
            {
                headline: 'Operasi bentuk lanjutan.',
                subtext: 'Satukan, kurangi, iris, atau kecualikan bentuk.'
            },
            {
                headline: 'Dukungan kode, LaTeX, dan Mermaid.',
                subtext: 'Semua yang Anda harapkan dari editor Markdown.'
            },
            {
                headline: 'Gratis untuk pribadi dan komersial.',
                subtext: 'Tersedia untuk Mac atau Windows.'
            }
        ]
    },
    it: {
        heading: 'Crei presentazioni?',
        credit: 'di Johan Sanneblad',
        messages: [
            {
                headline: 'Scrivi le tue slide in Obsidian.',
                subtext: 'Poi impagina e anima in MarkdownPoint.'
            },
            {
                headline: 'Belle presentazioni gratis.',
                subtext: 'Niente abbonamento né pubblicità. Gratis e basta.'
            },
            {
                headline: 'Ogni presentazione è una cartella locale.',
                subtext: 'Tutto ciò che crei è tuo.'
            },
            {
                headline: 'Anima come in Apple Motion.',
                subtext: 'Con keyframe, tracciati e morph.'
            },
            {
                headline: 'Usa modelli 3D nelle tue slide.',
                subtext: 'Importa GLB o glTF, o generane uno con Meshy.'
            },
            {
                headline: 'Modifica in gruppo su Dropbox o OneDrive.',
                subtext: 'In tempo reale con puntatori e commenti.'
            },
            {
                headline: 'Vedi tutto il testo in un unico posto.',
                subtext: 'Modifica il Markdown direttamente in View > Outline.'
            },
            {
                headline: 'Aggancio che funziona e basta.',
                subtext: 'Allinea per spaziatura, dimensione e angolo.'
            },
            {
                headline: 'Esporta le presentazioni in video 4K.',
                subtext: 'Con animazioni, suoni e musica.'
            },
            {
                headline: 'Personaggi 3D che camminano e corrono.',
                subtext: 'Usa l’Agent integrato per animare qualsiasi oggetto.'
            },
            {
                headline: 'Evidenzia con i ==segni di uguale==.',
                subtext: 'Anche **grassetto** e *corsivo* funzionano bene.'
            },
            {
                headline: 'Supporto completo per grafici e tabelle.',
                subtext: 'Colonne, barre, linee, grafici a torta e altro.'
            },
            {
                headline: 'Condividi presentazioni come pagine web.',
                subtext: 'Pubblicale con un account gratuito.'
            },
            {
                headline: 'Illuminazione 3D avanzata come Blender.',
                subtext: 'Luci puntiformi, direzionali, spot e d’area.'
            },
            {
                headline: 'Versiona le presentazioni con Git.',
                subtext: 'Una presentazione è un file MD e un file JSON.'
            },
            {
                headline: 'Dedicati al contenuto senza distrazioni.',
                subtext: 'Modifica in Obsidian, impagina in MarkdownPoint.'
            },
            {
                headline: 'Supporto avanzato per i temi.',
                subtext: 'Crea il tuo o sfoglia la galleria online.'
            },
            {
                headline: 'Fisica dei corpi rigidi integrata.',
                subtext: 'Dai vita alle tue scene 3D.'
            },
            {
                headline: 'Operazioni avanzate sulle forme.',
                subtext: 'Unisci, sottrai, interseca o escludi forme.'
            },
            {
                headline: 'Supporto per codice, LaTeX e Mermaid.',
                subtext: 'Tutto ciò che ti aspetti da un editor Markdown.'
            },
            {
                headline: 'Gratis per uso personale e commerciale.',
                subtext: 'Disponibile per Mac o Windows.'
            }
        ]
    },
    ja: {
        heading: 'プレゼンを作っていますか？',
        credit: '作者：Johan Sanneblad',
        messages: [
            {
                headline: 'スライドは Obsidian で書けます。',
                subtext: 'あとは MarkdownPoint で配置して動かします。'
            },
            {
                headline: '美しいプレゼンを無料で。',
                subtext: 'サブスクも広告もなし。シンプルに無料です。'
            },
            {
                headline: 'プレゼンはパソコン上のフォルダです。',
                subtext: '作ったものはすべてあなたのものです。'
            },
            {
                headline: 'Apple Motion のように動かせます。',
                subtext: 'キーフレーム、パス、モーフで。'
            },
            {
                headline: 'スライドで 3D モデルを使えます。',
                subtext: 'GLB や glTF を読み込むか、Meshy で生成します。'
            },
            {
                headline: 'Dropbox か OneDrive で共同編集できます。',
                subtext: 'リアルタイムで、ポインタとコメント付き。'
            },
            {
                headline: '全スライドのテキストを一覧できます。',
                subtext: '“表示 › アウトライン”で Markdown を直接編集。'
            },
            {
                headline: 'ちゃんと効くスナップ。',
                subtext: '間隔、サイズ、角度で揃います。'
            },
            {
                headline: 'プレゼンを 4K ムービーで書き出せます。',
                subtext: 'アニメーション、オーディオ、音楽付きで。'
            },
            {
                headline: '歩けて走れる 3D キャラクター。',
                subtext: '内蔵エージェントで何でも動かせます。'
            },
            {
                headline: '==等号== でハイライトできます。',
                subtext: '**ボールド** と *イタリック* も使えます。'
            },
            {
                headline: 'グラフと表に完全対応。',
                subtext: '縦棒、横棒、折れ線、円グラフなど。'
            },
            {
                headline: 'プレゼンをウェブページで共有できます。',
                subtext: '無料アカウントで公開できます。'
            },
            {
                headline: 'Blender のような高度な 3D 照明。',
                subtext: 'ポイント、指向性、スポット、エリアライト。'
            },
            {
                headline: 'プレゼンを Git で管理できます。',
                subtext: 'プレゼンは MD ファイルと JSON ファイルです。'
            },
            {
                headline: '気が散らずに内容に集中できます。',
                subtext: 'Obsidian で編集、MarkdownPoint で配置。'
            },
            {
                headline: '高度なテーマ機能。',
                subtext: '自作するか、オンラインギャラリーをブラウズ。'
            },
            {
                headline: '剛体物理演算を内蔵。',
                subtext: '3D シーンを生き生きと動かせます。'
            },
            {
                headline: '高度な図形操作。',
                subtext: '図形を結合、減算、交差、除外できます。'
            },
            {
                headline: 'コード、LaTeX、Mermaid に対応。',
                subtext: 'Markdown エディタに期待するものはすべて。'
            },
            {
                headline: '個人でも商用でも無料です。',
                subtext: 'Mac と Windows に対応。'
            }
        ]
    },
    ko: {
        heading: '프레젠테이션을 만드시나요?',
        credit: '제작: Johan Sanneblad',
        messages: [
            {
                headline: '슬라이드를 Obsidian에서 쓰세요.',
                subtext: '그 후 MarkdownPoint에서 배치하고 애니메이션하세요.'
            },
            {
                headline: '아름다운 프레젠테이션을 무료로.',
                subtext: '구독도 광고도 없습니다. 그냥 무료입니다.'
            },
            {
                headline: '프레젠테이션은 컴퓨터 속 폴더 하나입니다.',
                subtext: '만든 것은 모두 본인의 것입니다.'
            },
            {
                headline: 'Apple Motion에서처럼 애니메이션하세요.',
                subtext: '키프레임, 패스, 모프로.'
            },
            {
                headline: '슬라이드에서 3D 모델을 사용하세요.',
                subtext: 'GLB나 glTF를 가져오거나 Meshy로 생성하세요.'
            },
            {
                headline: 'Dropbox나 OneDrive에서 함께 편집하세요.',
                subtext: '포인터와 주석이 보이는 실시간 편집.'
            },
            {
                headline: '모든 슬라이드의 글을 한곳에서 보세요.',
                subtext: '‘보기 › 개요’를 선택하고 Markdown을 직접 편집하세요.'
            },
            {
                headline: '제대로 작동하는 스냅.',
                subtext: '간격, 크기, 각도에 맞춰 정렬됩니다.'
            },
            {
                headline: '프레젠테이션을 4K 동영상으로 내보내세요.',
                subtext: '애니메이션, 사운드, 음악과 함께.'
            },
            {
                headline: '걷고 달릴 수 있는 3D 캐릭터.',
                subtext: '내장 에이전트로 어떤 대상체든 애니메이션하세요.'
            },
            {
                headline: '==등호==로 감싸면 하이라이트됩니다.',
                subtext: '**볼드체**와 *이탤릭체*도 잘 됩니다.'
            },
            {
                headline: '차트와 표 완벽 지원.',
                subtext: '세로형 막대, 가로형 막대, 선, 원형 차트 등.'
            },
            {
                headline: '프레젠테이션을 웹 페이지로 공유하세요.',
                subtext: '무료 계정으로 게시하세요.'
            },
            {
                headline: 'Blender 같은 고급 3D 조명.',
                subtext: '포인트, 디렉셔널, 스폿, 영역 조명.'
            },
            {
                headline: '프레젠테이션을 Git으로 관리하세요.',
                subtext: '프레젠테이션은 MD 파일과 JSON 파일입니다.'
            },
            {
                headline: '방해 없이 내용에 집중하세요.',
                subtext: '편집은 Obsidian에서, 배치는 MarkdownPoint에서.'
            },
            {
                headline: '고급 테마 지원.',
                subtext: '직접 만들거나 온라인 갤러리를 둘러보세요.'
            },
            {
                headline: '강체 물리 내장.',
                subtext: '3D 장면이 살아 움직이게 하세요.'
            },
            {
                headline: '고급 도형 연산.',
                subtext: '도형 합치기, 빼기, 교차 또는 제외.'
            },
            {
                headline: '코드, LaTeX, Mermaid 지원.',
                subtext: 'Markdown 편집기에 기대하는 모든 것.'
            },
            {
                headline: '개인용과 상업용 모두 무료입니다.',
                subtext: 'Mac 또는 Windows에서 사용할 수 있습니다.'
            }
        ]
    },
    nl: {
        heading: 'Maak je presentaties?',
        credit: 'door Johan Sanneblad',
        messages: [
            {
                headline: 'Schrijf je slides in Obsidian.',
                subtext: 'Daarna opmaken en animeren in MarkdownPoint.'
            },
            {
                headline: 'Mooie presentaties, gratis.',
                subtext: 'Geen abonnement, geen reclame. Gewoon gratis.'
            },
            {
                headline: 'Elke presentatie is een lokale map.',
                subtext: 'Alles wat je maakt is van jou.'
            },
            {
                headline: 'Animeer zoals in Apple Motion.',
                subtext: 'Met keyframes, paden en morphs.'
            },
            {
                headline: 'Gebruik 3D-modellen in je slides.',
                subtext: 'Importeer GLB of glTF, of genereer met Meshy.'
            },
            {
                headline: 'Bewerk samen in Dropbox of OneDrive.',
                subtext: 'Realtime met cursors en reacties.'
            },
            {
                headline: 'Zie alle slidetekst op één plek.',
                subtext: 'Open View > Outline en bewerk de Markdown direct.'
            },
            {
                headline: 'Snapfunctie die gewoon werkt.',
                subtext: 'Uitlijnen op afstand, grootte en hoek.'
            },
            {
                headline: 'Exporteer presentaties als 4K-video’s.',
                subtext: 'Met animaties, geluiden en muziek.'
            },
            {
                headline: '3D-personages die lopen en rennen.',
                subtext: 'Animeer elk object met de ingebouwde Agent.'
            },
            {
                headline: 'Markeer met ==isgelijktekens==.',
                subtext: '**Vet** en *cursief* werken ook prima.'
            },
            {
                headline: 'Grafieken en tabellen geheel ondersteund.',
                subtext: 'Kolommen, staven, lijnen, cirkeldiagrammen en meer.'
            },
            {
                headline: 'Deel presentaties als webpagina’s.',
                subtext: 'Publiceer ze met een gratis account.'
            },
            {
                headline: 'Geavanceerd 3D-licht zoals in Blender.',
                subtext: 'Punt-, richtings-, spot- en vlaklicht.'
            },
            {
                headline: 'Beheer je presentaties in Git.',
                subtext: 'Een presentatie is een MD- en een JSON-bestand.'
            },
            {
                headline: 'Focus op de inhoud zonder afleiding.',
                subtext: 'Bewerken in Obsidian, opmaken in MarkdownPoint.'
            },
            {
                headline: 'Geavanceerde thema-ondersteuning.',
                subtext: 'Maak er zelf een of blader door de online galerij.'
            },
            {
                headline: 'Ingebouwde fysica voor starre lichamen.',
                subtext: 'Breng je 3D-scènes tot leven.'
            },
            {
                headline: 'Geavanceerde vormbewerkingen.',
                subtext: 'Vormen verenigen, aftrekken, snijden of uitsluiten.'
            },
            {
                headline: 'Code, LaTeX en Mermaid ondersteund.',
                subtext: 'Alles wat je van een Markdown-editor verwacht.'
            },
            {
                headline: 'Gratis voor privé en zakelijk gebruik.',
                subtext: 'Beschikbaar voor Mac of Windows.'
            }
        ]
    },
    pl: {
        heading: 'Tworzysz prezentacje?',
        credit: 'od Johana Sanneblada',
        messages: [
            {
                headline: 'Pisz slajdy w Obsidian.',
                subtext: 'Potem układaj i animuj w MarkdownPoint.'
            },
            {
                headline: 'Piękne prezentacje za darmo.',
                subtext: 'Bez abonamentu, bez reklam. Po prostu za darmo.'
            },
            {
                headline: 'Każda prezentacja to lokalny folder.',
                subtext: 'Wszystko, co tworzysz, jest twoje.'
            },
            {
                headline: 'Animuj jak w Apple Motion.',
                subtext: 'Z klatkami kluczowymi, ścieżkami i morfingiem.'
            },
            {
                headline: 'Używaj modeli 3D na slajdach.',
                subtext: 'Importuj GLB lub glTF albo generuj w Meshy.'
            },
            {
                headline: 'Edytuj wspólnie w Dropbox lub OneDrive.',
                subtext: 'Na żywo z kursorami i komentarzami.'
            },
            {
                headline: 'Cały tekst slajdów w jednym miejscu.',
                subtext: 'W „View › Outline” edytuj Markdown bezpośrednio.'
            },
            {
                headline: 'Przyciąganie, które po prostu działa.',
                subtext: 'Wyrównuj według odstępów, rozmiaru i kąta.'
            },
            {
                headline: 'Eksportuj prezentacje jako wideo 4K.',
                subtext: 'Z animacjami, dźwiękami i muzyką.'
            },
            {
                headline: 'Postacie 3D, które chodzą i biegają.',
                subtext: 'Animuj dowolny obiekt z wbudowanym Agentem.'
            },
            {
                headline: 'Wyróżniaj słowa ==znakami równości==.',
                subtext: '**Pogrubienie** i *kursywa* też działają dobrze.'
            },
            {
                headline: 'Pełna obsługa wykresów i tabel.',
                subtext: 'Kolumny, słupki, linie, wykresy kołowe i inne.'
            },
            {
                headline: 'Udostępnij prezentacje jako strony WWW.',
                subtext: 'Opublikuj je z darmowym kontem.'
            },
            {
                headline: 'Zaawansowane światło 3D jak z Blendera.',
                subtext: 'Punktowe, kierunkowe, stożkowe i obszarowe.'
            },
            {
                headline: 'Śledź zmiany prezentacji w Git.',
                subtext: 'Prezentacja to plik MD i plik JSON.'
            },
            {
                headline: 'Skup się na treści bez rozpraszaczy.',
                subtext: 'Edytuj w Obsidian, układaj w MarkdownPoint.'
            },
            {
                headline: 'Zaawansowana obsługa motywów.',
                subtext: 'Stwórz własny albo przeglądaj galerię online.'
            },
            {
                headline: 'Wbudowana fizyka brył sztywnych.',
                subtext: 'Ożyw swoje sceny 3D.'
            },
            {
                headline: 'Zaawansowane operacje na kształtach.',
                subtext: 'Suma, różnica, część wspólna lub wykluczenie.'
            },
            {
                headline: 'Obsługa kodu, LaTeX i Mermaid.',
                subtext: 'Wszystko, czego oczekujesz od edytora Markdown.'
            },
            {
                headline: 'Darmowy w domu i w pracy.',
                subtext: 'Dostępny na Mac lub Windows.'
            }
        ]
    },
    pt: {
        heading: 'Faz apresentações?',
        credit: 'por Johan Sanneblad',
        messages: [
            {
                headline: 'Escreva os diapositivos no Obsidian.',
                subtext: 'Depois, faça o layout e anime no MarkdownPoint.'
            },
            {
                headline: 'Apresentações bonitas, de graça.',
                subtext: 'Sem subscrição, sem anúncios. Grátis e pronto.'
            },
            {
                headline: 'Cada apresentação é uma pasta local.',
                subtext: 'Tudo o que cria é seu.'
            },
            {
                headline: 'Anime como no Apple Motion.',
                subtext: 'Com keyframes, trajetórias e morphs.'
            },
            {
                headline: 'Use modelos 3D nos diapositivos.',
                subtext: 'Importe GLB ou glTF, ou gere um com o Meshy.'
            },
            {
                headline: 'Edite em equipa no Dropbox ou OneDrive.',
                subtext: 'Em tempo real com ponteiros e comentários.'
            },
            {
                headline: 'Veja todo o texto num só sítio.',
                subtext: 'Abra View > Outline e edite Markdown diretamente.'
            },
            {
                headline: 'Encaixe que simplesmente funciona.',
                subtext: 'Alinhe por espaçamento, tamanho e ângulo.'
            },
            {
                headline: 'Exporte apresentações em vídeo 4K.',
                subtext: 'Com animações, sons e música.'
            },
            {
                headline: 'Personagens 3D que andam e correm.',
                subtext: 'Use o Agent integrado para animar qualquer objeto.'
            },
            {
                headline: 'Realce com ==sinais de igual==.',
                subtext: '**Negrito** e *itálico* também funcionam bem.'
            },
            {
                headline: 'Suporte completo para gráficos e tabelas.',
                subtext: 'Colunas, barras, linhas, gráficos de tarte e outros.'
            },
            {
                headline: 'Partilhe apresentações na web.',
                subtext: 'Publique-as com uma conta gratuita.'
            },
            {
                headline: 'Iluminação 3D avançada como no Blender.',
                subtext: 'Luzes ponto, direcionais, foco e área.'
            },
            {
                headline: 'Controle versões no Git.',
                subtext: 'Uma apresentação é um ficheiro MD e outro JSON.'
            },
            {
                headline: 'Foque-se no conteúdo sem distrações.',
                subtext: 'Edite no Obsidian, faça o layout no MarkdownPoint.'
            },
            {
                headline: 'Suporte avançado a temas.',
                subtext: 'Crie o seu ou procure na galeria online.'
            },
            {
                headline: 'Física de corpos rígidos integrada.',
                subtext: 'Dê vida às suas cenas 3D.'
            },
            {
                headline: 'Operações avançadas com formas.',
                subtext: 'Una, subtraia, intersete ou exclua formas.'
            },
            {
                headline: 'Suporte para código, LaTeX e Mermaid.',
                subtext: 'Tudo o que espera de um editor de Markdown.'
            },
            {
                headline: 'Gratuito para uso pessoal e comercial.',
                subtext: 'Disponível para Mac ou Windows.'
            }
        ]
    },
    'pt-BR': {
        heading: 'Você cria apresentações?',
        credit: 'por Johan Sanneblad',
        messages: [
            {
                headline: 'Escreva seus slides no Obsidian.',
                subtext: 'Depois, organize e anime no MarkdownPoint.'
            },
            {
                headline: 'Apresentações bonitas e grátis.',
                subtext: 'Sem assinatura, sem anúncios. Simplesmente grátis.'
            },
            {
                headline: 'Cada apresentação é uma pasta local.',
                subtext: 'Tudo o que você cria é seu.'
            },
            {
                headline: 'Anime como no Apple Motion.',
                subtext: 'Com quadros principais, caminhos e morphs.'
            },
            {
                headline: 'Use modelos 3D nos seus slides.',
                subtext: 'Importe GLB ou glTF, ou gere um com o Meshy.'
            },
            {
                headline: 'Edite em equipe no Dropbox ou OneDrive.',
                subtext: 'Em tempo real, com cursores e comentários.'
            },
            {
                headline: 'Veja todo o texto em um só lugar.',
                subtext: 'Abra o Esboço e edite o Markdown diretamente.'
            },
            {
                headline: 'Encaixe que simplesmente funciona.',
                subtext: 'Alinhe por espaçamento, tamanho e ângulo.'
            },
            {
                headline: 'Exporte apresentações como vídeos 4K.',
                subtext: 'Com animações, sons e música.'
            },
            {
                headline: 'Personagens 3D que andam e correm.',
                subtext: 'Use o Agente integrado para animar qualquer objeto.'
            },
            {
                headline: 'Destaque com ==sinais de igual==.',
                subtext: '**Negrito** e *itálico* também funcionam bem.'
            },
            {
                headline: 'Suporte completo a gráficos e tabelas.',
                subtext: 'Colunas, barras, linhas, gráficos de pizza e mais.'
            },
            {
                headline: 'Compartilhe apresentações na web.',
                subtext: 'Publique com uma conta gratuita.'
            },
            {
                headline: 'Iluminação 3D avançada como no Blender.',
                subtext: 'Luzes de ponto, direcionais, de foco e de área.'
            },
            {
                headline: 'Versione suas apresentações no Git.',
                subtext: 'Uma apresentação é um arquivo MD e um JSON.'
            },
            {
                headline: 'Foque no conteúdo sem distrações.',
                subtext: 'Edite no Obsidian, organize no MarkdownPoint.'
            },
            {
                headline: 'Suporte avançado a temas.',
                subtext: 'Crie o seu ou explore a galeria online.'
            },
            {
                headline: 'Física de corpos rígidos integrada.',
                subtext: 'Dê vida às suas cenas 3D.'
            },
            {
                headline: 'Operações avançadas com formas.',
                subtext: 'Unir, subtrair, interseccionar ou excluir formas.'
            },
            {
                headline: 'Suporte a código, LaTeX e Mermaid.',
                subtext: 'Tudo o que você espera de um editor de Markdown.'
            },
            {
                headline: 'Grátis para uso pessoal e comercial.',
                subtext: 'Disponível para Mac ou Windows.'
            }
        ]
    },
    ru: {
        heading: 'Делаете презентации?',
        credit: 'от Johan Sanneblad',
        messages: [
            {
                headline: 'Пишите слайды в Obsidian.',
                subtext: 'Затем верстайте и анимируйте в MarkdownPoint.'
            },
            {
                headline: 'Красивые презентации бесплатно.',
                subtext: 'Без подписки, без рекламы. Просто бесплатно.'
            },
            {
                headline: 'Презентация — это локальная папка.',
                subtext: 'Всё, что вы создаёте, принадлежит вам.'
            },
            {
                headline: 'Анимируйте как в Apple Motion.',
                subtext: 'Ключевые кадры, траектории и морфинг.'
            },
            {
                headline: 'Используйте 3D-модели в слайдах.',
                subtext: 'Импортируйте GLB и glTF или создайте в Meshy.'
            },
            {
                headline: 'Правьте вместе в Dropbox или OneDrive.',
                subtext: 'Курсоры и комментарии в реальном времени.'
            },
            {
                headline: 'Весь текст слайдов в одном месте.',
                subtext: 'Правьте Markdown прямо в View > Outline.'
            },
            {
                headline: 'Привязка, которая просто работает.',
                subtext: 'Выравнивайте по отступам, размеру и углу.'
            },
            {
                headline: 'Экспортируйте слайды в видео 4K.',
                subtext: 'С анимацией, звуками и музыкой.'
            },
            {
                headline: '3D-персонажи умеют ходить и бегать.',
                subtext: 'Встроенный Agent анимирует любой объект.'
            },
            {
                headline: 'Выделяйте ==знаками равенства==.',
                subtext: '**Жирный** и *курсив* тоже работают.'
            },
            {
                headline: 'Полная поддержка диаграмм и таблиц.',
                subtext: 'Столбцы, полосы, линии, круговые диаграммы.'
            },
            {
                headline: 'Делитесь веб-версией презентаций.',
                subtext: 'Публикуйте их с бесплатным аккаунтом.'
            },
            {
                headline: 'Продвинутый 3D-свет как в Blender.',
                subtext: 'Точечный, направленный, конусный, площадной.'
            },
            {
                headline: 'Храните версии презентаций в Git.',
                subtext: 'Презентация — это файл MD и файл JSON.'
            },
            {
                headline: 'Ничто не отвлекает от содержания.',
                subtext: 'Правьте в Obsidian, верстайте в MarkdownPoint.'
            },
            {
                headline: 'Продвинутая поддержка тем.',
                subtext: 'Создавайте свои или смотрите онлайн-галерею.'
            },
            {
                headline: 'Встроенная физика твёрдых тел.',
                subtext: 'Оживите свои 3D-сцены.'
            },
            {
                headline: 'Продвинутые операции с фигурами.',
                subtext: 'Объедините, вычтите, пересеките, исключите.'
            },
            {
                headline: 'Поддержка кода, LaTeX и Mermaid.',
                subtext: 'Всё, чего вы ждёте от редактора Markdown.'
            },
            {
                headline: 'Бесплатно для дома и работы.',
                subtext: 'Доступно для Mac и Windows.'
            }
        ]
    },
    th: {
        heading: 'ทำงานนำเสนออยู่หรือเปล่า',
        credit: 'โดย Johan Sanneblad',
        messages: [
            {
                headline: 'เขียนสไลด์ใน Obsidian',
                subtext: 'จากนั้นจัดวางและทำแอนิเมชันใน MarkdownPoint'
            },
            {
                headline: 'งานนำเสนอสวย ๆ ได้ฟรี',
                subtext: 'ไม่มีค่าสมาชิก ไม่มีโฆษณา ฟรีเลย'
            },
            {
                headline: 'ทุกงานนำเสนอคือโฟลเดอร์ในเครื่อง',
                subtext: 'ทุกอย่างที่คุณสร้างเป็นของคุณ'
            },
            {
                headline: 'ทำแอนิเมชันเหมือนใน Apple Motion',
                subtext: 'ด้วยคีย์เฟรม พาธ และมอร์ฟ'
            },
            {
                headline: 'ใช้โมเดล 3D ในสไลด์',
                subtext: 'นำเข้า GLB หรือ glTF หรือสร้างด้วย Meshy'
            },
            {
                headline: 'แก้ไขร่วมกันใน Dropbox หรือ OneDrive',
                subtext: 'แบบเรียลไทม์ พร้อมตัวชี้และความคิดเห็น'
            },
            {
                headline: 'ดูข้อความของทุกสไลด์ในที่เดียว',
                subtext: 'เปิด View > Outline แล้วแก้ไข Markdown ได้โดยตรง'
            },
            {
                headline: 'การสแนปที่ใช้งานได้จริง',
                subtext: 'จัดแนวตามระยะห่าง ขนาด และมุม'
            },
            {
                headline: 'ส่งออกงานนำเสนอเป็นวิดีโอ 4K',
                subtext: 'พร้อมแอนิเมชัน เสียง และเพลง'
            },
            {
                headline: 'ตัวละคร 3D ที่เดินและวิ่งได้',
                subtext: 'ใช้ Agent ในตัวเพื่อทำแอนิเมชันให้วัตถุใดก็ได้'
            },
            {
                headline: 'ไฮไลต์คำด้วย ==เครื่องหมายเท่ากับ==',
                subtext: '**ตัวหนา** และ *ตัวเอียง* ก็ใช้ได้ดีเหมือนกัน'
            },
            {
                headline: 'รองรับแผนภูมิและตารางเต็มรูปแบบ',
                subtext: 'คอลัมน์ แท่ง เส้น แผนภูมิวงกลม และอื่น ๆ'
            },
            {
                headline: 'แชร์งานนำเสนอเป็นหน้าเว็บ',
                subtext: 'เผยแพร่ด้วยบัญชีฟรี'
            },
            {
                headline: 'การจัดแสง 3D ขั้นสูงแบบ Blender',
                subtext: 'ไฟแบบจุด แบบทิศทาง แบบสปอต และแบบพื้นที่'
            },
            {
                headline: 'ติดตามงานนำเสนอของคุณใน Git',
                subtext: 'งานนำเสนอคือไฟล์ MD และไฟล์ JSON'
            },
            {
                headline: 'โฟกัสที่เนื้อหาโดยไม่มีสิ่งรบกวน',
                subtext: 'แก้ไขใน Obsidian จัดวางใน MarkdownPoint'
            },
            {
                headline: 'รองรับธีมขั้นสูง',
                subtext: 'สร้างธีมเองหรือเลือกดูในแกลเลอรีออนไลน์'
            },
            {
                headline: 'ฟิสิกส์วัตถุแข็งเกร็งในตัว',
                subtext: 'ทำให้ฉาก 3D ของคุณมีชีวิตชีวา'
            },
            {
                headline: 'การดำเนินการขั้นสูงกับรูปทรง',
                subtext: 'รวม ลบ ตัดกัน หรือยกเว้นรูปทรง'
            },
            {
                headline: 'รองรับโค้ด LaTeX และ Mermaid',
                subtext: 'ทุกอย่างที่คาดหวังจากตัวแก้ไข Markdown'
            },
            {
                headline: 'ฟรีทั้งใช้ส่วนตัวและเชิงพาณิชย์',
                subtext: 'มีให้ใช้บน Mac หรือ Windows'
            }
        ]
    },
    tr: {
        heading: 'Sunum mu hazırlıyorsunuz?',
        credit: "Johan Sanneblad'dan",
        messages: [
            {
                headline: "Slaytlarınızı Obsidian'da yazın.",
                subtext: "Sonra MarkdownPoint'te yerleştirip canlandırın."
            },
            {
                headline: 'Güzel sunumlar, ücretsiz.',
                subtext: 'Abonelik yok, reklam yok. Tamamen ücretsiz.'
            },
            {
                headline: 'Her sunum bilgisayarınızda bir klasördür.',
                subtext: 'Oluşturduğunuz her şey sizindir.'
            },
            {
                headline: "Apple Motion'daki gibi canlandırın.",
                subtext: 'Anahtar kareler, yollar ve dönüşümlerle.'
            },
            {
                headline: 'Slaytlarınızda 3D modeller kullanın.',
                subtext: 'GLB veya glTF içe aktarın ya da Meshy ile oluşturun.'
            },
            {
                headline: "Dropbox veya OneDrive'da birlikte çalışın.",
                subtext: 'Gerçek zamanlı, işaretçiler ve yorumlarla.'
            },
            {
                headline: 'Tüm slaytların metnini tek yerde görün.',
                subtext: "View > Outline'da doğrudan Markdown düzenleyin."
            },
            {
                headline: 'Sorunsuz çalışan yaslama.',
                subtext: 'Aralık, boyut ve açıya göre hizalayın.'
            },
            {
                headline: 'Sunumları 4K video olarak dışa aktarın.',
                subtext: 'Animasyonlar, sesler ve müzikle.'
            },
            {
                headline: 'Yürüyüp koşabilen 3D karakterler.',
                subtext: 'Yerleşik Agent ile istediğiniz nesneyi canlandırın.'
            },
            {
                headline: '==Eşittir işaretleriyle== vurgulayın.',
                subtext: '**Kalın** ve *italik* de gayet iyi çalışır.'
            },
            {
                headline: 'Grafik ve tablolar için tam destek.',
                subtext: 'Sütun, çubuk, çizgi, pasta grafikler ve daha fazlası.'
            },
            {
                headline: 'Sunumları web sayfası olarak paylaşın.',
                subtext: 'Ücretsiz bir hesapla yayınlayın.'
            },
            {
                headline: 'Blender gibi gelişmiş 3D ışıklandırma.',
                subtext: 'Nokta, yönlü, spot ve alan ışıkları.'
            },
            {
                headline: "Sunumlarınızı Git'te takip edin.",
                subtext: 'Bir sunum, bir MD dosyası ve bir JSON dosyasıdır.'
            },
            {
                headline: 'Dikkatiniz dağılmadan içeriğe odaklanın.',
                subtext: "Obsidian'da yazın, MarkdownPoint'te yerleştirin."
            },
            {
                headline: 'Gelişmiş tema desteği.',
                subtext: 'Kendi temanızı yapın veya çevrimiçi galeriye göz atın.'
            },
            {
                headline: 'Yerleşik katı cisim fiziği.',
                subtext: '3D sahnelerinize hayat verin.'
            },
            {
                headline: 'Gelişmiş şekil işlemleri.',
                subtext: 'Birleştirin, çıkarın, kesiştirin veya hariç tutun.'
            },
            {
                headline: 'Kod, LaTeX ve Mermaid desteği.',
                subtext: 'Bir Markdown editöründen beklediğiniz her şey.'
            },
            {
                headline: 'Kişisel ve ticari kullanım için ücretsiz.',
                subtext: 'Mac veya Windows için mevcut.'
            }
        ]
    },
    uk: {
        heading: 'Робите презентації?',
        credit: 'від Johan Sanneblad',
        messages: [
            {
                headline: 'Пишіть слайди в Obsidian.',
                subtext: 'Потім верстайте й анімуйте в MarkdownPoint.'
            },
            {
                headline: 'Гарні презентації безкоштовно.',
                subtext: 'Без підписки, без реклами. Просто безкоштовно.'
            },
            {
                headline: 'Кожна презентація — локальна тека.',
                subtext: 'Усе, що ви створюєте, належить вам.'
            },
            {
                headline: 'Анімуйте як у Apple Motion.',
                subtext: 'Ключові кадри, траєкторії й морфінг.'
            },
            {
                headline: 'Використовуйте 3D-моделі в слайдах.',
                subtext: 'Імпортуйте GLB або glTF чи створіть у Meshy.'
            },
            {
                headline: 'Редагуйте разом у Dropbox чи OneDrive.',
                subtext: 'У реальному часі з курсорами й коментарями.'
            },
            {
                headline: 'Увесь текст слайдів в одному місці.',
                subtext: 'Редагуйте Markdown прямо у View > Outline.'
            },
            {
                headline: 'Прив’язка, яка просто працює.',
                subtext: 'Вирівнюйте за відступами, розміром і кутом.'
            },
            {
                headline: 'Експортуйте презентації у відео 4K.',
                subtext: 'З анімацією, звуками й музикою.'
            },
            {
                headline: '3D-персонажі вміють ходити й бігати.',
                subtext: 'Вбудований Agent анімує будь-який об’єкт.'
            },
            {
                headline: 'Виділяйте ==знаками рівності==.',
                subtext: '**Жирний** і *курсив* теж працюють.'
            },
            {
                headline: 'Повна підтримка діаграм і таблиць.',
                subtext: 'Стовпці, смуги, лінії, кругові діаграми й не тільки.'
            },
            {
                headline: 'Діліться вебверсією презентацій.',
                subtext: 'Публікуйте їх із безкоштовним акаунтом.'
            },
            {
                headline: 'Просунуте 3D-освітлення як у Blender.',
                subtext: 'Точкове, спрямоване, прожекторне й площинне.'
            },
            {
                headline: 'Відстежуйте зміни презентацій у Git.',
                subtext: 'Презентація — це файл MD і файл JSON.'
            },
            {
                headline: 'Зосередьтеся на змісті без відволікань.',
                subtext: 'Редагуйте в Obsidian, верстайте в MarkdownPoint.'
            },
            {
                headline: 'Просунута підтримка тем.',
                subtext: 'Створюйте свої або дивіться онлайн-галерею.'
            },
            {
                headline: 'Вбудована фізика твердих тіл.',
                subtext: 'Оживіть свої 3D-сцени.'
            },
            {
                headline: 'Просунуті операції з фігурами.',
                subtext: 'Об’єднання, віднімання, перетин, виключення.'
            },
            {
                headline: 'Підтримка коду, LaTeX і Mermaid.',
                subtext: 'Усе, чого ви очікуєте від редактора Markdown.'
            },
            {
                headline: 'Безкоштовно для дому й роботи.',
                subtext: 'Доступно для Mac і Windows.'
            }
        ]
    },
    vi: {
        heading: 'Bạn có làm bài thuyết trình không?',
        credit: 'bởi Johan Sanneblad',
        messages: [
            {
                headline: 'Viết slide trong Obsidian.',
                subtext: 'Rồi dàn trang và tạo chuyển động ở MarkdownPoint.'
            },
            {
                headline: 'Bài thuyết trình đẹp, miễn phí.',
                subtext: 'Không thuê bao, không quảng cáo. Miễn phí thôi.'
            },
            {
                headline: 'Mỗi bài thuyết trình là thư mục trên máy.',
                subtext: 'Mọi thứ bạn tạo ra đều thuộc về bạn.'
            },
            {
                headline: 'Tạo chuyển động như trong Apple Motion.',
                subtext: 'Với keyframe, path và morph.'
            },
            {
                headline: 'Dùng mô hình 3D trong slide.',
                subtext: 'Nhập GLB hoặc glTF, hoặc tạo bằng Meshy.'
            },
            {
                headline: 'Cùng sửa trong Dropbox hoặc OneDrive.',
                subtext: 'Thời gian thực, kèm con trỏ và bình luận.'
            },
            {
                headline: 'Xem chữ của mọi slide ở một chỗ.',
                subtext: 'Chọn “View › Outline” và sửa Markdown trực tiếp.'
            },
            {
                headline: 'Bắt dính hoạt động trơn tru.',
                subtext: 'Căn theo khoảng cách, kích thước và góc.'
            },
            {
                headline: 'Xuất bài thuyết trình thành video 4K.',
                subtext: 'Kèm chuyển động, âm thanh và nhạc.'
            },
            {
                headline: 'Nhân vật 3D biết đi và chạy.',
                subtext: 'Agent có sẵn tạo chuyển động cho mọi đối tượng.'
            },
            {
                headline: 'Tô sáng chữ bằng ==dấu bằng==.',
                subtext: '**Đậm** và *nghiêng* cũng dùng tốt.'
            },
            {
                headline: 'Hỗ trợ đầy đủ biểu đồ và bảng.',
                subtext: 'Cột, thanh, đường, biểu đồ tròn và nhiều loại khác.'
            },
            {
                headline: 'Chia sẻ bài thuyết trình thành trang web.',
                subtext: 'Đăng bằng tài khoản miễn phí.'
            },
            {
                headline: 'Ánh sáng 3D nâng cao như trong Blender.',
                subtext: 'Đèn điểm, định hướng, spot và vùng.'
            },
            {
                headline: 'Theo dõi bài thuyết trình trong Git.',
                subtext: 'Bài thuyết trình là một tệp MD và một tệp JSON.'
            },
            {
                headline: 'Tập trung vào nội dung, không phân tâm.',
                subtext: 'Sửa trong Obsidian, sắp xếp trong MarkdownPoint.'
            },
            {
                headline: 'Hỗ trợ chủ đề nâng cao.',
                subtext: 'Tự tạo chủ đề hoặc duyệt thư viện trực tuyến.'
            },
            {
                headline: 'Vật lý vật rắn tích hợp sẵn.',
                subtext: 'Làm cảnh 3D của bạn sống động.'
            },
            {
                headline: 'Phép toán hình nâng cao.',
                subtext: 'Hợp, trừ, giao hoặc loại trừ hình.'
            },
            {
                headline: 'Hỗ trợ code, LaTeX và Mermaid.',
                subtext: 'Mọi thứ bạn mong đợi ở trình soạn thảo Markdown.'
            },
            {
                headline: 'Miễn phí cho cá nhân và thương mại.',
                subtext: 'Có bản cho Mac và Windows.'
            }
        ]
    },
    zh: {
        heading: '你做演示文稿吗？',
        credit: '作者：Johan Sanneblad',
        messages: [
            {
                headline: '在 Obsidian 中写幻灯片。',
                subtext: '然后在 MarkdownPoint 中排版和做动画。'
            },
            {
                headline: '免费的漂亮演示文稿。',
                subtext: '不用订阅，没有广告。就是免费。'
            },
            {
                headline: '每份演示文稿都是电脑上的一个文件夹。',
                subtext: '你创作的一切都归你所有。'
            },
            {
                headline: '像在 Apple Motion 中一样做动画。',
                subtext: '用关键帧、路径和变形。'
            },
            {
                headline: '在幻灯片中使用 3D 模型。',
                subtext: '导入 GLB 或 glTF 文件，或用 Meshy 生成。'
            },
            {
                headline: '在 Dropbox 或 OneDrive 中一起编辑。',
                subtext: '实时进行，带指针和批注。'
            },
            {
                headline: '在一处查看每页幻灯片的文字。',
                subtext: '打开“大纲”，直接编辑 Markdown。'
            },
            {
                headline: '省心的吸附。',
                subtext: '按间距、尺寸和角度对齐。'
            },
            {
                headline: '把演示文稿导出为 4K 视频。',
                subtext: '带动画、声音和音乐。'
            },
            {
                headline: '会走会跑的 3D 角色。',
                subtext: '用内置的 Agent 给任何对象做动画。'
            },
            {
                headline: '用 ==等号== 包住文字就能高亮。',
                subtext: '**粗体** 和 *斜体* 也没问题。'
            },
            {
                headline: '全面支持图表和表格。',
                subtext: '柱形、条形、折线、饼图等。'
            },
            {
                headline: '以网页形式分享演示文稿。',
                subtext: '用免费账户发布。'
            },
            {
                headline: '像 Blender 一样的高级 3D 光照。',
                subtext: '点光、平行光、聚光和面光。'
            },
            {
                headline: '用 Git 管理你的演示文稿。',
                subtext: '演示文稿就是一个 MD 文件和一个 JSON 文件。'
            },
            {
                headline: '专注于内容，不受干扰。',
                subtext: '在 Obsidian 中编辑，在 MarkdownPoint 中编排。'
            },
            {
                headline: '高级主题支持。',
                subtext: '自己制作，或浏览在线主题库。'
            },
            {
                headline: '内置刚体物理。',
                subtext: '让你的 3D 场景活起来。'
            },
            {
                headline: '高级形状操作。',
                subtext: '联合、减去、相交或排除形状。'
            },
            {
                headline: '支持代码、LaTeX 和 Mermaid。',
                subtext: 'Markdown 编辑器该有的都有。'
            },
            {
                headline: '个人和商业用途都免费。',
                subtext: '有 Mac 版和 Windows 版。'
            }
        ]
    },
    'zh-TW': {
        heading: '您在做簡報嗎？',
        credit: '作者：Johan Sanneblad',
        messages: [
            {
                headline: '在 Obsidian 裡寫投影片。',
                subtext: '再到 MarkdownPoint 排版和做動畫。'
            },
            {
                headline: '免費做出漂亮的簡報。',
                subtext: '沒有訂閱，沒有廣告。就是免費。'
            },
            {
                headline: '每份簡報都是一個本機資料夾。',
                subtext: '你建立的一切都屬於你。'
            },
            {
                headline: '像在 Apple Motion 裡一樣做動畫。',
                subtext: '用關鍵影格、路徑和變形。'
            },
            {
                headline: '在投影片裡使用 3D 模型。',
                subtext: '匯入 GLB 或 glTF，或用 Meshy 產生。'
            },
            {
                headline: '在 Dropbox 或 OneDrive 裡一起編輯。',
                subtext: '即時看到指標和留言。'
            },
            {
                headline: '在同一處檢視每張投影片的文字。',
                subtext: '選擇「View › Outline」，直接編輯 Markdown。'
            },
            {
                headline: '就是好用的貼齊功能。',
                subtext: '依間距、尺寸和角度對齊。'
            },
            {
                headline: '把簡報匯出成 4K 影片。',
                subtext: '包含動畫、音效和音樂。'
            },
            {
                headline: '會走路、會跑步的 3D 角色。',
                subtext: '用內建的 Agent 為任何物件加上動畫。'
            },
            {
                headline: '用 ==等號== 包住文字就能醒目提示。',
                subtext: '**粗體** 和 *斜體* 也沒問題。'
            },
            {
                headline: '完整支援圖表和表格。',
                subtext: '直條圖、橫條圖、折線圖、圓形圖等等。'
            },
            {
                headline: '把簡報分享成網頁。',
                subtext: '用免費帳號發布。'
            },
            {
                headline: '像 Blender 一樣的進階 3D 打光。',
                subtext: '點光、平行光、聚光和面光。'
            },
            {
                headline: '用 Git 管理你的簡報。',
                subtext: '簡報就是一個 MD 檔和一個 JSON 檔。'
            },
            {
                headline: '專注於內容，不受干擾。',
                subtext: '在 Obsidian 編輯，到 MarkdownPoint 編排。'
            },
            {
                headline: '進階主題支援。',
                subtext: '自己製作，或瀏覽線上藝廊。'
            },
            {
                headline: '內建剛體物理。',
                subtext: '讓你的 3D 場景活起來。'
            },
            {
                headline: '進階形狀運算。',
                subtext: '聯集、減去、交集或排除形狀。'
            },
            {
                headline: '支援程式碼、LaTeX 和 Mermaid。',
                subtext: 'Markdown 編輯器該有的都有。'
            },
            {
                headline: '個人和商業用途都免費。',
                subtext: '提供 Mac 和 Windows 版。'
            }
        ]
    }
};
