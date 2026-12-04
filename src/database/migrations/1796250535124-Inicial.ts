import { MigrationInterface, QueryRunner } from "typeorm";

export class Inicial1796250535124 implements MigrationInterface {
    name = 'Inicial1796250535124'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "gastos" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "descricao" varchar(100) NOT NULL, "valor" real NOT NULL, "data" varchar(10) NOT NULL, "categoriaId" integer)`);
        await queryRunner.query(`CREATE TABLE "categorias" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "nome" varchar(50) NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "temporary_gastos" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "descricao" varchar(100) NOT NULL, "valor" real NOT NULL, "data" varchar(10) NOT NULL, "categoriaId" integer, CONSTRAINT "FK_98e3ff15af455e057e78f90480e" FOREIGN KEY ("categoriaId") REFERENCES "categorias" ("id") ON DELETE SET NULL ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_gastos"("id", "descricao", "valor", "data", "categoriaId") SELECT "id", "descricao", "valor", "data", "categoriaId" FROM "gastos"`);
        await queryRunner.query(`DROP TABLE "gastos"`);
        await queryRunner.query(`ALTER TABLE "temporary_gastos" RENAME TO "gastos"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gastos" RENAME TO "temporary_gastos"`);
        await queryRunner.query(`CREATE TABLE "gastos" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "descricao" varchar(100) NOT NULL, "valor" real NOT NULL, "data" varchar(10) NOT NULL, "categoriaId" integer)`);
        await queryRunner.query(`INSERT INTO "gastos"("id", "descricao", "valor", "data", "categoriaId") SELECT "id", "descricao", "valor", "data", "categoriaId" FROM "temporary_gastos"`);
        await queryRunner.query(`DROP TABLE "temporary_gastos"`);
        await queryRunner.query(`DROP TABLE "categorias"`);
        await queryRunner.query(`DROP TABLE "gastos"`);
    }

}
