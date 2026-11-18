import { type DatabaseService } from '#database/base.mjs';
import { type TvGamesInput } from '#generated/graphql.mjs';
import type { Contract } from '#generated/prisma/contract.d.js';
import { DatabaseError } from '#utils/errorHandler.mjs';
import type { RawGameResult } from '#utils/tvGamesTransform.mjs';
import postgres from '@prisma/orm-postgres/runtime';

export const CommonServiceKey = Symbol.for('ICommonService');

export interface ICommonService extends DatabaseService<ICommonService> {
  getTvGames(request: TvGamesInput): Promise<RawGameResult[]>;
  getDailyTvGames(request: GetDailyTvGamesRequest): Promise<RawGameResult[]>;
}

export interface GetDailyTvGamesRequest {
  sport: string;
  startDate: Date;
  endDate: Date;
}

export class CommonService implements ICommonService {
  private client: ReturnType<typeof postgres<Contract>>;

  constructor(client: ReturnType<typeof postgres<Contract>>) {
    this.client = client;
  }

  public async getDailyTvGames(request: GetDailyTvGamesRequest): Promise<RawGameResult[]> {
    try {
      if (request.sport === 'football') {
        return await this.client.orm.mattsarzsports.football
          .where((row) => row.mediaindicator.in(['T', 'W']))
          .where((row) => row.time.gte(request.startDate))
          .where((row) => row.time.lte(request.endDate))
          .orderBy((row) => row.timewithoffset.asc())
          .orderBy((row) => row.listorder.asc())
          .select(
            'gametitle',
            'visitingteam',
            'hometeam',
            'location',
            'timewithoffset',
            'mediaindicator',
            'network',
            'networkjpg',
            'coveragenotes',
            'ppv',
            'tvtype',
            'conference',
            'season'
          )
          .all();
      }

      return await this.client.orm.mattsarzsports.basketball
        .where((row) => row.mediaindicator.in(['T', 'W']))
        .where((row) => row.time.gte(request.startDate))
        .where((row) => row.time.lte(request.endDate))
        .orderBy((row) => row.timewithoffset.asc())
        .orderBy((row) => row.listorder.asc())
        .select(
          'gametitle',
          'visitingteam',
          'hometeam',
          'location',
          'timewithoffset',
          'mediaindicator',
          'network',
          'networkjpg',
          'coveragenotes',
          'ppv',
          'tvtype',
          'conference',
          'season'
        )
        .all();
    } catch (error) {
      throw new DatabaseError('Failed to fetch daily TV games', error as Error);
    }
  }

  public async getTvGames(request: TvGamesInput): Promise<RawGameResult[]> {
    try {
      if (request.sport === 'football') {
        return await this.client.orm.mattsarzsports.football
          .where((row) => row.mediaindicator.in(['T', 'W']))
          .where((row) => row.season.eq(request.season))
          .where((row) => row.week.eq(request.week))
          .orderBy((row) => row.timewithoffset.asc())
          .orderBy((row) => row.listorder.asc())
          .select(
            'gametitle',
            'visitingteam',
            'hometeam',
            'location',
            'timewithoffset',
            'mediaindicator',
            'network',
            'networkjpg',
            'coveragenotes',
            'ppv',
            'tvtype',
            'conference',
            'season'
          )
          .all();
      }

      return await this.client.orm.mattsarzsports.basketball
        .where((row) => row.mediaindicator.in(['T', 'W']))
        .where((row) => row.season.eq(request.season))
        .where((row) => row.week.eq(request.week))
        .orderBy((row) => row.timewithoffset.asc())
        .orderBy((row) => row.listorder.asc())
        .select(
          'gametitle',
          'visitingteam',
          'hometeam',
          'location',
          'timewithoffset',
          'mediaindicator',
          'network',
          'networkjpg',
          'coveragenotes',
          'ppv',
          'tvtype',
          'conference',
          'season'
        )
        .all();
    } catch (error) {
      throw new DatabaseError('Failed to fetch TV games', error as Error);
    }
  }

  public transaction(client: ReturnType<typeof postgres<Contract>>): CommonService {
    return new CommonService(client);
  }
}
