import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  name = signal("Ironman");
  age = signal(45);


  getHeroDescription() {
    return `${this.name} - ${this.age}`
  }

  changeHero() {
    this.name.update(() => "Spiderman");
    this.age.update(() => 22);
  }

  resetForm() {
    this.name.update(() => "Ironman");
    this.age.update(() =>  45);
  }

  changeAge() {
    this.age.update(() => 60);
  }
}
