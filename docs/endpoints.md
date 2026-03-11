# Név: Végh Krisztián
# Osztály: SZOFT II/E
# Dátum: 2026-03-11


# Végpontok

## teams

| Végpont | Metódus | Auth | CRUD | Leírás |
| - | - | - | - | - |
| /teams | GET | igen | read | Csapatok lekérése |
| /teams | POST | igen | create | Új csapat létrehozása |
| /teams/:id | PUT | igen | update | Csapat frissítése |
| /teams/:id | DELETE | igen | delete | Csapat törlése |

### Csapatok lekérdezése

* /api/teams GET

### Új csapat létrehozása

* /api/teams POST

```json
{
"name": "Fradi",
"city": "Pécs",
"league": "Liga"
}
```

### Csapat frissítése

* /api/teams/1 PUT

```json
{
"name": "Fradi",
"city": "Pécs",
"league": "Liga"
}
```

### Csapat törlése

* /api/teams/1 DELETE