import { CanActivateFn, Router } from "@angular/router";
import { inject } from "@angular/core";
import { AuthService } from "../services/auth.service";

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn) return true;
  router.navigate(["/login"]);
  return false;
};

export const roleGuard =
  (allowedRoles: string[]): CanActivateFn =>
  () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (auth.isLoggedIn && allowedRoles.includes(auth.role!)) return true;
    router.navigate(["/"]);
    return false;
  };

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn) return true;
  const role = auth.role;
  if (role === "Admin") router.navigate(["/admin/dashboard"]);
  else if (role === "Employer") router.navigate(["/employer/dashboard"]);
  else router.navigate(["/candidate/dashboard"]);
  return false;
};
