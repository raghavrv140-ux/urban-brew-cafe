import sqlite3

def init_db():
    conn = sqlite3.connect("database.db")

    conn.execute("""
        CREATE TABLE IF NOT EXISTS menu (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price INTEGER NOT NULL
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
            experience TEXT NOT NULL,
            date TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    count = conn.execute(
        "SELECT COUNT(*) FROM menu"
    ).fetchone()[0]

    if count == 0:
        items = [
            ("Cappuccino", 149),
            ("Café Latte", 179),
            ("Iced Mocha", 199),
            ("Chocolate Brownie", 129)
        ]

        conn.executemany(
            "INSERT INTO menu (name, price) VALUES (?, ?)",
            items
        )

    conn.commit()
    conn.close()