///////////////////////* navBar section */////////////////////////////


let navLinks = document.querySelectorAll(".nav-links a");
let sections = document.querySelectorAll("section");
let menuBtn = document.getElementById("menu-toggle");
let menuNavLinks = document.querySelector(".nav-links");

for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function (e) {
        activeLink(e.target);
    });
}

function activeLink(clicked) {
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");
    }
    clicked.classList.add("active");
}

if (navLinks[0]) {
    activeLink(navLinks[0]);
}

window.addEventListener("scroll", function () {
    activeScroll();
});

function activeScroll() {
    let currentSectionId = "";

    for (let i = 0; i < sections.length; i++) {
        let sectionTop = sections[i].offsetTop;
        let sectionHeight = sections[i].clientHeight;

        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            currentSectionId = sections[i].getAttribute("id");
        }
    }

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");

        if (navLinks[i].getAttribute("href") === "#" + currentSectionId) {
            navLinks[i].classList.add("active");
        }
    }
}

menuBtn.addEventListener("click", function () {
    menuNavLinks.classList.toggle("show");
});


///////* dark mode *//////////



let html = document.querySelector("html");
let themeBtn = document.getElementById("theme-toggle-button");

if (localStorage.getItem("mode") != "dark") {
    html.classList.remove("dark");
}
themeBtn.addEventListener("click", function () {
    html.classList.toggle("dark");
    if (html.classList.contains("dark")) {
        localStorage.setItem("mode", "dark");
    } else {
        localStorage.setItem("mode", "light");
    }
});



///////////////////////* sideBar section *////////////////////////////



///////// open & close sideBar

let settingIcon = document.getElementById("settings-toggle");
let sideBar = document.getElementById("settings-sidebar");
let closeBtn = document.getElementById("close-settings");

function updateIconPosition() {
    let sideBarWidth = sideBar.offsetWidth;
    let isOpen = !sideBar.classList.contains("translate-x-full");
    settingIcon.style.right = isOpen ? `${sideBarWidth}px` : "0px";
}

settingIcon.addEventListener("click", function () {
    sideBar.classList.remove("translate-x-full");
    updateIconPosition();
});

closeBtn.addEventListener("click", function () {
    sideBar.classList.add("translate-x-full");
    updateIconPosition();
});


window.addEventListener("resize", updateIconPosition);



////////// change fonts

let fonts = document.querySelectorAll(".font-option");

if (localStorage.getItem("font") != null) {
    let fontClassName = localStorage.getItem("font");
    document.body.classList.add(fontClassName);
    for (let i = 0; i < fonts.length; i++) {
        let fontName = "font-" + fonts[i].getAttribute("data-font");
        if (fontName === fontClassName) {
            fonts[i].classList.add("active");
        }
    }
}

for (let i = 0; i < fonts.length; i++) {
    fonts[i].addEventListener("click", function () {
        let fontName = this.getAttribute("data-font");
        let fontClassName = "font-" + fontName;
        document.body.classList.remove(
            "font-tajawal",
            "font-cairo",
            "font-alexandria",
        );
        document.body.classList.add(fontClassName);
        localStorage.setItem("font", fontClassName);

        for (let x = 0; x < fonts.length; x++) {
            fonts[x].classList.remove("active");
        }
        this.classList.add("active");
    });
}



//////// coloring theme

let themeColors = [
    {
        name: "purble",
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#a855f7",
    },
    {
        name: "orange",
        primary: "#f97316",
        secondary: "#ea580c",
        accent: "#fb923c",
    },
    {
        name: "green",
        primary: "#10b981",
        secondary: "#059669",
        accent: "#34d399",
    },
    {
        name: "blue",
        primary: "#06b6d4",
        secondary: "#0891b2",
        accent: "#22d3ee",
    },
    {
        name: "pink",
        primary: "#ec4899",
        secondary: "#db2777",
        accent: "#f472b6"
    },
    {
        name: "red",
        primary: "#ef4444",
        secondary: "#dc2626",
        accent: "#f87171"
    },
];

