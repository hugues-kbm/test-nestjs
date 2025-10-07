import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly roles: string[]) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    if (!request.user) {
      return false; 
    }

    if (this.roles.length > 0 && !this.roles.includes(request.user.role)) {
      return false; 
    }

    return true; // OK
  }
}
