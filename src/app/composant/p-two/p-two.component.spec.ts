import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTwoComponent } from './p-two.component';

describe('PTwoComponent', () => {
  let component: PTwoComponent;
  let fixture: ComponentFixture<PTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PTwoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