let root = document.documentElement
let activeBtn = null
let buttons = [];


function applyThemeColor(index) {

    root.style.setProperty("--color-primary", themeColors[index].primary)
    root.style.setProperty("--color-secondary", themeColors[index].secondary)
    root.style.setProperty("--color-accent", themeColors[index].accent)

    localStorage.setItem("themeColor", index)

    if (activeBtn)
        activeBtn.classList.remove("active-theme")
    activeBtn = buttons[index]
    activeBtn.classList.add("active-theme")
}



for (let i = 0; i < themeColors.length; i++) {
    let button = document.createElement("button")
    buttons.push(button);
    button.style.cssText = `
    width: 90%;
    aspect-ratio: 1;
    border-radius: 50px;
    background-color : ${themeColors[i].primary};
    `
    document.getElementById("theme-colors-grid").append(button)

    button.addEventListener("mouseenter", function () {
        button.style.transform = "scale(1.1)";
        button.style.transition = "all .2s";
        button.style.border = `2px solid ${themeColors[i].primary}`
    })

    button.addEventListener("mouseleave", function () {
        button.style.transform = "scale(1)";
        button.style.transition = "all .2s"
        button.style.border = `2px solid transparent`
    })

    button.addEventListener("click", function () {
        applyThemeColor(i)
    })


}

if (localStorage.getItem("themeColor") != null) {
    let savedTheme = localStorage.getItem("themeColor")
    applyThemeColor(savedTheme)
}


/////////// reset setting


let resetBtn = document.getElementById("reset-settings")

resetBtn.addEventListener("click", function () {
    applyThemeColor(0)

    document.body.classList.remove(
        "font-tajawal",
        "font-cairo",
        "font-alexandria",)
    document.body.classList.add("font-tajawal")

    for (let i = 0; i < fonts.length; i++) {
        fonts[i].classList.remove("active");
        fonts[i].setAttribute("aria-checked", "false");
        if (fonts[i].getAttribute("data-font") === "tajawal") {
            fonts[i].classList.add("active");
            fonts[i].setAttribute("aria-checked", "true");
        }
    }

})



////////////////////*    scroll to top icon    *//////////////////////////



let topScrollBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topScrollBtn.classList.remove("opacity-0", "invisible");
    topScrollBtn.classList.add("opacity-100", "visible");
  } else {
    topScrollBtn.classList.remove("opacity-100", "visible");
    topScrollBtn.classList.add("opacity-0", "invisible");
  }
});

topScrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});



///////////////////////*   contact section  *////////////////////////////


/////////////// validation


