import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { RootPageComponent } from './root-page/root-page.component';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.module').then( m => m.AuthModule)
  },
  {
    path: 'main',
    loadChildren: () => import('./main/main.modules').then((m) => m.MainModule),
  },
];

const appNative: Routes = [
  {
    path: 'root',
    component: RootPageComponent
  },
  {
    path: '',
    redirectTo: 'root',
    pathMatch: 'full',
  },
  ...routes
]

@NgModule({
  imports: [
    RouterModule.forRoot(appNative, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
