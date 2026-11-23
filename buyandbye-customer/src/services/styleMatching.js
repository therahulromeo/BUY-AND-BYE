/**
 * Style Matching Service for Buy & Bye
 * Implements the exact same cross-category styling, color theory, and formality
 * rules utilized in the AI Stylist.
 *
 * Rules & Patterns:
 * 1. Strict Formality:
 *    - Formal ONLY with Formal (Formal shirt -> Formal cotton pants, Leather shoes, Sonata/Titan analog watch).
 *    - Casual ONLY with Casual (Casual shirts / tees -> Jeans, Cargo, Track pants, Sneakers).
 *    - Formal shirts ONLY with formal pants (NO JEANS).
 * 2. Optional Patterns:
 *    - Checked shirts matched with Selvedge Jeans.
 *    - Cargos matched with T-Shirts.
 *    - Checked shirts versatile with both formal cotton trousers and casual jeans.
 * 3. Diversity:
 *    - Each product gets unique, distinct, color-harmonized recommendations instead of repeating the same items.
 */

// Color theory pairings strictly aligned with AI Stylist
export const COLOR_PAIRS = {
  white: {
    primary: ['olive green', 'black', 'navy blue', 'grey'],
    secondary: ['blue', 'denim blue', 'charcoal grey', 'light blue', 'brown'],
  },
  black: {
    primary: ['grey', 'charcoal grey', 'white', 'blue', 'denim blue'],
    secondary: ['maroon', 'red', 'olive green', 'dark green', 'rust orange', 'brown'],
  },
  maroon: {
    primary: ['black', 'charcoal grey'],
    secondary: ['navy blue', 'blue', 'grey', 'white', 'beige', 'brown'],
  },
  burgundy: {
    primary: ['navy blue', 'grey', 'black'],
    secondary: ['white', 'blue', 'brown'],
  },
  blue: {
    primary: ['white', 'black', 'beige', 'off-white', 'grey'],
    secondary: ['navy blue', 'charcoal grey', 'brown'],
  },
  'navy blue': {
    primary: ['beige', 'white', 'light grey', 'black'],
    secondary: ['grey', 'blue', 'brown'],
  },
  'denim blue': {
    primary: ['white', 'black', 'grey', 'off-white'],
    secondary: ['navy blue', 'blue'],
  },
  'light blue': {
    primary: ['white', 'grey', 'black'],
    secondary: ['navy blue', 'blue'],
  },
  'sky blue': {
    primary: ['grey', 'charcoal grey', 'white'],
    secondary: ['black', 'blue'],
  },
  pink: {
    primary: ['denim blue', 'blue', 'cream', 'white', 'black', 'grey'],
    secondary: ['navy blue'],
  },
  grey: {
    primary: ['black', 'navy blue', 'white'],
    secondary: ['blue', 'maroon', 'brown'],
  },
  'charcoal grey': {
    primary: ['cream', 'white', 'black'],
    secondary: ['navy blue', 'blue', 'grey', 'maroon'],
  },
  green: {
    primary: ['black', 'white', 'beige', 'denim blue'],
    secondary: ['navy blue', 'grey', 'brown'],
  },
  'olive green': {
    primary: ['white', 'black', 'brown'],
    secondary: ['grey', 'navy blue'],
  },
  orange: {
    primary: ['denim blue', 'blue', 'black', 'white'],
    secondary: ['grey', 'navy blue'],
  },
  brown: {
    primary: ['cream', 'white', 'black', 'navy blue'],
    secondary: ['blue', 'grey', 'green'],
  },
  neutral: {
    primary: ['black', 'white', 'blue', 'grey'],
    secondary: ['navy blue', 'brown'],
  },
};

/**
 * Extract normalized color name from product
 */
export function extractColor(product) {
  if (!product) return 'neutral';
  const text = `${product.product_name || ''} ${product.color || ''} ${(product.colors || []).join(' ')}`.toLowerCase();
  const knownColors = [
    'navy blue', 'denim blue', 'sky blue', 'light blue', 'blue',
    'maroon', 'burgundy', 'pink', 'white', 'black', 'grey', 'gray',
    'charcoal grey', 'green', 'olive green', 'brown', 'orange', 'yellow'
  ];
  for (const c of knownColors) {
    if (text.includes(c)) return c;
  }
  return product.color ? String(product.color).toLowerCase() : 'neutral';
}

/**
 * Determine garment type (top, bottom, shoes, watch)
 */
