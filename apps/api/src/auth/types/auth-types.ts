import { User } from '@yapper/shared';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: User;
  }
}
