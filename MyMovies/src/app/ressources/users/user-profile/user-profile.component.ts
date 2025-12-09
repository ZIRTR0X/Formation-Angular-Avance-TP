import { Component, input } from '@angular/core';
import { User } from '../../../pages/users/user.model';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
})
export class UserProfileComponent {
  user = input.required<User>();
}
