import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, Todo } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  newTodoTitle = '';
  newTodoDescription = '';

  constructor(private todoService: TodoService) {}

  get totalTasks(): number {
    return this.todos.length;
  }

  get completedTasks(): number {
    return this.todos.filter(t => t.completed).length;
  }

  get pendingTasks(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (data) => this.todos = data,
      error: (err) => console.error('Error loading todos', err)
    });
  }

  addTodo(): void {
    if (!this.newTodoTitle.trim()) return;
    this.todoService.createTodo({
      title: this.newTodoTitle.trim(),
      description: this.newTodoDescription.trim() || undefined
    }).subscribe({
      next: (todo) => {
        this.todos.push(todo);
        this.newTodoTitle = '';
        this.newTodoDescription = '';
      },
      error: (err) => console.error('Error creating todo', err)
    });
  }

  toggleComplete(todo: Todo): void {
    this.todoService.updateTodo(todo.id, { completed: !todo.completed }).subscribe({
      next: (updated) => {
        const index = this.todos.findIndex(t => t.id === todo.id);
        if (index !== -1) this.todos[index] = updated;
      },
      error: (err) => console.error('Error updating todo', err)
    });
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== id);
      },
      error: (err) => console.error('Error deleting todo', err)
    });
  }

  editTodo(todo: Todo): void {
    const newTitle = prompt('Edit title:', todo.title);
    if (newTitle !== null && newTitle.trim()) {
      this.todoService.updateTodo(todo.id, { title: newTitle.trim() }).subscribe({
        next: (updated) => {
          const index = this.todos.findIndex(t => t.id === todo.id);
          if (index !== -1) this.todos[index] = updated;
        },
        error: (err) => console.error('Error editing todo', err)
      });
    }
  }
}