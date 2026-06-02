import { Component, OnInit } from '@angular/core';
// import { Itodo } from 'src/app/model/todo';
import { Todoservice } from 'src/app/service/todo.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { MatDialog } from '@angular/material/dialog';
import { Itodo } from 'src/app/module/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {

  todosArr: Array<Itodo> = [];

  constructor(
    private _todoService: Todoservice,
    private _snackBar: MatSnackBar,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.fetchAllTodos();
  }

  fetchAllTodos() {
    this._todoService.fetchTodos()
      .subscribe({
        next: (data: Itodo[]) => {
          this.todosArr = data;
        },
        error: (err: any) => {
          console.log(err);
        }
      });
  }

  onTodoEdit(todo: Itodo) {
    this._todoService.editTodoSub$.next(todo);
  }

  onRemoveTodo(todoId: string) {

  let matDialogRef = this._matDialog.open(
    GetConfirmationComponent,
    {
      width: '400px',
      data: {
     msg: `Are you sure, you want to remove this ${todoId} todo Id ?`        
      }
    }
  );

  matDialogRef.afterClosed()
    .subscribe((res) => {

      if (res) {

        this._todoService.removeTodo(todoId)
          .subscribe({
            next: response => {

              this.fetchAllTodos();

              this._snackBar.open(
                response.msg,
                'close',
                {
                  duration: 3000,
                  horizontalPosition: 'left',
                  verticalPosition: 'top'
                }
              );
            },

            error: err => {
              console.log(err);
            }
          });
      }
    });
}
} 