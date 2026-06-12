/* =========================
   ХРАНИЛИЩЕ ДАННЫХ
========================= */

let books =
    JSON.parse(
        localStorage.getItem("books")
    ) || [];

let dailyGoal =
    Number(
        localStorage.getItem("dailyGoal")
    ) || 50;

let weeklyGoal =
    Number(
        localStorage.getItem("weeklyGoal")
    ) || 350;

let readingHistory =
    JSON.parse(
        localStorage.getItem("readingHistory")
    ) || [];

let achievements =
    JSON.parse(
        localStorage.getItem("achievements")
    ) || [];

/* =========================
   ЦИТАТЫ
========================= */

const quotes = [

    "Книга — это мечта, которую держат в руках.",

    "Чтение — лучший способ ежедневно узнавать что-то новое.",

    "Каждая прочитанная книга делает человека немного сильнее.",

    "Хорошая книга способна изменить взгляд на мир.",

    "Чтение развивает воображение лучше любых технологий.",

    "Сегодняшние страницы становятся завтрашними знаниями.",

    "Книга открывает двери туда, куда невозможно попасть иначе.",

    "Тот, кто читает, проживает тысячи жизней.",

    "Регулярное чтение помогает мыслить шире и глубже.",

    "Большие результаты начинаются с нескольких прочитанных страниц."

];

/* =========================
   СОХРАНЕНИЕ
========================= */

function saveBooks() {

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

}

function saveGoals() {

    localStorage.setItem(
        "dailyGoal",
        dailyGoal
    );

    localStorage.setItem(
        "weeklyGoal",
        weeklyGoal
    );

}

function saveHistory() {

    localStorage.setItem(
        "readingHistory",
        JSON.stringify(readingHistory)
    );

}

function saveAchievements() {

    localStorage.setItem(
        "achievements",
        JSON.stringify(achievements)
    );

}