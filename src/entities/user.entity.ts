import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

/* eslint-disable no-shadow */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export interface UserEntity {
  id: string;
  email: string;
  password: string;
  role: UserRole;
}

@Entity({ tableName: 'users' })
export class User implements UserEntity {
  @PrimaryKey({ type: 'uuid' })
    id!: string;

  @Property({ type: 'string', unique: true })
    email!: string;

  @Property({ type: 'string' })
    password!: string;

  @Property({ type: 'string' })
    role!: UserRole;
}
