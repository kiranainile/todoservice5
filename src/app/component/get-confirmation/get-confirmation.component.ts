import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirmation',
  templateUrl: './get-confirmation.component.html',
  styleUrls: ['./get-confirmation.component.css']
})
export class GetConfirmationComponent implements OnInit {

  constructor(
    private _matDialogRef: MatDialogRef<GetConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
  }

  onConfirm() {
    this._matDialogRef.close(true);
  }

  onClose() {
    this._matDialogRef.close(false);
  }
}