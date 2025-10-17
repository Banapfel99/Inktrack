// Utility functions for the Lorcana TCG application

/**
 * Format card name with version
 */
export function formatCardName(name: string, version?: string): string {
  return version ? `${name} - ${version}` : name;
}

/**
 * Get ink color for Tailwind classes
 */
export function getInkColor(ink: string): string {
  const colors: Record<string, string> = {
    AMBER: 'text-yellow-600',
    AMETHYST: 'text-purple-600',
    EMERALD: 'text-green-600',
    RUBY: 'text-red-600',
    SAPPHIRE: 'text-blue-600',
    STEEL: 'text-gray-600',
  };
  return colors[ink] || 'text-gray-600';
}

/**
 * Get ink background color
 */
export function getInkBgColor(ink: string): string {
  const colors: Record<string, string> = {
    AMBER: 'bg-yellow-100',
    AMETHYST: 'bg-purple-100',
    EMERALD: 'bg-green-100',
    RUBY: 'bg-red-100',
    SAPPHIRE: 'bg-blue-100',
    STEEL: 'bg-gray-100',
  };
  return colors[ink] || 'bg-gray-100';
}

/**
 * Get rarity badge color
 */
export function getRarityColor(rarity: string): string {
  const colors: Record<string, string> = {
    COMMON: 'bg-gray-500',
    UNCOMMON: 'bg-green-500',
    RARE: 'bg-blue-500',
    SUPER_RARE: 'bg-purple-500',
    LEGENDARY: 'bg-yellow-500',
    ENCHANTED: 'bg-gradient-to-r from-purple-500 to-pink-500',
  };
  return colors[rarity] || 'bg-gray-500';
}

/**
 * Format date to German locale
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('de-DE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

/**
 * Validate deck (max 60 cards, etc.)
 */
export function validateDeck(cards: Array<{ quantity: number }>): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const totalCards = cards.reduce((sum, card) => sum + card.quantity, 0);

  if (totalCards !== 60) {
    errors.push(`Ein Deck muss genau 60 Karten haben (aktuell: ${totalCards})`);
  }

  // Add more validation rules here
  // - Max 4 copies per card (except certain cards)
  // - Ink requirements
  // etc.

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Calculate deck statistics
 */
export function calculateDeckStats(cards: Array<{ cost?: number; type: string }>) {
  const totalCards = cards.length;
  const avgCost = cards.reduce((sum, card) => sum + (card.cost || 0), 0) / totalCards;
  
  const typeDistribution = cards.reduce((acc, card) => {
    acc[card.type] = (acc[card.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalCards,
    avgCost: avgCost.toFixed(1),
    typeDistribution,
  };
}
