import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Category, ICategory } from 'src/models/category.model';
import { AppServiceService } from '../app-service.service';

@Component({
  selector: 'create-category',
  templateUrl: './create-category.component.html',
  styleUrls: ['../app-css.component.css']
})
export class CreateCategoryComponent implements OnInit {
  categoryId: any;
  editForm = this.fb.group({
    id: [],
    name: [null, [Validators.required]],
    description: []
  });
  constructor(protected router: Router, private route: ActivatedRoute, private appServiceService: AppServiceService, private fb: UntypedFormBuilder) { }
  ngOnInit(): void {

  }
  saveCategory() {
    const category = this.createFromForm();
    this.appServiceService.createCategory(category).subscribe((response) => {
      console.log('-------create category response-------', response);
      this.router.navigate(['/view-category']);
    }, (error) => {
      console.log('------error -create category -------', error);

    })
  }

  private createFromForm(): ICategory {
    return {
      ...new Category(),
      id: this.editForm.get(['id']).value,
      name: this.editForm.get(['name']).value,
      description: this.editForm.get(['description']).value
    };
  }
}
