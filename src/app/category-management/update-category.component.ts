import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Category, ICategory } from 'src/models/category.model';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'update-category',
  templateUrl: './update-category.component.html',
  styleUrls: ['../app-css.component.css']
})
export class UpdateCategoryComponent implements OnInit {
  categoryId: any;
  category: ICategory;
  editForm = this.fb.group({
    id: [],
    name: [null, [Validators.required]],
    description: []
  });
  constructor(protected router: Router, private route: ActivatedRoute, private appServiceService: AppServiceService, private fb: UntypedFormBuilder) { }
  ngOnInit(): void {
    this.categoryId = this.route.snapshot.paramMap.get('id');
    console.log('-----this.categoryId----', this.categoryId);
    this.appServiceService.findCategory(this.categoryId).subscribe((response) => {
      this.category = response;
      console.log('----- this.category ----', this.category);
      this.editForm.patchValue({
        id: this.category.id,
        name: this.category.name,
        description: this.category.description
      });
    }, (error) => {
      console.log('-------the category not found-------');

    })
  }
  saveCategory() {
    const category = this.createFromForm();
    this.appServiceService.updateCategory(category).subscribe((response) => {
      console.log('-------update category response-------', response);
      this.router.navigate(['/view-category']);
    }, (error) => {
      console.log('------error -update category -------', error);

    })
  }

  private createFromForm(): ICategory {
    return {
      ...new Category(),
      id: this.editForm.get(['id']).value,
      name: this.editForm.get(['name']).value,
      description: this.editForm.get(['description']).value,
    };
  }
}
