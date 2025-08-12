# Operacja Dostawa 3D

## Opis Gry

**Operacja Dostawa 3D** to gra mobilna, w której zarządzasz sklepem spożywczym w środowisku 3D. Twoim celem jest rozwijanie sklepu, kupowanie produktów i ulepszanie biznesu, aby przyciągnąć więcej klientów i zwiększyć zyski.

## Jak Grać

### Sterowanie
- **Joystick** (lewy dolny róg): Poruszaj postacią po świecie 3D
- **Przycisk SKLEP** (prawy dolny róg): Otwórz menu sklepu
- Gra została zoptymalizowana pod urządzenia mobilne z obsługą dotyku

### Mechanika Gry

1. **Zarządzanie Sklepem**:
   - Kupuj różne produkty (chleb, mleko, jabłka, mięso)
   - Każdy produkt generuje stały dochód co 3 sekundy
   - Ulepszaj sklep, aby zwiększyć efektywność

2. **Klienci**:
   - Klienci automatycznie przychodzą do sklepu
   - Każdy klient generuje losową kwotę zakupów
   - Maksymalnie 3 klientów jednocześnie

3. **System Ekonomiczny**:
   - Rozpoczynasz z 1000zł
   - Kupuj produkty i ulepszenia za pieniądze
   - Zarabiaj punkty za każdą sprzedaż

### Produkty i Ceny

| Produkt | Cena | Dochód/3s |
|---------|------|-----------|
| 🍞 Chleb | 50zł | 10zł |
| 🥛 Mleko | 80zł | 15zł |
| 🍎 Jabłka | 120zł | 25zł |
| 🥩 Mięso | 200zł | 40zł |

### Ulepszenia

| Ulepszenie | Cena | Efekt |
|------------|------|-------|
| 🏪 Większy sklep | 500zł | Zwiększa rozmiar sklepu |
| ⚡ Szybszy serwis | 800zł | Faster customer service |
| 👥 Więcej klientów | 1200zł | Przyciąga więcej klientów |

## Technologie

- **Three.js**: Silnik 3D do renderowania sceny
- **HTML5 Canvas**: Renderowanie grafiki
- **SVG**: Tekstury i elementy UI
- **CSS3**: Stylizacja interfejsu
- **JavaScript ES6**: Logika gry

## Pliki SVG

Gra wykorzystuje autorskie tekstury SVG:
- `textures/shop-sign.svg`: Szyld sklepu
- `textures/brick-texture.svg`: Tekstura cegły
- `textures/wood-texture.svg`: Tekstura drewna
- `textures/grass-texture.svg`: Tekstura trawy

## Funkcje

✅ Pełne sterowanie dotykowe  
✅ Responsywny design dla urządzeń mobilnych  
✅ System zarządzania sklepem  
✅ Automatyczne generowanie klientów  
✅ Animowane efekty wizualne  
✅ Systemy progresji i ulepszeń  
✅ Autorskie tekstury SVG  
✅ Dynamiczny system oświetlenia i cieni  

## Instrukcja Uruchomienia

1. Otwórz plik `index.html` w przeglądarce internetowej
2. Lub uruchom lokalny serwer HTTP:
   ```bash
   python -m http.server 8000
   # Następnie otwórz http://localhost:8000
   ```

## Wsparcie Przeglądarek

Gra jest kompatybilna z nowoczesnymi przeglądarkami obsługującymi:
- WebGL
- ES6 JavaScript
- Touch Events
- HTML5 Canvas

**Zalecane przeglądarki**: Chrome, Firefox, Safari, Edge (najnowsze wersje)