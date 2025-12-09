import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import { Component, computed, Type } from '@angular/core';
import { User } from './user.model';
import { httpResource } from '@angular/common/http';
import { environment } from '../../../environments/environments';
import { UserProfileComponent } from '../../ressources/users/user-profile/user-profile.component';
import { UserInfoWidgetComponent } from '../../ressources/users/widgets/user-info-widget/user-info-widget.component';
import { UserStatusWidgetComponent } from '../../ressources/users/widgets/user-status-widget/user-status-widget.component';

interface UserWidget {
  component: Type<UserInfoWidgetComponent | UserStatusWidgetComponent>;
  inputs?: Record<string, unknown>;
}

@Component({
  selector: 'app-users',
  imports: [NgTemplateOutlet, UserProfileComponent, NgComponentOutlet],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  user = httpResource<User[]>(() => `${environment.apiUrl}/rest/v1/users`);

  widgets = computed<UserWidget[]>(() => {
    let userValue = this.user.value();
    if (userValue) {
      return [
        {
          component: UserInfoWidgetComponent,
          inputs: {
            name: userValue[3].name,
            email: userValue[3].email,
          },
        },
        {
          component: UserStatusWidgetComponent,
          inputs: { status: userValue[3].status },
        },
      ];
    }
    return [];
  });
}
