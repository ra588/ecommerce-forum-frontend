import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'delete-category',
  templateUrl: './delete-category.component.html',
  styleUrls: ['../app-css.component.css']
})
export class DeleteCategoryComponent implements OnInit {
  categoryId: any;
  constructor(protected router: Router, private appServiceService: AppServiceService, private route: ActivatedRoute) { }
  ngOnInit(): void {
    this.categoryId = this.route.snapshot.paramMap.get('id');
  }

  deleteCategory() {
    this.appServiceService.deleteCategory(+this.categoryId).subscribe((response) => {
      console.log('---------delete response', response);
      this.router.navigate(['/view-category']);
    }, (error) => {
      console.log('-------error--delete ', error);
    })
  }

}
