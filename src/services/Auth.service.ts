import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { v4 as uuidv4 } from 'uuid';
import { JwtService } from '@nestjs/jwt';

interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  pwd: string;
}

@Injectable()
export class AuthService {
  private users: User[] = [
    {
      id: uuidv4(),
      username: 'Della',
      role: 'Admin',
      email: 'della@exemple.com',
      pwd: '$argon2i$v=19$m=16,t=2,p=1$QlpleEw0bWY2dnZhdjV2WQ$e1jm4Y3sBADqm9uvjtSqIg',
    },
    {
      id: uuidv4(),
      username: 'Donald',
      role: 'Member',
      email: 'donald@exemple.com',
      pwd: '$argon2id$v=19$m=16,t=2,p=1$czN4dlUwTGNxYWtaQ2txaw$lShEDvIdfH7nmlhiFNsaLw',
    },
    {
      id: uuidv4(),
      username: 'Gontran',
      role: 'Visitor',
      email: 'gontran@exemple.com',
      pwd: '$argon2id$v=19$m=16,t=2,p=1$anVwVDhHdFJoSHhpeUt4aQ$BO7N1/w3//h48Rbc+yjVQA',
    },
  ];

  constructor(private readonly jwtService: JwtService) {}

  async register(
    username: string,
    email: string,
    password: string,
    role: string,
  ) {
    const exist = this.users.find((u) => u.email === email);
    if (exist) {
      return { error: 'Cet email est déjà utilisé' };
    }

    const hashedPwd = await argon2.hash(password);

    const newUser: User = {
      id: uuidv4(),
      username,
      email,
      role,
      pwd: hashedPwd,
    };

    this.users.push(newUser);

    const token = await this.jwtService.signAsync({ id: newUser.id, role: newUser.role });
    return { token };
  }

  async login(email: string, password: string) {
    const user = this.users.find((u) => u.email === email);
    if (!user) {
      return { error: 'Identifiants invalides' };
    }

    const valid = await argon2.verify(user.pwd, password);
    if (!valid) {
      return { error: 'Mot de passe incorrect' };
    }

    const token = await this.jwtService.signAsync({ id: user.id, role: user.role });
    return { token };
  }

  async updatePassword(id: string, newpassword: string) {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      return { error: 'Utilisateur introuvable' };
    }

    user.pwd = await argon2.hash(newpassword);
    return { message: 'Mot de passe mis à jour avec succès' };
  }
}
