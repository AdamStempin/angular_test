import { Injectable, signal } from '@angular/core';

export interface Player {
  id: number;
  nickname: string;
  level: number;
  clanId?: number;
  questIds: number[]; // odkazy na Quests podľa id
  avatarUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class PlayersService {
  private players = signal<Player[]>(
    [
      { id: 1, nickname: 'ShadowSlayer', level: 15, clanId: 1, questIds: [1,2] },
      { id: 2, nickname: 'LunaMage', level: 22, clanId: 2, questIds: [3] }
    ]
  );

  // vráti signál (komponenty používajú players() na získanie hodnoty)
  getPlayers() {
    return this.players;
  }

  getPlayerById(id: number): Player | undefined {
    return this.players().find(p => p.id === id);
  }

  addPlayer(defaultData?: Partial<Player>): number {
    const nextId = this.players().length > 0 ? Math.max(...this.players().map(p => p.id)) + 1 : 1;
    const newPlayer: Player = {
      id: nextId,
      nickname: defaultData?.nickname ?? `NewPlayer${nextId}`,
      level: defaultData?.level ?? 1,
      clanId: defaultData?.clanId,
      questIds: defaultData?.questIds ?? [],
      avatarUrl: defaultData?.avatarUrl
    };
    this.players.update(list => [...list, newPlayer]);
    return nextId;
  }

  deletePlayer(id: number): void {
    this.players.update(list => list.filter(p => p.id !== id));
  }

  // nastaví alebo zruší pripnutie clanu pre hráča
  setPlayerClan(playerId: number, clanId?: number): void {
    this.players.update(list => list.map(p => p.id === playerId ? { ...p, clanId } : p));
  }

  addQuestToPlayer(playerId: number, questId: number): void {
    this.players.update(list => list.map(p => p.id === playerId ? { ...p, questIds: Array.from(new Set([...p.questIds, questId])) } : p));
  }

  removeQuestFromPlayer(playerId: number, questId: number): void {
    this.players.update(list => list.map(p => p.id === playerId ? { ...p, questIds: p.questIds.filter(q => q !== questId) } : p));
  }
}
