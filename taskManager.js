"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Task {
    id;
    title;
    description;
    completed;
    constructor(id, title, description) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = false;
    }
}
class TaskManager {
    tasks = [];
    addTask(task) {
        this.tasks.push(task);
        console.log(`Task added: ${task.title}`);
    }
    getTaskById(id) {
        return this.tasks.find(task => task.id === id);
    }
    markTaskComplete(id) {
        const task = this.getTaskById(id);
        if (task) {
            task.completed = true;
            console.log(`Task marked as complete: ${task.title}`);
        }
        else {
            console.log(`Task with ID ${id} not found.`);
        }
    }
    listAllTasks() {
        console.log("\nAll Tasks:");
        this.tasks.forEach(task => {
            console.log(`ID: ${task.id} | Title: ${task.title} | Description: ${task.description} | Completed: ${task.completed}`);
        });
    }
}
const manager = new TaskManager();
const task1 = new Task(1, "Study TypeScript", "Learn classes and methods");
const task2 = new Task(2, "Do assignment", "Complete Task Manager application");
const task3 = new Task(3, "Submit work", "Submit before deadline");
const task4 = new Task(4, "Review code", "Check for bugs and improvements");
const task5 = new Task(5, "Plan next project", "Outline ideas for the next project");
manager.addTask(task1);
manager.addTask(task2);
manager.addTask(task3);
manager.addTask(task4);
manager.addTask(task5);
manager.listAllTasks();
manager.markTaskComplete(2);
manager.markTaskComplete(5);
manager.listAllTasks();
//# sourceMappingURL=taskManager.js.map