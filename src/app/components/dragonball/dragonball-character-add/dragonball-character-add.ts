import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-add',
  standalone: true,
  imports: [],
  templateUrl: './dragonball-character-add.html',
  styleUrl: './dragonball-character-add.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DragonballCharacterAdd {
  name = signal("");
  power = signal(0);

  newCharacter = output<Character> ()

  characters = signal<Character[]>([
    {id: 1, name: 'Goku', power: 9001},
    {id: 2, name: 'Vegeta', power: 5000},
  ]);

  addCharacter() {
    if (!this.name() || !this.power() || this.power()<=0 ) {
      return;
    }

    const newCharacter: Character = {
      id: Math.floor(Math.random() * 1000),
      name: this.name(),
      power: this.power()
    };
    
    this.newCharacter.emit(newCharacter)
    this.resetField()
  }

  resetField() {
    this.name.set('');
    this.power.set(0);
  }
}
