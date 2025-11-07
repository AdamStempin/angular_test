import { Injectable, signal } from '@angular/core';
import { Player } from '../players/player.service';

export interface Clan {
  id: number;
  name: string;
  description: string;
  capacity: number;
  members: Player[];
  imageUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class ClansService {
  private clans = signal<Clan[]>([
    { id: 1, name: 'DragonSlayers', description: 'Elite warriors of fire.', capacity: 5, members: [] },
    { id: 2, name: 'MoonWolves', description: 'Silent hunters under the moon.', capacity: 4, members: [] }
  ]);

  getClans() {
    return this.clans;
  }

  getClanById(id: number): Clan | undefined {
    return this.clans().find(c => c.id === id);
  }

  addClan(defaultData?: Partial<Clan>): number {
    const nextId = this.clans().length > 0 ? Math.max(...this.clans().map(c => c.id)) + 1 : 1;
    const newClan: Clan = {
      id: nextId,
      name: defaultData?.name ?? `New Clan ${nextId}`,
      description: defaultData?.description ?? 'A new clan has formed.',
      capacity: defaultData?.capacity ?? 5,
      members: []
    };
    this.clans.update(list => [...list, newClan]);
    return nextId;
  }

  deleteClan(id: number): void {
    this.clans.update(list => list.filter(c => c.id !== id));
  }

  addMember(clanId: number, player: Player): boolean {
    let added = false;
    this.clans.update(list =>
      list.map(c => {
        if (c.id === clanId && c.members.length < c.capacity) {
          added = true;
          return { ...c, members: [...c.members, player] };
        }
        return c;
      })
    );
    return added;
  }
  

  removeMember(clanId: number, playerId: number): void {
    this.clans.update(list =>
      list.map(c =>
        c.id === clanId
          ? { ...c, members: c.members.filter(p => p.id !== playerId) }
          : c
      )
    );
  }
  
}
