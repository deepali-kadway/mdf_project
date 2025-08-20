import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-mdf',
  standalone: false,
  templateUrl: './mdf.html',
  styleUrl: './mdf.css'
})
export class Mdf {
// loginForm!: FormGroup;

form: FormGroup = new FormGroup({
  email: new FormControl(''),
  password: new FormControl(''),
  age: new FormControl(''),
  radio: new FormControl('')

})

get email(){
  return this.form.get('email')
}

get password(){
  return this.form.get('password')
}

get age(){
  return this.form.get('age')
}

constructor(){}

onSubmit(){}

}
