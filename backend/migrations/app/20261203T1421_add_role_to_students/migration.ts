#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4d8e46c62a42e0cecbfd45fa66902e601c41182751ca936a008679b3b5f935d7/contract';
import startContract from '../../snapshots/4d8e46c62a42e0cecbfd45fa66902e601c41182751ca936a008679b3b5f935d7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/5c7d5647827079eb45837b17ba6740c15a9abaedfddb1fa2c5243372a90c4779/contract';
import endContract from '../../snapshots/5c7d5647827079eb45837b17ba6740c15a9abaedfddb1fa2c5243372a90c4779/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'students',
        column: col('role', 'text', {
          notNull: true,
          default: lit('student'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
