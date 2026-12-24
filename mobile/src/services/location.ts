/**
 * Placeholder de geolocalização.
 * Próximo passo: expo-location (permissão da tela 09 do Figma,
 * posição real + círculo de precisão, como no MVP web).
 * Por enquanto devolve uma posição fixa de referência (Sé/SP)
 * só para calcular distâncias demonstrativas.
 */
export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  simulated: boolean;
}

export const REFERENCE_LOCATION: UserLocation = {
  latitude: -23.5505,
  longitude: -46.6333,
  accuracy: 30,
  simulated: true,
};

export async function getUserLocation(): Promise<UserLocation> {
  return REFERENCE_LOCATION;
}
