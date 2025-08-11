import { User } from 'src/user/entities/user.entity';
import { GenericEntity } from 'src/utils/generic.entity';
import { Column, Entity, ManyToOne } from 'typeorm';

@Entity({})
export class Bookmark extends GenericEntity {
  @Column({ type: 'varchar', unique: true })
  title: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @Column({ type: 'varchar' })
  link: string;

  @ManyToOne(() => User, (user) => user.bookmarks, { onDelete: 'CASCADE' })
  user: User;
}
