import {Component, Inject, ChangeDetectionStrategy} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {ModalConfig} from "./simple-modal.service";
import {TranslocoPipe} from "@jsverse/transloco";

@Component({
  selector: 'app-simple-modal',
  imports: [
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatDialogClose,
    TranslocoPipe
  ],
  templateUrl: './simple-modal.dialog.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './simple-modal.dialog.scss'
})
export class SimpleModalDialog {

  constructor(public dialogRef: MatDialogRef<SimpleModalDialog>,
              @Inject(MAT_DIALOG_DATA) public config: ModalConfig) {

  }

  protected readonly confirm = confirm;
}
