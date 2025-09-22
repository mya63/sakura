import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
     selector: 'app-landingpage',
     standalone: true,
     imports: [CommonModule],
     template: '<h1>Hallo Welt</h1>',
     styles: ['h1 {color: red;}']
})
export class LandingPageComponent {

}