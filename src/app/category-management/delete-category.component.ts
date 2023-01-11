import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'delete-category',
  templateUrl: './delete-category.component.html',
  styleUrls: ['../app-css.component.css']
})
export class DeleteCategoryComponent implements OnInit {
  categoryId: any;
  constructor(private appServiceService: AppServiceService, private route: ActivatedRoute) {}
  ngOnInit(): void {
    this.categoryId = this.route.snapshot.paramMap.get('id');
  }

  deleteCategory() {
    this.appServiceService.deleteCategory(+this.categoryId).subscribe((response) =>{
      console.log('---------delete response', response);
    }, (error) => {
      console.log('-------error--delete ', error);
    })
  }

}
