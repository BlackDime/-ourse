/* =====================================
   ЭЛЕМЕНТЫ ИНТЕРФЕЙСА
===================================== */

const bookForm =
    document.getElementById("bookForm");

const booksTable =
    document.getElementById("booksTable");

const filter =
    document.getElementById("filter");

const notification =
    document.getElementById("notification");

const quoteElement =
    document.getElementById("quote");

const achievementsElement =
    document.getElementById("achievements");

const modal =
    document.getElementById("progressModal");

const progressInput =
    document.getElementById("progressInput");

const statusSelect =
    document.getElementById("statusSelect");

const saveProgressBtn =
    document.getElementById("saveProgress");

const closeModalBtn =
    document.getElementById("closeModal");

/* =====================================
   ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
===================================== */

let currentBookIndex = null;

let chart = null;

/* =====================================
   УВЕДОМЛЕНИЯ
===================================== */

function showNotification(message) {

    notification.textContent = message;

    notification.classList.add("show");

    setTimeout(() => {

        notification.classList.remove("show");

    }, 3000);

}

/* =====================================
   ЦИТАТЫ
===================================== */

function showRandomQuote() {

    const randomIndex =
        Math.floor(
            Math.random() * quotes.length
        );

    quoteElement.textContent =
        quotes[randomIndex];

}

/* =====================================
   ДОБАВЛЕНИЕ КНИГ
===================================== */

bookForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const title =
            document
                .getElementById("title")
                .value
                .trim();

        const author =
            document
                .getElementById("author")
                .value
                .trim();

        const totalPages =
            Number(
                document
                    .getElementById("pages")
                    .value
            );

        if (
            !title ||
            !author ||
            totalPages <= 0
        ) {

            showNotification(
                "Введите корректные данные"
            );

            return;

        }

        const book = {

            id: Date.now(),

            title,

            author,

            totalPages,

            readPages: 0,

            status: "читаю",

            goal: dailyGoal,

            startDate:
                new Date()
                    .toISOString()
                    .split("T")[0]

        };

        books.push(book);

        saveBooks();

        renderBooks();

        updateStatistics();

        bookForm.reset();

        showNotification(
            "Книга успешно добавлена"
        );

    }
);

/* =====================================
   ОТОБРАЖЕНИЕ КНИГ
===================================== */

function renderBooks() {

    booksTable.innerHTML = "";

    let filteredBooks = books;

    if (filter.value !== "all") {

        filteredBooks =
            books.filter(
                book =>
                    book.status ===
                    filter.value
            );

    }

    if (
        filteredBooks.length === 0
    ) {

        booksTable.innerHTML = `
            <tr>
                <td colspan="5">
                    Книги отсутствуют
                </td>
            </tr>
        `;

        return;

    }

    filteredBooks.forEach(
        (book) => {

            const progress =
                Math.round(
                    (
                        book.readPages /
                        book.totalPages
                    ) * 100
                );

            let statusClass =
                "status-reading";

            if (
                book.status ===
                "закончил"
            ) {

                statusClass =
                    "status-finished";

            }

            if (
                book.status ===
                "отложил"
            ) {

                statusClass =
                    "status-paused";

            }

            booksTable.innerHTML += `
                <tr>

                    <td>
                        ${book.title}
                    </td>

                    <td>
                        ${book.author}
                    </td>

                    <td>
                        ${progress}%
                    </td>

                    <td>
                        <span class="${statusClass}">
                            ${book.status}
                        </span>
                    </td>

                    <td>

                        <button
                            onclick="openProgressModal(${book.id})">

                            Изменить

                        </button>

                    </td>

                </tr>
            `;

        }
    );

}

/* =====================================
   ФИЛЬТР
===================================== */

filter.addEventListener(
    "change",
    renderBooks
);
/* =====================================
   МОДАЛЬНОЕ ОКНО
===================================== */

function openProgressModal(bookId) {

    currentBookIndex =
        books.findIndex(
            book => book.id === bookId
        );

    if (currentBookIndex === -1) {
        return;
    }

    const currentBook =
        books[currentBookIndex];

    progressInput.value =
        currentBook.readPages;

    statusSelect.value =
        currentBook.status;

    modal.classList.add("active");

}

