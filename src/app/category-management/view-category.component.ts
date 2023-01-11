import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ICategory } from 'src/models/category.model';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'view-category',
  templateUrl: './view-category.component.html',
  styleUrls: ['../app-css.component.css']
})
export class ViewCategoryComponent implements OnInit {
  title = 'angular-frontend';
  categories: ICategory[] = [];
  constructor(private appServiceService: AppServiceService) {
     
  }

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories() {
    this.appServiceService.getCategories().subscribe((response: ICategory[]) => {
      
      this.categories = response;
      console.log('----this.categories----', this.categories);
    }, (error) => {
      console.log('----error----', error);
    }
    )
  }
}
