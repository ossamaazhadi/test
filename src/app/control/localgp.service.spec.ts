import { TestBed } from '@angular/core/testing';

import { LocalgpService } from './localgp.service';

describe('LocalgpService', () => {
  let service: LocalgpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalgpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
