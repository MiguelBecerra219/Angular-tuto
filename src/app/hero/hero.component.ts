import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  name = signal("Ironman");
  age = signal(45);

  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  });

  capitalizedName = computed(() => this.name().toUpperCase())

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
