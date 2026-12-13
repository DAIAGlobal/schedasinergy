import type { UserRole } from "@/logic/domain/user";
import type { UserRepository } from "@/logic/ports/user-repository";

export class ListUsersByRoleUseCase { constructor(private readonly users: UserRepository) {} execute(role: UserRole) { return this.users.findActiveByRole(role); } }
