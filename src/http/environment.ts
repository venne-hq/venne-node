export interface VenneApiEnvironmentUrls {
  v2: string;
}

export const VenneApiEnvironment = {
  Production: {
    v2: 'https://api.venne.app/v2',
  },
} as const;

export type VenneApiEnvironment = typeof VenneApiEnvironment.Production;
