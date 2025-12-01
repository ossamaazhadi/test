import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PThreeComponent } from './p-three.component';

describe('PThreeComponent', () => {
  let component: PThreeComponent;
  let fixture: ComponentFixture<PThreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PThreeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PThreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
