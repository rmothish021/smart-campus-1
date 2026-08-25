/* =========================================================
   SMART CAMPUS & SUSTAINABILITY DASHBOARD
   Main JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       MOBILE SIDEBAR
       ========================= */

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");

    if (menuBtn && sidebar) {

        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

    }


    /* Close sidebar when clicking outside */

    document.addEventListener("click", function (event) {

        if (
            sidebar &&
            menuBtn &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });


    /* =========================
       DARK / LIGHT MODE
       ========================= */

    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {

        const savedTheme = localStorage.getItem("smartCampusTheme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
            updateThemeIcon();
        }

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const isDark =
                document.body.classList.contains("dark-mode");

            localStorage.setItem(
                "smartCampusTheme",
                isDark ? "dark" : "light"
            );

            updateThemeIcon();

            showToast(
                isDark
                    ? "Dark mode enabled"
                    : "Light mode enabled"
            );

        });

    }


    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        if (!icon) return;

        if (document.body.classList.contains("dark-mode")) {

            icon.className = "fa-solid fa-sun";

        } else {

            icon.className = "fa-solid fa-moon";

        }

    }


    /* =========================
       ANIMATED COUNTERS
       ========================= */

    const counters = document.querySelectorAll(
        "[data-counter]"
    );

    counters.forEach(function (counter) {

        const target =
            parseFloat(counter.dataset.counter);

        if (isNaN(target)) return;

        animateCounter(counter, target);

    });


    function animateCounter(element, target) {

        let current = 0;

        const duration = 1500;

        const steps = 60;

        const increment = target / steps;

        const intervalTime = duration / steps;

        const timer = setInterval(function () {

            current += increment;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            if (Number.isInteger(target)) {

                element.textContent =
                    Math.round(current);

            } else {

                element.textContent =
                    current.toFixed(1);

            }

        }, intervalTime);

    }


    /* =========================
       PROGRESS BAR ANIMATION
       ========================= */

    const progressBars =
        document.querySelectorAll(".progress-bar");

    progressBars.forEach(function (bar) {

        const width = bar.dataset.width ||
                      bar.getAttribute("data-progress");

        if (!width) return;

        bar.style.width = "0%";

        setTimeout(function () {

            bar.style.width = width + "%";

        }, 300);

    });


    /* =========================
       SEARCH
       ========================= */

    const searchInput =
        document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                const searchText =
                    searchInput.value.toLowerCase().trim();

                const cards =
                    document.querySelectorAll(
                        ".stat-card, .goal-card, .resource-card, .report-card"
                    );

                cards.forEach(function (card) {

                    const text =
                        card.textContent.toLowerCase();

                    if (
                        searchText === "" ||
                        text.includes(searchText)
                    ) {

                        card.style.display = "";

                    } else {

                        card.style.display = "none";

                    }

                });

            }
        );

    }


    /* =========================
       CONTACT FORM
       ========================= */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const name =
                    document.getElementById("name");

                const email =
                    document.getElementById("email");

                const department =
                    document.getElementById("department");

                const subject =
                    document.getElementById("subject");

                const message =
                    document.getElementById("message");


                /* Basic validation */

                if (
                    !name ||
                    !email ||
                    !department ||
                    !subject ||
                    !message
                ) {
                    return;
                }


                if (
                    name.value.trim() === "" ||
                    email.value.trim() === "" ||
                    department.value === "" ||
                    subject.value.trim() === "" ||
                    message.value.trim() === ""
                ) {

                    showToast(
                        "Please fill in all fields"
                    );

                    return;

                }


                /* Email validation */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(email.value)) {

                    showToast(
                        "Please enter a valid email address"
                    );

                    email.focus();

                    return;

                }


                /* Success */

                showToast(
                    "Message sent successfully!"
                );

                contactForm.reset();

            }
        );

    }


    /* =========================
       TOAST NOTIFICATION
       ========================= */

    window.showToast = function (message) {

        const toast =
            document.getElementById("toast");

        if (!toast) {

            alert(message);

            return;

        }

        const toastText =
            toast.querySelector("p");

        if (toastText) {

            toastText.textContent = message;

        }

        toast.classList.add("show");

        setTimeout(function () {

            toast.classList.remove("show");

        }, 3000);

    };


    /* =========================
       REPORT BUTTONS
       ========================= */

    const reportButtons =
        document.querySelectorAll(".report-btn");

    reportButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            showToast(
                "Report preview opened successfully"
            );

        });

    });


    /* =========================
       DASHBOARD CARD INTERACTION
       ========================= */

    const cards =
        document.querySelectorAll(
            ".stat-card, .goal-card, .resource-card"
        );

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.cursor = "pointer";

        });

    });


    /* =========================
       CURRENT DATE & TIME
       ========================= */

    const dateElements =
        document.querySelectorAll(
            "#currentDate, #currentTime"
        );

    if (dateElements.length > 0) {

        updateDateTime();

        setInterval(
            updateDateTime,
            1000
        );

    }


    function updateDateTime() {

        const now = new Date();

        const dateElement =
            document.getElementById("currentDate");

        const timeElement =
            document.getElementById("currentTime");


        if (dateElement) {

            dateElement.textContent =
                now.toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );

        }


        if (timeElement) {

            timeElement.textContent =
                now.toLocaleTimeString(
                    "en-IN",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit"
                    }
                );

        }

    }


    /* =========================
       SIMPLE BAR CHARTS
       ========================= */

    createSimpleCharts();


    function createSimpleCharts() {

        const canvases =
            document.querySelectorAll(
                "canvas[data-chart]"
            );

        canvases.forEach(function (canvas) {

            drawChart(canvas);

        });

    }


    function drawChart(canvas) {

        const ctx =
            canvas.getContext("2d");

        if (!ctx) return;


        const rect =
            canvas.getBoundingClientRect();

        const width =
            rect.width || 500;

        const height =
            rect.height || 250;


        canvas.width = width * 2;
        canvas.height = height * 2;

        ctx.scale(2, 2);


        const chartWidth = width;
        const chartHeight = height;


        /* Sample data */

        const data = [
            45,
            60,
            52,
            72,
            65,
            82,
            70
        ];


        const max =
            Math.max(...data);


        const padding = 35;


        /* Background */

        ctx.clearRect(
            0,
            0,
            chartWidth,
            chartHeight
        );


        /* Grid */

        ctx.strokeStyle = "#e5ebe7";

        ctx.lineWidth = 1;


        for (
            let i = 0;
            i <= 4;
            i++
        ) {

            const y =
                padding +
                ((chartHeight - padding * 2) / 4) * i;

            ctx.beginPath();

            ctx.moveTo(
                padding,
                y
            );

            ctx.lineTo(
                chartWidth - padding,
                y
            );

            ctx.stroke();

        }


        /* Chart line */

        ctx.beginPath();

        data.forEach(function (value, index) {

            const x =
                padding +
                (index *
                    (chartWidth - padding * 2)) /
                (data.length - 1);

            const y =
                chartHeight -
                padding -
                (value / max) *
                    (chartHeight - padding * 2);


            if (index === 0) {

                ctx.moveTo(x, y);

            } else {

                ctx.lineTo(x, y);

            }

        });


        ctx.strokeStyle = "#16a34a";

        ctx.lineWidth = 3;

        ctx.stroke();


        /* Data points */

        data.forEach(function (value, index) {

            const x =
                padding +
                (index *
                    (chartWidth - padding * 2)) /
                (data.length - 1);

            const y =
                chartHeight -
                padding -
                (value / max) *
                    (chartHeight - padding * 2);


            ctx.beginPath();

            ctx.arc(
                x,
                y,
                4,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#16a34a";

            ctx.fill();

        });


        /* Labels */

        const labels = [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ];


        ctx.fillStyle = "#718078";

        ctx.font = "10px Inter, sans-serif";

        ctx.textAlign = "center";


        labels.forEach(function (label, index) {

            const x =
                padding +
                (index *
                    (chartWidth - padding * 2)) /
                (labels.length - 1);

            ctx.fillText(
                label,
                x,
                chartHeight - 10
            );

        });

    }


    /* =========================
       BUTTON ANIMATION
       ========================= */

    const buttons =
        document.querySelectorAll(".btn");

    buttons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                button.style.transform =
                    "scale(0.97)";

                setTimeout(function () {

                    button.style.transform =
                        "";

                }, 120);

            }
        );

    });


    /* =========================
       ACTIVE NAVIGATION
       ========================= */

    const navLinks =
        document.querySelectorAll(".nav-link");

    const currentPage =
        window.location.pathname
            .split("/")
            .pop();


    navLinks.forEach(function (link) {

        const linkPage =
            link.getAttribute("href");

        if (
            linkPage === currentPage ||
            (
                currentPage === "" &&
                linkPage === "index.html"
            )
        ) {

            navLinks.forEach(function (item) {

                item.classList.remove("active");

            });

            link.classList.add("active");

        }

    });


    /* =========================
       CONSOLE MESSAGE
       ========================= */

    console.log(
        "🌱 Smart Campus Dashboard loaded successfully!"
    );

});