function closeModal() {

    modal.classList.remove("active");

    progressInput.value = "";

    currentBookIndex = null;

}

closeModalBtn.addEventListener(
    "click",
    closeModal
);

window.addEventListener(
    "click",
    function (event) {

        if (event.target === modal) {

            closeModal();

        }

    }
);

/* =====================================
   ОБНОВЛЕНИЕ ПРОГРЕССА
===================================== */

saveProgressBtn.addEventListener(
    "click",
    function () {

        if (
            currentBookIndex === null
        ) {
            return;
        }

        const book =
            books[currentBookIndex];

        const readPages =
            Number(
                progressInput.value
            );

        if (
            isNaN(readPages) ||
            readPages < 0
        ) {

            showNotification(
                "Введите корректное число страниц"
            );

            return;

        }

        if (
            readPages >
            book.totalPages
        ) {

            showNotification(
                "Количество страниц превышает объём книги"
            );

            return;

        }

        const previousPages =
            book.readPages;

        book.readPages =
            readPages;

        book.status =
            statusSelect.value;

        if (
            readPages ===
            book.totalPages
        ) {

            book.status =
                "закончил";

            showNotification(
                "Поздравляем! Книга завершена 🎉"
            );

        }

        const addedPages =
            readPages -
            previousPages;

        if (addedPages > 0) {

            addReadingHistory(
                addedPages
            );

        }

        saveBooks();

        renderBooks();

        updateStatistics();

        updateGoalProgress();

        checkAchievements();

        closeModal();

    }
);

/* =====================================
   ИСТОРИЯ ЧТЕНИЯ
===================================== */

function addReadingHistory(
    pages
) {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];

    const existingDay =
        readingHistory.find(
            item =>
                item.date === today
        );

    if (existingDay) {

        existingDay.pages += pages;

    } else {

        readingHistory.push({

            date: today,

            pages: pages

        });

    }

    saveHistory();

}

/* =====================================
   ПОДСЧЁТ СТРАНИЦ ЗА СЕГОДНЯ
===================================== */

function getTodayPages() {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];

    const record =
        readingHistory.find(
            item =>
                item.date === today
        );

    return record
        ? record.pages
        : 0;

}

/* =====================================
   ПОДСЧЁТ СТРАНИЦ ЗА НЕДЕЛЮ
===================================== */

function getWeeklyPages() {

    const today =
        new Date();

    let pages = 0;

    readingHistory.forEach(
        item => {

            const itemDate =
                new Date(item.date);

            const diffDays =
                Math.floor(
                    (
                        today -
                        itemDate
                    ) /
                    86400000
                );

            if (
                diffDays <= 7
            ) {

                pages += item.pages;

            }

        }
    );

    return pages;

}
/* =====================================
   ЦЕЛИ ЧТЕНИЯ
===================================== */

const dailyGoalInput =
    document.getElementById(
        "dailyGoalInput"
    );

const weeklyGoalInput =
    document.getElementById(
        "weeklyGoalInput"
    );

const saveGoalsButton =
    document.getElementById(
        "saveGoals"
    );

const dailyGoalBar =
    document.getElementById(
        "dailyGoalBar"
    );

saveGoalsButton.addEventListener(
    "click",
    function () {

        const daily =
            Number(
                dailyGoalInput.value
            );

        const weekly =
            Number(
                weeklyGoalInput.value
            );

        if (
            daily <= 0 ||
            weekly <= 0
        ) {

            showNotification(
                "Введите корректные цели"
            );

            return;

        }

        dailyGoal = daily;
        weeklyGoal = weekly;

        saveGoals();

        updateGoalProgress();

        showNotification(
            "Цели сохранены"
        );

    }
);

function updateGoalProgress() {

    const todayPages =
        getTodayPages();

    const percent =
        Math.min(
            100,
            Math.round(
                (
                    todayPages /
                    dailyGoal
                ) * 100
            )
        );

    dailyGoalBar.style.width =
        percent + "%";

    if (
        percent >= 100
    ) {

        showNotification(
            "Дневная цель выполнена 🎯"
        );

    }

}

