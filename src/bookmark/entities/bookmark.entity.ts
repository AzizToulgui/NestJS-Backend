import { GenericEntity } from 'src/utils/generic.entity';
import { Column, Entity } from 'typeorm';

@Entity({})
export class Bookmark extends GenericEntity {
  @Column({ type: 'varchar', unique: true })
  title: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @Column({ type: 'varchar' })
  link: string;
}
