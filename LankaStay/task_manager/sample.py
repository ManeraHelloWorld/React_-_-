from models.task import Category, Task


study = Category(name="Учёба", color="purple")
work = Category(name="Работа", color="blue")
home = Category(name="Дом", color="orange")
personal = Category(name="Личное", color="green")

examples = [
    Task(title="Подготовить презентацию проекта", category=study,
         description="Собрать скриншоты и описать основные функции приложения."),
    Task(title="Обсудить макет с командой", category=work,
         description="Проверить главную страницу и мобильную версию."),
    Task(title="Купить продукты на неделю", category=home,
         description="Овощи, фрукты, молоко, хлеб и кофе."),
    Task(title="Записаться на тренировку", category=personal,
         description="Выбрать удобное время на выходных.", is_completed=True),
    Task(title="Повторить основы TypeScript", category=study,
         description="Разобрать разницу между типом и интерфейсом."),
    Task(title="Полить растения", category=home,
         description="Проверить землю в горшках на балконе.", is_completed=True),
    Task(title="Составить план на неделю", category=work,
         description="Записать даты встреч и распределить задачи."),
    Task(title="Вернуть книги в библиотеку", category=personal,
         description="Продлить срок для учебника по английскому.", is_completed=True),
]
