import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
@Component({selector:'app-footer',standalone:true,imports:[RouterLink],templateUrl:'./footer.html',styleUrl:'./footer.scss'})export class FooterComponent{protected backToTop():void{window.scrollTo({top:0})}}