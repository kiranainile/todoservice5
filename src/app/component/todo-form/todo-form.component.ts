import { Call } from '@angular/compiler';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/module/todo';
import { SnackbarService } from 'src/app/service/snackbar.service';

import { Todoservice } from 'src/app/service/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css']
})

export class TodoFormComponent implements OnInit {

  @ViewChild('todoForm') todoForm!: NgForm;
  private_snackbar=inject(SnackbarService)

  isInEditMode: boolean = false;
  editTodo !:Itodo
  // _snackBar: any;
  // private _snackBar: any;

  constructor(
    private _todoService: Todoservice,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.onTodopatch()
  }
  onTodopatch(){
    this._todoService.editTodoSub$.subscribe({
      next:data=>{
        this.editTodo=data
        this.isInEditMode=true;
        this.todoForm.form.patchValue(data)
      }
    })
  }

   

  onTodoSubmit() {

    if (this.todoForm.valid) {

      let NEW_TODO: Itodo = {
        ...this.todoForm.value,
        todoId: Date.now().toString()
      };

      this._todoService.addTodo(NEW_TODO)
        .subscribe({
          next: res => {
            console.log(res);

            this._snackBar.openSnackBar(res.msg);

            this.todoForm.reset();
          },

          error: err => {
            console.log(err);
          }
        });
    }
  }
  onUpdate(){
  //updated objl
  if(this.todoForm.value){
  let UPDATED_OBJ:Itodo= {
    ...this.todoForm.value,
    todoId:this.editTodo.todoId


  }
  console.log(UPDATED_OBJ)
  this._todoService.updateTodo(UPDATED_OBJ)
  .subscribe({
    next:res=>{
      this._snackBar.openSnackBar(res.msg)
      this.todoForm.reset();
      this.isInEditMode=false

    },
    error:err=>{
      this._snackBar.openSnackBar(err)

    }
  })

  
  //api Call
  }
}
}