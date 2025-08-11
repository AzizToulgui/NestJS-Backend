import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuthDto } from './dtos/auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}
  async signin(body: AuthDto) {
    //find the user by email
    const user = await this.userRepository.findOne({
      where: { email: body.email },
      relations: {},
    });
    //if user does not exist throw exception
    if (!user) {
      throw new NotFoundException('Credentials incorrect');
    }
    //compare password
    const isMatch = await bcrypt.compare(
      body.password + process.env.BCRYPT_PEPPER,
      user.password,
    );
    //if password incorrect throw excpetion
    if (!isMatch) {
      throw new BadRequestException('Invalid credentials');
    }
    //send back the user
    return user;
  }

  async signup(body: AuthDto) {
    // generate the hash password
    const hashedPassword = await bcrypt.hash(
      body.password + process.env.BCRYPT_PEPPER,
      Number(process.env.BCRYPT_SALT),
    );
    try {
      // save the new user to the db
      const user = this.userRepository.create({
        email: body.email,
        password: hashedPassword,
      });
      // return the saved user
      return this.userRepository.save(user);
    } catch (error) {
      console.log(error);
    }
  }
}
