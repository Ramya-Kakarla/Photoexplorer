import { HttpInterceptorFn } from '@angular/common/http';

export const PEXLES_API_KEY = 'lJERKY5LRvMtrA4HICJbfwQVdKDufSOtn2y6m1c7GNlvCxESi96uUAVN';

export const pexelsAuthInterceptor: HttpInterceptorFn = (req, next) => {
  const modifiedReq = req.clone({
    setHeaders : {
      Authorization: PEXLES_API_KEY
    }
  })
  return next(modifiedReq);
};
