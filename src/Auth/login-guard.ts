import { CanActivateFn } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state): boolean => {

  if (localStorage.getItem("loggedIn"))
    return true;
  else
    return false
};
