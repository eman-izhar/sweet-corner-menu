(() => {
  const labels = new Map([
    ["Platos & Ensaladas", "Platos y Ensaladas"],
    ["French Toast Sweet Corner", "French Toast"],
    ["Turkish Eggs (Cilbir)", "Turkish Eggs"],
    ["Ensalada Caprese Clásica", "Ensalada Caprese"],
    ["Shakshuka al Horno con Huevo", "Shakshuka Huevo"],
    ["Lasaña Casera Sweet Corner", "Lasaña"],
    
    // CAFE CLUB
    ["DOBLE ESPRESSO", "DOBLE ESPRESSO"],
    ["CAFE CON LECHE", "CAFE CON LECHE"],
    ["CAFE AFFOGATO", "CAFE AFFOGATO"],
    ["CAFE CON SOJA", "CAFE CON SOJA"],
    ["CAFE CON AVENA", "CAFE CON AVENA"],
    ["LATTE MACCIATO", "LATTE MACCIATO"],
    ["ICE MACCIATO", "ICE MACCIATO"],
    ["CHOCOLATE CALIENTE", "CHOCOLATE CALIENTE"],
    ["FLAT WHITE", "FLAT WHITE"],
    
    // BOLLERIA
    ["CROISSANT MONTEQUILLA", "CROISSANT MONTEQUILLA"],
    ["CROISSANT CHOCOLATE", "CROISSANT CHOCOLATE"],
    ["CROISSANT ALMANDRAS", "CROISSANT ALMANDRAS"],
    ["CROISSANT QUESO Y FRESA", "CROISSANT QUESO Y FRESA"],
    ["CROISSANT PISTACHO", "CROISSANT PISTACHO"],
    ["NAPOLITANA CREMA", "NAPOLITANA CREMA"],
    ["NAPOLITANA CHOCOLATE", "NAPOLITANA CHOCOLATE"],
    ["CANELLA ROLLS", "CANELLA ROLLS"],
    ["COULANT CHOCOLATE", "COULANT CHOCOLATE"],
    ["COOKIES PISTACHO", "COOKIES PISTACHO"],
    ["COOKIES FRUTOS ROJOS", "COOKIES FRUTOS ROJOS"],
    ["COOKIES NUTELLA", "COOKIES NUTELLA"],
    ["COOKIES PEPITAS", "COOKIES PEPITAS"],
    
    // CAFE AROMA +
    ["SIROPE AVELLANA", "SIROPE AVELLANA"],
    ["SIROPE CANELA", "SIROPE CANELA"],
    ["SIROPE VAINILLA", "SIROPE VAINILLA"],
    ["SIROPE CARAMELO", "SIROPE CARAMELO"],
    ["SALSA CHOCO BLANCO", "SALSA CHOCO BLANCO"],
    ["SALSA CHOCO NEGRO", "SALSA CHOCO NEGRO"],
    ["SALSA CARAMELO", "SALSA CARAMELO"],
    
    // MACARONS
    ["SNICKERS CON CHOCO", "SNICKERS CON CHOCO"],
    ["FRUTOS ROJOS", "FRUTOS ROJOS"],
    ["PISTACHO Y FRAMBUESA", "PISTACHO Y FRAMBUESA"],
    ["PLATANO Y CARAMELO", "PLATANO Y CARAMELO"],
    ["MANGO MARACUYA", "MANGO MARACUYA"],
    ["CAJA DE 4 und", "CAJA DE 4 und"],
    ["CAJA DE 6 und", "CAJA DE 6 und"],
    ["CAJA DE 8 und", "CAJA DE 8 und"],
    
    // THE Y INFUSIONES
    ["ORIENTAL", "ORIENTAL"],
    ["MENTA POLEO", "MENTA POLEO"],
    
    // MILKSHAKE
    ["LECHE MERENGADA", "LECHE MERENGADA"],
    ["COOKIES & CREAM", "COOKIES & CREAM"]
  ]);

  const normalize = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      let value = node.nodeValue;
      labels.forEach((replacement, source) => {
        value = value.replaceAll(source, replacement);
      });
      if (value !== node.nodeValue) node.nodeValue = value;
      return;
    }
    node.childNodes?.forEach(normalize);
  };

  const applyLabels = () => normalize(document.getElementById("root") || document.body);
  new MutationObserver(applyLabels).observe(document.body, { childList: true, subtree: true });
  applyLabels();
})();
