import { TestBed } from '@angular/core/testing';

import { MoviesMock } from './movies-mock';

describe('MoviesMock', () => {
  let service: MoviesMock;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MoviesMock);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