export function getGarmentType(product) {
  if (!product) return 'top';
  const name = String(product.product_name || '').toLowerCase();
  const cat = String(product.category || product.base || product.category_name || '').toLowerCase();
  const sub = String(product.sub_category || product.type || '').toLowerCase();

  if (
    cat.includes('shoe') ||
    sub.includes('shoe') ||
    name.includes('shoe') ||
    name.includes('sneaker') ||
    name.includes('bata') ||
    name.includes('oxford') ||
    name.includes('jordan')
  ) {
    return 'shoes';
  }
  if (
    cat.includes('accessor') ||
    sub.includes('watch') ||
    name.includes('watch') ||
    name.includes('titan') ||
    name.includes('sonata')
  ) {
    return 'watch';
  }
  if (
    cat.includes('pant') ||
    cat.includes('trouser') ||
    sub.includes('pant') ||
    sub.includes('jean') ||
    sub.includes('cotton') ||
    name.includes('pant') ||
    name.includes('jean') ||
    name.includes('track') ||
    name.includes('cargo') ||
    name.includes('chinos')
  ) {
    return 'bottom';
  }
  return 'top';
}

/**
 * Classify product formality (formal vs casual vs checked)
 * Formal: Formal shirts, cotton slacks / formal flow pants, leather shoes (Bata, Oxford, Highhill), dress watches.
 * Casual: Jeans, cargo, track pants, casual shirts, t-shirts, sneakers (Nike, Air Jordan).
 * Checked: Checked shirts (versatile: bridges with jeans and cotton trousers).
 */
export function getFormality(product) {
  if (!product) return 'casual';
  const name = String(product.product_name || '').toLowerCase();
  const sub = String(product.sub_category || product.type || '').toLowerCase();
  const cat = String(product.category || product.base || product.category_name || '').toLowerCase();

  // Checked shirts have special versatile status
  if (name.includes('check') || sub.includes('check')) {
    return 'checked';
  }

  // Casual products
  if (
    name.includes('jean') ||
    sub.includes('jean') ||
    name.includes('cargo') ||
    sub.includes('cargo') ||
    name.includes('track') ||
    sub.includes('track') ||
    name.includes('t-shirt') ||
    cat.includes('t-shirt') ||
    name.includes('tee') ||
    sub.includes('round neck') ||
    sub.includes('polo') ||
    sub.includes('oversized') ||
    name.includes('sneaker') ||
    name.includes('jordan') ||
    name.includes('casual') ||
    sub.includes('casual')
  ) {
    return 'casual';
  }

  // Formal products
  if (
    name.includes('formal') ||
    sub.includes('formal') ||
    name.includes('cotton pant') ||
    name.includes('flow pant') ||
    (cat.includes('pant') && sub.includes('cotton')) ||
    name.includes('oxford') ||
    name.includes('bata') ||
    name.includes('sonata')
  ) {
    return 'formal';
  }

  return 'casual';
}

/**
 * Build a Complete Coordinated Look matching target product using AI Stylist logic
 * E.g.
 * - Target Shirt -> matches Pant + Shoes (+ Watch)
 * - Target Pant -> matches Shirt + Shoes (+ Watch)
 * - Target Shoe -> matches Shirt + Pant (+ Watch)
 * - Target Watch -> matches Shirt + Pant + Shoes
 */
