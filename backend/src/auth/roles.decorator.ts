import { SetMetadata } from '@nestjs/common';
import type { Role } from './jwt-auth.provider.js';

export const ROLES_KEY = 'roles';

/** Tandai endpoint dgn role yg boleh masuk, mis. @Roles('admin') */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
