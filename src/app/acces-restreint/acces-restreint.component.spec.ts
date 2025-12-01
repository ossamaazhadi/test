import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccesRestreintComponent } from './acces-restreint.component';

describe('AccesRestreintComponent', () => {
  let component: AccesRestreintComponent;
  let fixture: ComponentFixture<AccesRestreintComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccesRestreintComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccesRestreintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
