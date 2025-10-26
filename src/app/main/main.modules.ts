import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from "@angular/router";
import { MainComponent } from "./main.component";
import { HomeComponent } from "./home/home.component";
import { CommonModule } from "@angular/common";
import { IonicModule } from "@ionic/angular";
import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core"


const routes: Routes = [{
    path: '',
    component: MainComponent,
    children: [
        {
            path: 'home',
            component: HomeComponent
        },
        {
            path: '',
            redirectTo: 'home',
            pathMatch: 'full'
        }
    ]
}]

@NgModule({
    declarations: [
        MainComponent,
        HomeComponent,
    ],
    imports: [
        CommonModule,
        IonicModule,
        HttpClientModule,
        FormsModule,
        RouterModule.forChild(routes),
        
    ],
    exports: [RouterModule]
})
export class MainModule {}