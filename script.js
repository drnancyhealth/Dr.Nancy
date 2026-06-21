
// GSAP animation code
document.addEventListener("DOMContentLoaded", () => {

  const tl = gsap.timeline({
    defaults: {
      ease: "power4.out"
    }
  });

  // Header من فوق الشاشة
  tl.from("header", {
    y: "-100%",
    duration: 1
  })

    // النص من خارج الشاشة يسار
    .from(".hero-content", {
      x: "100vw",
      opacity: 0,
      duration: 1.2
    }, "-=0.4")

    // الصورة من خارج الشاشة يمين
    .from(".hero-image", {
      x: "-100vw",
      opacity: 0,
      duration: 1.2
    }, "<");

});



// For active Link
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
  link.addEventListener("click", function () {

    // remove active from all
    links.forEach(l => l.classList.remove("active"));

    // add active to clicked
    this.classList.add("active");
  });
});

// Nav menu

const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('hidden');

  navMenu.classList.toggle('flex');
});

// About section
//   Timer
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll(".counter").forEach((counter) => {
  const target = Number(counter.dataset.target); //10

  const obj = { value: 0 };

  //Animation
  gsap.to(obj, {
    value: target,
    duration: 0.7,
    ease: "none",
    scrollTrigger: {
      trigger: counter,
      start: "top 85%",
      once: true,
    },
    onUpdate: () => {
      counter.textContent =
        Math.floor(obj.value).toLocaleString("ar-EG") + "+";
    },
  });
});


//Services Section
//cards

gsap.registerPlugin(ScrollTrigger);

gsap.set(".service-card", {
  opacity: 0,
  y: 120, // تحت جدًا
});

gsap.to(".service-card", {
  opacity: 1,
  y: 0,
  duration: 0.4,
  ease: "sine.out",
  scrollTrigger: {
    trigger: "#services",
    start: "top 104%",
    once: true
  },
});


// //when hover on cards
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      scale: 0.96,
      duration: 0.6,
      ease: "ease",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      scale: 1,
      duration: 0.6,
      ease: "ease",
    });
  });
});


/* Target Audience cards Animation*/
window.addEventListener("load", () => {

  gsap.utils.toArray(".card-item").forEach((card) => {

    gsap.from(card, {
      scrollTrigger: {
        trigger: card,          // بدل .cards
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      x: window.innerWidth > 768 ? 100 : 0,
      opacity: 0,
      scale: 0.97,
      duration: 0.8,
      ease: "power3.out"
    });

  });
});
// FAQs section
document.querySelectorAll(".bg-surface-container-lowest button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector(".arrow");

    const isOpen = content.classList.contains("open");

    if (isOpen) {
      // ❌ قفل
      gsap.to(content, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        paddingTop: 0,
        paddingBottom: 0,
        ease: "power2.inOut",
        onComplete: () => content.classList.remove("open"),
      });

      gsap.to(icon, {
        rotate: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      // ❌ اقفل أي مفتوح تاني (اختياري)
      document.querySelectorAll(".accordion-content.open").forEach((el) => {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => el.classList.remove("open"),
        });
      });

      document.querySelectorAll(".arrow").forEach((ic) => {
        gsap.to(ic, {
          rotate: 0,
          duration: 0.3,
        });
      });

      // ✅ فتح
      content.classList.add("open");


      gsap.fromTo(
        content,
        {
          height: 0,
          opacity: 0,
          paddingTop: 0,
          paddingBottom: 0,
        },
        {
          height: "auto",
          opacity: 1,
          paddingTop: 24,
          paddingBottom: 24,
          duration: 0.5,
          ease: "power2.out",
        }
      );

      gsap.to(icon, {
        rotate: 180,
        duration: 0.3,
        ease: "power2.out",
      });


    }
  });
});



// Testimonials section
document.addEventListener("DOMContentLoaded", () => {

  const testimonials = [
    { name: "أحمد س.", role: "والد طفل", text: "لقد تغيرت حياة ابني تماماً بعد ٤ أشهر من المتابعة." },
    { name: "والده عمر.", role: "والدة طفل", text: "اتمنى لحضرتك كل الخير والصحه والتوفيق ومجهودك وتعبك يساعد كل الاطفال زى عمر." },
    { name: "ياسين ف.", role: "ولي أمر", text: "خدمة الإرشاد الوالدي ساعدتني كثيراً." },
    { name: "محمد أ.", role: "ولي أمر", text: "تحسن ملحوظ في مهارات التواصل لدى طفلي." },
    { name: "سارة م.", role: "والدة طفل", text: "نتائج ممتازة وخطة علاجية واضحة." },
    { name: "ندى ر.", role: "والدة طفلة", text: "تعامل احترافي ومتابعة مستمرة." },
    { name: "خالد ح.", role: "ولي أمر", text: "أفضل تجربة علاجية مررنا بها." },
    { name: "ريم ن.", role: "والدة طفلة", text: "ابنتي أصبحت أكثر ثقة." },
    { name: "هبة ك.", role: "والدة طفل", text: "نتائج رائعة وخطة دقيقة." },
    { name: "نور أ.", role: "ولي أمر", text: "ننصح بها لكل أسرة." }
  ];

  const wrapper = document.querySelector(".swiper-wrapper");

  // 1️⃣ توليد الكروت ديناميكي
  testimonials.forEach(t => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";

    slide.innerHTML = `
      <div class="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant text-right">

        <div class="text-yellow-500 mb-3">★★★★★</div>

        <p class="italic text-on-surface-variant mb-6">
          "${t.text}"
        </p>

        <h4 class="font-bold text-primary">${t.name}</h4>
        <span class="text-xs text-on-surface-variant">${t.role}</span>

      </div>
    `;

    wrapper.appendChild(slide);
  });

  // 2️⃣ Swiper init
  new Swiper(".testimonialSwiper", {
    loop: true,
    rtl: true,
    autoHeight: false,

    autoplay: {
      delay: 2000,
      disableOnInteraction: false
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev"
    },

    spaceBetween: 24,

    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });

});