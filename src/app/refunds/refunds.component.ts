import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-refunds',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './refunds.component.html',
  styleUrls: ['./refunds.component.scss']
})
export class RefundsComponent {
  items = [{
    id: 1,
    name: 'Sample Refunds Item',
    date: new Date().toLocaleDateString()
  }];
}
