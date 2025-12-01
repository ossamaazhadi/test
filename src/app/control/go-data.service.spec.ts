import { TestBed } from '@angular/core/testing';

import { GoDataService } from './go-data.service';

describe('GoDataService', () => {
  let service: GoDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GoDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
