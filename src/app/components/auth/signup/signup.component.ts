import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';
import { User } from 'src/app/models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  user: User = new User(0, '', '', '', '');
  defaultOption = 'default';

  constructor(private apiService: ApiService, private router: Router) { }

  ngOnInit(): void {
  }

  createUser(formData: NgForm) {
    this.apiService.createUser(formData.form.value).subscribe(data => {
      formData.form.value.id = data.id;
      this.router.navigate(['/']);
    });
  }
}