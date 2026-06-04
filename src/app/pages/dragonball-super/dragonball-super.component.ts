import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CharacterList } from '../../components/dragonball/character-list/character-list';
import { DragonballCharacterAdd } from '../../components/dragonball/dragonball-character-add/dragonball-character-add';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  selector: 'app-dragonballSuper',
  standalone: true,
  imports: [NgClass, CharacterList, DragonballCharacterAdd],
  templateUrl: './dragonball-super.component.html',
})
export class DragonballSuperComponent {
  public dragonballService = inject(DragonballService)

}
