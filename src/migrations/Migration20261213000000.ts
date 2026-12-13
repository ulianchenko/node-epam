import { Migration } from '@mikro-orm/migrations';

export class Migration20261213000000 extends Migration {
  async up(): Promise<void> {
    this.addSql(
      'create table if not exists "users" ("id" uuid not null, "email" varchar(255) not null, "password" varchar(255) not null, "role" varchar(255) not null, constraint "users_pkey" primary key ("id"), constraint "users_email_unique" unique ("email"));',
    );
  }

  async down(): Promise<void> {
    this.addSql('drop table if exists "users" cascade;');
  }
}