/* =====================================
   ДОСТИЖЕНИЯ
===================================== */

function addAchievement(
    title
) {

    if (
        achievements.includes(title)
    ) {
        return;
    }

    achievements.push(title);

    saveAchievements();

    renderAchievements();

    showNotification(
        "Новое достижение: " +
        title
    );

}

function checkAchievements() {

    const completedBooks =
        books.filter(
            book =>
                book.status ===
                "закончил"
        ).length;

    const totalPages =
        books.reduce(
            (
                sum,
                book
            ) =>
                sum +
                book.readPages,
            0
        );

    if (
        completedBooks >= 1
    ) {

        addAchievement(
            "📖 Первая завершённая книга"
        );

    }

    if (
        completedBooks >= 5
    ) {

        addAchievement(
            "🏆 Пять завершённых книг"
        );

    }

    if (
        totalPages >= 1000
    ) {

        addAchievement(
            "🔥 1000 прочитанных страниц"
        );

    }

    if (
        getWeeklyPages() >=
        weeklyGoal
    ) {

        addAchievement(
            "🎯 Выполнена недельная цель"
        );

    }

}

function renderAchievements() {

    achievementsElement.innerHTML =
        "";

    if (
        achievements.length === 0
    ) {

        achievementsElement.innerHTML =
            `
            <div class="achievement">
                Пока достижений нет
            </div>
            `;

        return;

    }

    achievements.forEach(
        achievement => {

            achievementsElement.innerHTML +=
                `
                <div class="achievement">
                    ${achievement}
                </div>
                `;

        }
    );

}

/* =====================================
   СТАТИСТИКА
===================================== */

function updateStatistics() {

    const completedBooks =
        books.filter(
            book =>
                book.status ===
                "закончил"
        ).length;

    document.getElementById(
        "completedBooks"
    ).textContent =
        completedBooks;

    const totalPages =
        books.reduce(
            (
                sum,
                book
            ) =>
                sum +
                book.readPages,
            0
        );

    document.getElementById(
        "totalPages"
    ).textContent =
        totalPages;

    calculateReadingSpeed();

    drawChart();

}

function calculateReadingSpeed() {

    if (
        books.length === 0
    ) {

        document.getElementById(
            "readingSpeed"
        ).textContent = 0;

        return;

    }

    const firstBookDate =
        books[0].startDate;

    const startDate =
        new Date(
            firstBookDate
        );

    const today =
        new Date();

    const days =
        Math.max(
            1,
            Math.floor(
                (
                    today -
                    startDate
                ) /
                86400000
            )
        );

    const totalPages =
        books.reduce(
            (
                sum,
                book
            ) =>
                sum +
                book.readPages,
            0
        );

    const speed =
        Math.round(
            totalPages / days
        );

    document.getElementById(
        "readingSpeed"
    ).textContent =
        speed;

}

/* =====================================
   ГРАФИК
===================================== */

function drawChart() {

    const canvas =
        document.getElementById(
            "statsChart"
        );

    const labels =
        books.map(
            book =>
                book.title
        );

    const data =
        books.map(
            book =>
                book.readPages
        );

    if (chart) {

        chart.destroy();

    }

    chart = new Chart(
        canvas,
        {

            type: "bar",

            data: {

                labels: labels,

                datasets: [

                    {

                        label:
                            "Прочитано страниц",

                        data: data,

                        borderWidth: 1

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio:
                    false,

                scales: {

                    y: {

                        beginAtZero:
                            true

                    }

                }

            }

        }
    );

}

/* =====================================
   ЗАГРУЗКА ЦЕЛЕЙ
===================================== */

function loadGoals() {

    dailyGoalInput.value =
        dailyGoal;

    weeklyGoalInput.value =
        weeklyGoal;

}

/* =====================================
   ЗАПУСК ПРИЛОЖЕНИЯ
===================================== */

function init() {

    loadGoals();

    renderBooks();

    renderAchievements();

    updateStatistics();

    updateGoalProgress();

    checkAchievements();

    showRandomQuote();

}

init();