import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
//import { MainService } from '../main/main.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-root-page',
  templateUrl: './root-page.component.html',
  styleUrls: ['./root-page.component.scss'],
  standalone: false,
})
export class RootPageComponent  implements OnInit {
  // module: string;
  // url: string;
  // rootUrl: string;
  // time: string

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    //private mainService: MainService,
    private navCtrl: NavController,

  ) { 
    this.navCtrl.navigateRoot('auth/login');
  }

  ngOnInit() {}

}
