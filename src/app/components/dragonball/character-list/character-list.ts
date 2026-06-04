import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-list',
  standalone: true,
  imports: [],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterList {
  listName = input.required<String>();
  characters = input.required<Character[]>();
}
