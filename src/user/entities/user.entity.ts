import { Bookmark } from 'src/bookmark/entities/bookmark.entity';
import { GenericEntity } from 'src/utils/generic.entity';
import { Column, Entity, OneToMany } from 'typeorm';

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

  @OneToMany(() => Bookmark, (bookmark) => bookmark.user, { cascade: true })
  bookmarks: Bookmark[];
}
