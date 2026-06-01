import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Learn Angular', completed: false },
    { id: 2, title: 'Build a TODO app', completed: true },
    { id: 3, title: 'Deploy to production', completed: false }
  ];

  getTodos(): Todo[] {
    return this.todos;
  }
}
