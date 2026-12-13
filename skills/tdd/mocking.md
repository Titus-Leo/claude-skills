# Wann mocken

Nur an **Systemgrenzen**:

- externe Dienste (Zahlung, Mail, Modell-APIs)
- Datenbank nur ausnahmsweise; lieber Testdatenbank (PostgreSQL, nie SQLite für Sperr- oder Überlappungstests)
- Zeit und Zufall
- Dateisystem manchmal (löschende Funktionen nur auf `mkdtemp`-Pfaden)

Nicht mocken: eigene Klassen und Module, interne Bausteine, alles, was man selbst kontrolliert.

## Für Mocks entwerfen

**1. Abhängigkeiten hineingeben**

```typescript
// leicht zu mocken
function processPayment(order, paymentClient) {
  return paymentClient.charge(order.totalCents);
}

// schwer zu mocken
function processPayment(order) {
  const client = new StripeClient(process.env.STRIPE_KEY);
  return client.charge(order.totalCents);
}
```

**2. Eine Funktion je Operation statt eines allgemeinen Abrufers**

```typescript
// GUT: jede Funktion einzeln mockbar
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch("/orders", { method: "POST", body: data }),
};

// SCHLECHT: der Mock braucht Fallunterscheidungen
const api = {
  fetch: (endpoint, options) => fetch(endpoint, options),
};
```

Vorteile: jeder Mock liefert genau eine Form, keine Logik im Testaufbau, sichtbar, welche Endpunkte ein Test nutzt, Typsicherheit je Endpunkt.
