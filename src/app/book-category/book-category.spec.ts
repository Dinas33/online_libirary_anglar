import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookCategory } from './book-category';

describe('BookCategory', () => {
  let component: BookCategory;
  let fixture: ComponentFixture<BookCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
