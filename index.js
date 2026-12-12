const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const template = document.getElementById("to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");

const STORAGE_KEY = "tasks";
const items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

function loadTasks() {
	const storedItems = localStorage.getItem(STORAGE_KEY);
	if (storedItems === null){
		return items;
	}
	return JSON.parse(storedItems);
}

function createItem(item) {
	const clone = itemTemplate.cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	deleteButton.addEventListener("click", () => {
		clone.remove();
		saveTasks(getTasksFromDOM());
	});
	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent.trim();
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		saveTasks(getTasksFromDOM());
	});
	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});
	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");

		const editedText = textElement.textContent.trim();
		if (!editedText) {
			textElement.textContent = item;
			return;
		}

		textElement.textContent = editedText;
		saveTasks(getTasksFromDOM());
	});

	textElement.textContent = item;
	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
	const tasks = [];
	itemsNamesElements.forEach(item => {
		tasks.push(item.textContent);
	});
	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

loadTasks().forEach(item => {
	listElement.append(createItem(item));
});
formElement.addEventListener("submit", (event) => {
	event.preventDefault();
	const taskText = inputElement.value.trim();
	if (!taskText) {
		return;
	}
	listElement.prepend(createItem(taskText));
	saveTasks(getTasksFromDOM());
	inputElement.value = "";
});