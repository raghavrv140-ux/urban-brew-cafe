import sqlite3

conn = sqlite3.connect("database.db")

conn.execute("DELETE FROM menu")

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

print("Menu updated successfully!")