import { Injectable } from "@angular/core";
// import { Itodo, ItodosRes } from "../model/todo";
import { Observable, ObservableInput, of, Subject } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { Itodo, ItodosRes } from "../module/todo";

@Injectable({
  providedIn: "root"
})

export class Todoservice {

  todoArr: Array<Itodo> = [
    {
    todoItem: 'Learn HTML',
    todoId: 't1'
  },
  {
    todoItem: 'Practice CSS Flexbox',
    todoId: 't2'
  },
  {
    todoItem: 'Complete JavaScript Array Tasks',
    todoId: 't3'
  },
  {
    todoItem: 'Build Angular CRUD Project',
    todoId: 't4'
  },
  {
    todoItem: 'Revise TypeScript',
    todoId: 't5'
  },
  ];

  editTodoSub$: Subject<Itodo> = new Subject<Itodo>();

constructor(private _http: HttpClient) {}

  fetchTodos(): Observable<Itodo[]> {
    return of(this.todoArr);
  }

  addTodo(todo: Itodo): Observable<ItodosRes> {
    this.todoArr.push(todo);

    let data: ItodosRes = {
      msg: `New todo item with id ${todo.todoId} is created successfully`,
      data: todo
    };

    return of(data);
  }

removeTodo(todoId: string): Observable<ItodosRes> {
  this.todoArr = this.todoArr.filter(todo => todo.todoId !== todoId);

  return of({
    msg: `Todo item with id ${todoId} deleted successfully`,
    data: null as any
  });
}

  updateTodo(updateTodo:Itodo):Observable<ItodosRes>{
    let GET_INDEX=this.todoArr.findIndex(t=>t.todoId===updateTodo.todoId)
    this.todoArr[GET_INDEX]=updateTodo
    
    return of ({
      msg: `The todo item with id ${updateTodo.todoId} is updated successfully !!!`,
      data:updateTodo
     })

  }
} 