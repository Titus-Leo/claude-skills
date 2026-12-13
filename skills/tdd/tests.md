# Gute und schlechte Tests

## Gut: Verhalten über echte Schnittstellen

```typescript
// GUT: prüft beobachtbares Verhalten
test("Kunde kann mit gültigem Warenkorb bestellen", async () => {
  const cart = createCart();
  cart.add(product);
  const result = await checkout(cart, paymentMethod);
  expect(result.status).toBe("confirmed");
});
```

Merkmale: prüft, was Aufrufer interessiert; nur öffentliche Schnittstelle; übersteht Umbauten; beschreibt WAS, nicht WIE; eine logische Aussage je Test.

## Schlecht: an Interna gekoppelt

```typescript
// SCHLECHT: prüft Implementierungsdetails
test("checkout ruft paymentService.process auf", async () => {
  const mockPayment = jest.mock(paymentService);
  await checkout(cart, payment);
  expect(mockPayment.process).toHaveBeenCalledWith(cart.total);
});
```

Warnzeichen: eigene Bausteine gemockt; private Methoden getestet; Aufrufzahl oder Reihenfolge geprüft; Test bricht beim Umbau ohne Verhaltensänderung; Testname beschreibt WIE statt WAS; Prüfung über Seitenkanal statt Schnittstelle.

```typescript
// SCHLECHT: umgeht die Schnittstelle
test("createUser speichert in der Datenbank", async () => {
  await createUser({ name: "Alice" });
  const row = await db.query("SELECT * FROM users WHERE name = ?", ["Alice"]);
  expect(row).toBeDefined();
});

// GUT: prüft über die Schnittstelle
test("angelegter Nutzer ist abrufbar", async () => {
  const user = await createUser({ name: "Alice" });
  const retrieved = await getUser(user.id);
  expect(retrieved.name).toBe("Alice");
});
```

Ausnahme: Wo die Datenbank selbst die Regel ist (Row Level Security, Constraints, Exclusion-Constraints), ist der Test gegen die echte Datenbank die richtige Nahtstelle.

## Schlecht: tautologisch

```typescript
// SCHLECHT: Erwartung wird wie im Code berechnet
test("Summe der Positionen", () => {
  const items = [{ priceCents: 1000 }, { priceCents: 500 }];
  const expected = items.reduce((sum, i) => sum + i.priceCents, 0);
  expect(calculateTotal(items)).toBe(expected);
});

// GUT: unabhängiger, fester Wert
test("Summe der Positionen", () => {
  expect(calculateTotal([{ priceCents: 1000 }, { priceCents: 500 }])).toBe(1500);
});
```
