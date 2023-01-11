import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'contacts',
  templateUrl: './contacts.component.html',
  styleUrls: ['../app-css.component.css']
})
export class ContactsComponent implements OnInit {
  constructor(private _router: Router) {
  }

  ngOnInit(): void {
  }

 

}
