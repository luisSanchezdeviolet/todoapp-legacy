import { Component, signal } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-labs',
  imports: [NgFor],
  templateUrl: './labs.component.html',
  styleUrl: './labs.component.css'
})
export class LabsComponent {
  welcome = 'todoapp';
  tasks = signal(['instalar el angular cli', 'Crear proyecto', 'Crear componentes']);
  name = signal('Fernando');
  age = 25;
  disabled = true;
  img = 'https://w3schools.com/howto/img_avatar.png';
  person = {
    name: 'Fernando',
    age: '25',
    avatar: 'https://w3schools.com/howto/img_avatar.png'
  }


  clickHandler() {
    alert('hola');
  }

  changeHandler(e: Event) {
    const input = e.target as HTMLInputElement;
    const newValue = input.value;
    this.name.set(newValue);
  }

  keyDownHandler(e: KeyboardEvent) {
    const input = e.target as HTMLInputElement;
    console.log(input.value)
  }

}
