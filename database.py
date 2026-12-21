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