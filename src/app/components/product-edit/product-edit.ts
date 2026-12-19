import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-product-edit',
  styleUrl: './product-edit.css',
  templateUrl: './product-edit.html',
})
export class ProductEdit {
  private readonly route = inject(ActivatedRoute);

  protected readonly id = this.route.snapshot.paramMap.get('id');
  protected name = `Product ${this.id}`;
  protected price = 0;
  protected saved = false;

  protected save(): void {
    this.saved = true;
  }
}