let sendBtn = document.getElementById("send-btn");
let fullName = document.getElementById("full-name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let projectDetails = document.getElementById("project-details");



function validation(element) {
    let text = element.value.trim()

    let regex = {
        "full-name": /^[A-Za-z\u0600-\u06FF]{2,15}(\s[A-Za-z\u0600-\u06FF]{2,15})+$/,
        "phone": /^01[0125][0-9]{8}$/,
        "email": /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "project-details": /^[\w\W]{20,150}$/
    }
    if (element.id === "phone" && text === "") {
        element.nextElementSibling.classList.add("hidden")
        return true
    }

    if (regex[element.id].test(text)) {
        element.nextElementSibling.classList.add("hidden")
        return true
    } else {
        element.nextElementSibling.classList.remove("hidden")
        return false
    }
}

sendBtn.addEventListener("click", function (e) {
    e.preventDefault()

    if (validation(fullName) & validation(email) & validation(projectDetails) & validation(phone)) {

        Swal.fire({
            title: "تم إرسال رسالتك بنجاح!",
            text: "شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.",
            icon: "success",
            timer: 4000,
            confirmButtonText: "حسناً",
            theme: 'dark',

        });

        clearForm()
    }
})




function clearForm() {
    fullName.value = ""
    email.value = ""
    phone.value = ""
    projectDetails.value = ""

    let selectedTexts = document.querySelectorAll(".selected-text")
    for (let i = 0; i < selectedTexts.length; i++) {
        if (i === 0) {
            selectedTexts[i].textContent = "اختر نوع المشروع"
        } else {
            selectedTexts[i].textContent = "اختر الميزانية"
        }
        selectedTexts[i].classList.add("text-slate-500", "dark:text-slate-400")
    }

}


////////////////// select option in form

let customSelects = document.querySelectorAll(".custom-select");

for (let i = 0; i < customSelects.length; i++) {
    customSelects[i].addEventListener("click", function () {
        let options = this.nextElementSibling;
        options.classList.toggle("hidden");

        let icon = this.querySelector("i");
        icon.classList.toggle("rotate-180");
    });
}

document.addEventListener("click", function (e) {
    for (let i = 0; i < customSelects.length; i++) {
        if (!customSelects[i].contains(e.target)) {
            customSelects[i].nextElementSibling.classList.add("hidden");
            customSelects[i].querySelector("i").classList.remove("rotate-180");
        }
    }
});

let customOptions = document.querySelectorAll(".custom-option");

for (let i = 0; i < customOptions.length; i++) {
    customOptions[i].addEventListener("click", function () {
        let value = this.getAttribute("data-value");
        let wrapper = this.closest(".custom-select-wrapper");
        let select = wrapper.querySelector(".custom-select");
        let selectedText = select.querySelector(".selected-text");

        selectedText.textContent = value;
        selectedText.classList.remove("text-slate-500", "dark:text-slate-400");

        wrapper.querySelector(".custom-options").classList.add("hidden");
        select.querySelector("i").classList.remove("rotate-180");
    });
}



//////////////////* projects section filter *//////////////////



function initPortfolioFilter() {
  let filterButtons = document.querySelectorAll(".portfolio-filter");
  let portfolioItems = document.querySelectorAll(".portfolio-item");
  let filterValue, itemCategory;

  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
        filterButtons[j].setAttribute("aria-pressed", "false");
        filterButtons[j].classList.remove(
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
        );
        filterButtons[j].classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
        );
      }

      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");
      this.classList.add(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
      this.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
      );

      filterValue = this.getAttribute("data-filter");

      for (let j = 0; j < portfolioItems.length; j++) {
        itemCategory = portfolioItems[j].getAttribute("data-category");

        if (filterValue === "all" || filterValue === itemCategory) {
          portfolioItems[j].style.display = "";
        } else {
          portfolioItems[j].style.display = "none";
        }
      }
    });
  }
}
initPortfolioFilter();



///////////////////*  reviews section Carousel  *///////////////////////



let carousel = document.getElementById("testimonials-carousel");
let cards = document.querySelectorAll(".testimonial-card");
let indicators = document.querySelectorAll(".carousel-indicator");
let nextBtn = document.getElementById("next-testimonial");
let prevBtn = document.getElementById("prev-testimonial");

let currentIndex = 0;

function getVisibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
}

function getMaxIndex() {
    return cards.length - getVisibleCount();
}


function slider(step) {
    currentIndex += step;
    if (currentIndex > getMaxIndex()) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = getMaxIndex();
    }
    updateCarousel();
}

function updateCarousel() {
    let cardWidth = cards[0].offsetWidth;
    carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

    for (let i = 0; i < indicators.length; i++) {
        let isActive = i === currentIndex;
        indicators[i].classList.toggle("bg-accent", isActive);
        indicators[i].classList.toggle("w-6", isActive);
        indicators[i].classList.toggle("bg-slate-400", !isActive);
        indicators[i].classList.toggle("dark:bg-slate-600", !isActive);
        indicators[i].setAttribute("aria-selected", isActive);
    }
}

nextBtn.addEventListener("click", function() {
    slider(1) 
});

prevBtn.addEventListener("click", function() {
    slider(-1) 
});

for (let i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener("click", function() {
        currentIndex = Math.min(i, getMaxIndex());
        updateCarousel();
    });
}

window.addEventListener("resize", function() {
    currentIndex = Math.min(currentIndex, getMaxIndex());
    updateCarousel();
});

updateCarousel();


