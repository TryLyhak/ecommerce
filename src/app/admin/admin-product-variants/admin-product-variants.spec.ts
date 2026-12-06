import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProductVariants } from './admin-product-variants';

describe('AdminProductVariants', () => {
  let component: AdminProductVariants;
  let fixture: ComponentFixture<AdminProductVariants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProductVariants]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminProductVariants);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
