export type CommunityType = 'public' | 'private' | 'restricted';
export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType | string;
  createdAt: string;
}
export class CreateCommunityDto {
  name: string;
  description: string;
  type: CommunityType | string;
}
