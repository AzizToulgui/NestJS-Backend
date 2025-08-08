import { GenericEntity } from 'src/utils/generic.entity';
import { Column, Entity } from 'typeorm';

@Entity({})
export class User extends GenericEntity {
  @Column({ type: 'varchar', nullable: true })
  firstName: string;

  @Column({ type: 'varchar', nullable: true })
  lastName: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar' })
  password: string;
}
