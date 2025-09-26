import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
  }

  onSubmit(formData: NgForm) {
    this.apiService.getUserByEmail(formData.form.value.email).subscribe(
      user => {
        alert(`Login Successful ${user.username}`);
      },
      error => {
        alert(error);
      }
    )
  }
}
