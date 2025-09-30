// TODO: Implement the addTask function
function addTask() {
    // 1. Get the input value from the text box
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    const taskList = document.getElementById('taskList');

    // 2. Validate the input (not empty)
    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    // 3. Create a new list item (li) with task text
    const listItem = document.createElement('li');
    
    // Створення елемента для тексту, щоб його можна було стилізувати окремо
    const taskTextSpan = document.createElement('span');
    taskTextSpan.textContent = taskText;

    // Додаємо текст завдання до li
    listItem.appendChild(taskTextSpan);

    // 4. Add complete and remove buttons to each task
    
    // Створення кнопки Complete (для позначення як виконаного)
    const completeButton = document.createElement('button');
    completeButton.textContent = '✓'; // Або 'Complete'
    
    // Додаємо обробник подій для перемикання статусу completed
    completeButton.addEventListener('click', () => {
        // Перемикає клас 'completed' на елементі з текстом завдання
        taskTextSpan.classList.toggle('completed'); 
    });

    // Створення кнопки Remove (для видалення)
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.classList.add('remove-btn'); // Використовуємо клас з styles.css

    // Додаємо обробник подій для видалення елемента списку
    removeButton.addEventListener('click', () => {
        taskList.removeChild(listItem);
    });

    // Додаємо кнопки до li
    listItem.appendChild(completeButton);
    listItem.appendChild(removeButton);

    // 5. Add the new item to the task list (ul)
    taskList.appendChild(listItem);

    // 6. Clear the input field
    taskInput.value = '';
}