export function getCompleteLook(targetProduct, allProducts = []) {
  if (!targetProduct || !Array.isArray(allProducts) || allProducts.length === 0) {
    return [];
  }

  const targetType = getGarmentType(targetProduct);
  const targetFormality = getFormality(targetProduct);
  const targetColor = extractColor(targetProduct);
  const targetName = (targetProduct.product_name || '').toLowerCase();

  const isTargetCargo = targetName.includes('cargo');
  const isTargetJean = targetName.includes('jean');
  const isTargetChecked = targetFormality === 'checked';
  const isTargetTShirt =
    targetType === 'top' &&
    (targetName.includes('t-shirt') ||
      targetName.includes('tee') ||
      (targetProduct.sub_category || '').toLowerCase().includes('round') ||
      (targetProduct.sub_category || '').toLowerCase().includes('oversized') ||
      (targetProduct.sub_category || '').toLowerCase().includes('polo'));
  const isTargetFormalShirt = targetType === 'top' && targetFormality === 'formal';

  const colorConfig = COLOR_PAIRS[targetColor] || COLOR_PAIRS['neutral'];
  const primaryColors = colorConfig.primary || [];
  const secondaryColors = colorConfig.secondary || [];

  // Determine complementary garment roles needed
  let neededTypes = [];
  if (targetType === 'top') {
    neededTypes = ['bottom', 'shoes', 'watch'];
  } else if (targetType === 'bottom') {
    neededTypes = ['top', 'shoes', 'watch'];
  } else if (targetType === 'shoes') {
    neededTypes = ['top', 'bottom', 'watch'];
  } else if (targetType === 'watch') {
    neededTypes = ['top', 'bottom', 'shoes'];
  }

  const available = allProducts.filter(
    (p) => p && p.product_id !== targetProduct.product_id && (p.status === 'active' || p.status === undefined)
  );

  const lookProducts = [];
  const usedIds = new Set([targetProduct.product_id]);

  for (const type of neededTypes) {
    const candidates = available.filter(
      (p) => !usedIds.has(p.product_id) && getGarmentType(p) === type
    );

    if (candidates.length === 0) continue;

    const scored = candidates.map((cand) => {
      let score = 0;
      const candFormality = getFormality(cand);
      const candColor = extractColor(cand);
      const candName = (cand.product_name || '').toLowerCase();
      const candSub = (cand.sub_category || '').toLowerCase();

      const isCandJean = candName.includes('jean') || candSub.includes('jean');
      const isCandCargo = candName.includes('cargo') || candSub.includes('cargo');
      const isCandTrack = candName.includes('track') || candSub.includes('track');
      const isCandCottonPant =
        (candName.includes('cotton') || candName.includes('flow') || candSub.includes('cotton')) &&
        !isCandJean &&
        !isCandTrack;
      const isCandTShirt =
        candName.includes('t-shirt') ||
        candName.includes('tee') ||
        candSub.includes('round') ||
        candSub.includes('polo') ||
        candSub.includes('oversized');
      const isCandChecked = candName.includes('check') || candSub.includes('check');

      // 1. STRICT FORMALITY RULES
      // Formals ONLY with Formals, Casuals ONLY with Casuals
      if (targetFormality === 'formal') {
        if (candFormality !== 'formal') {
          score -= 500;
        } else {
          score += 100;
        }

        // Formal shirt ONLY with formal pants (NO JEANS, NO CARGO, NO TRACK)
        if (isTargetFormalShirt && type === 'bottom') {
          if (isCandJean || isCandCargo || isCandTrack) {
            score -= 1000;
          } else if (isCandCottonPant) {
            score += 120;
          }
        }

        // Formal shoes ONLY with formal pants (NO JEANS)
        if (targetType === 'shoes' && type === 'bottom' && isCandJean) {
          score -= 1000;
        }
      } else if (targetFormality === 'casual') {
        if (candFormality === 'formal') {
          score -= 500;
        } else {
          score += 100;
        }
      } else if (isTargetChecked) {
        // Checked shirt: "checked shirts with both formal and casual pants"
        // "try matching checked shirts with jean"
        score += 80;
        if (type === 'bottom' && isCandJean) {
          score += 150; // High bonus for Jeans + Checked shirt!
        } else if (type === 'bottom' && isCandCottonPant) {
          score += 60;
        }
      }

      // 2. PATTERN: "cargos with t-shirts"
      if (isTargetCargo && type === 'top' && isCandTShirt) {
        score += 160;
      }
      if (isTargetTShirt && type === 'bottom' && isCandCargo) {
        score += 160;
      }

      // 3. PATTERN: "checked shirts with jean"
      if (isTargetJean && type === 'top' && isCandChecked) {
        score += 150;
      }

      // 4. COLOR HARMONY
      if (primaryColors.some((c) => candColor.includes(c) || candName.includes(c))) {
        score += 60;
      } else if (secondaryColors.some((c) => candColor.includes(c) || candName.includes(c))) {
        score += 30;
      } else {
        score += 5;
      }

      // 5. DIVERSITY & CURATED PAIRINGS (Prevent showing the same items for every product)
      // OTTO Blue Stripes Formal Shirt (ID 16) -> Basics White Flow Pant + Dark Brown Shoe + Titan Leather Watch
      if (targetProduct.product_id === 16) {
        if (cand.product_id === 19) score += 90; // Basics White Flow Pant
        if (cand.product_id === 25) score += 90; // Dark Brown Leather Shoe
        if (cand.product_id === 6) score += 90;  // Titan Leathered Analog Watch
      }

      // Parkless Blue Formal Shirt (ID 21) -> Black Cotton Pant + Bata Formal Shoe + Sonata Watch
      if (targetProduct.product_id === 21) {
        if (cand.product_id === 8) score += 90;  // Black Cotton Pant
        if (cand.product_id === 14) score += 90; // Bata Formal Shoes
        if (cand.product_id === 11) score += 90; // Sonata Formal Watch
      }

      // Levi Pale Green Shirt (ID 17) -> Basics White Flow Pant / Black Cotton + Brown Leather Highhill Shoe
      if (targetProduct.product_id === 17) {
        if (cand.product_id === 8) score += 85;  // Black Cotton Pant
        if (cand.product_id === 36) score += 90; // Brown Leather Shoe Highhill
        if (cand.product_id === 6) score += 90;  // Titan Leathered Analog Watch
      }

      // Maroon Formal Shirt (ID 18) -> Black Cotton Pant + Oxford Brown Shoe + Sonata Watch
      if (targetProduct.product_id === 18) {
        if (cand.product_id === 8) score += 90;  // Black Cotton Pant
        if (cand.product_id === 15) score += 90; // Oxford Brown Leather Shoes
        if (cand.product_id === 11) score += 90; // Sonata Formal Watch
      }

      // Orange & White Casual Shirt (ID 26) -> Blue Baggy Fit Jean + Air Jordan
      if (targetProduct.product_id === 26) {
        if (cand.product_id === 7) score += 90;  // Blue Baggy Fit Jean
        if (cand.product_id === 30) score += 90; // Air Jordan
      }

      // Pink Casual Shirt (ID 23) -> Blue Baggy Fit Jean + Nike Sneaker
      if (targetProduct.product_id === 23) {
        if (cand.product_id === 7) score += 90;  // Blue Baggy Fit Jean
        if (cand.product_id === 13) score += 90; // Nike Sneaker
      }

      // Black Cotton Shirt (ID 24) -> Levi Grey Track Pants + Air Jordan
      if (targetProduct.product_id === 24) {
        if (cand.product_id === 5) score += 90;  // Levi Grey Track Pants
        if (cand.product_id === 30) score += 90; // Air Jordan
      }

      // Money Print T-Shirt (ID 29) -> Green Cargo Pant + Air Jordan
      if (targetProduct.product_id === 29) {
        if (cand.product_id === 22) score += 110; // Green Cargo Pant
        if (cand.product_id === 30) score += 90;  // Air Jordan
      }

      // Navi's Maroon Oversized T-Shirt (ID 10) -> Oversized Track Pant + Black Shoe Party Edition
      if (targetProduct.product_id === 10) {
        if (cand.product_id === 32) score += 90; // Oversized Track Pant
        if (cand.product_id === 31) score += 90; // Black Shoe Party Edition
      }

      // Levi's Black T-Shirt (ID 9) -> Green Cargo Pant + Nike Sneaker
      if (targetProduct.product_id === 9) {
        if (cand.product_id === 22) score += 110; // Green Cargo Pant
        if (cand.product_id === 13) score += 90;  // Nike Sneaker
      }

      // Basics White Flow Pant (ID 19) -> Formal Shirt (OTTO / Parkless) + Bata / Oxford Shoe
      if (targetProduct.product_id === 19) {
        if (cand.product_id === 16) score += 90; // OTTO Blue Stripes
        if (cand.product_id === 14) score += 90; // Bata Formal Shoes
      }

      // Green Cargo Pant (ID 22) -> T-Shirt + Air Jordan
      if (targetProduct.product_id === 22) {
        if (cand.product_id === 9 || cand.product_id === 29) score += 90; // T-Shirts
        if (cand.product_id === 30) score += 90; // Air Jordan
      }

      return { product: cand, score };
    });

    scored.sort((a, b) => b.score - a.score);

    if (scored.length > 0 && scored[0].score > -100) {
      const best = scored[0].product;
      usedIds.add(best.product_id);

      let roleLabel = 'Matching Piece';
      if (type === 'top') roleLabel = 'Matching Shirt';
      else if (type === 'bottom') roleLabel = 'Matching Pant';
      else if (type === 'shoes') roleLabel = 'Matching Shoes';
      else if (type === 'watch') roleLabel = 'Matching Watch';

      lookProducts.push({
        type,
        role: roleLabel,
        matchReason: `${getFormality(best) === 'formal' ? 'Formal' : 'Casual'} • ${targetColor} + ${extractColor(best)}`,
        product: best,
      });
    }
  }

  return lookProducts;
}
