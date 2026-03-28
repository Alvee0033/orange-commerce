import { Injectable, NotFoundException } from '@nestjs/common';

import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  findAll(query: PaginationQueryDto) {
    const search = query.search?.toLowerCase();
    const filtered = this.db.users.filter((user) => {
      if (!search) {
        return true;
      }

      return [user.firstName, user.lastName, user.email].some((value) =>
        value.toLowerCase().includes(search),
      );
    });

    const start = (query.page - 1) * query.limit;
    const data = filtered.slice(start, start + query.limit).map(({ password, ...user }) => user);

    return {
      items: data,
      meta: {
        page: query.page,
        limit: query.limit,
        total: filtered.length,
      },
    };
  }

  findOne(id: string) {
    const user = this.db.users.find((entry) => entry.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const { password, ...result } = user;
    return result;
  }
}
