import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { RegistrationComponent } from './views/registration.component';

@NgModule({
  declarations: [RegistrationComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: RegistrationComponent }])],
})
export class ProductRegistrationModule {}
