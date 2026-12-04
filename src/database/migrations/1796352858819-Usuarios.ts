import { MigrationInterface, QueryRunner } from "typeorm";

export class Usuarios1796352858819 implements MigrationInterface {
    name = 'Usuarios1796352858819'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "usuarios" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "nome" varchar(100) NOT NULL, "email" varchar NOT NULL, "senha" varchar NOT NULL, "criadoEm" datetime NOT NULL DEFAULT (datetime('now')), CONSTRAINT "UQ_446adfc18b35418aac32ae0b7b5" UNIQUE ("email"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "usuarios"`);
    }

}