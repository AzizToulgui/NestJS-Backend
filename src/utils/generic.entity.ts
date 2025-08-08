import {
  BeforeUpdate,
  CreateDateColumn,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export abstract class GenericEntity {
  @Index()
  @PrimaryGeneratedColumn()
  id?: number;

  @CreateDateColumn({
    type: 'timestamp',
    default: () => "date_trunc('second', (now() AT TIME ZONE 'UTC'))",
  })
  createdAt?: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => "date_trunc('second', (now() AT TIME ZONE 'UTC'))",
  })
  modifiedAt?: Date;

  @BeforeUpdate()
  addModifiedAtDate? = () => {
    this.modifiedAt = new Date();
  };
}
