const CREATED_ENTITY_PATTERN = /created with identifier\s+(\d+)/i;

export const parseCreatedEntityId = (alertText: string): string | null => {
  const match = alertText.match(CREATED_ENTITY_PATTERN);
  return match ? match[1] : null;
};
