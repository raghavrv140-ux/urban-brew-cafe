from database import init_db
from flask import Flask, render_template, request, redirect, session
import sqlite3
import os

app = Flask(__name__)
app.secret_key = os.urandom(32)
init_db()


@app.route("/")
def home():
    conn = sqlite3.connect("database.db")
    menu = conn.execute("SELECT * FROM menu").fetchall()
    reviews = conn.execute(
        "SELECT * FROM reviews ORDER BY id DESC"
    ).fetchall()
    conn.close()

    return render_template("index.html", menu=menu, reviews=reviews)


@app.route("/submit-review", methods=["POST"])
def submit_review():
    name = request.form.get("name", "").strip()
    rating = request.form.get("rating", "")
    experience = request.form.get("experience", "").strip()

    if name and rating in ["1", "2", "3", "4", "5"] and experience:
        conn = sqlite3.connect("database.db")
        conn.execute(
            "INSERT INTO reviews (name, rating, experience) VALUES (?, ?, ?)",
            (name[:80], int(rating), experience[:1000])
        )
        conn.commit()
        conn.close()

    return redirect("/#reviews")


@app.route("/login", methods=["GET", "POST"])
def login():
    error = None

    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]

        if (username == os.environ.get("ADMIN_USERNAME")
                and password == os.environ.get("ADMIN_PASSWORD")):
            session["admin"] = True
            return redirect("/admin")

        error = "Invalid username or password"

    return render_template("login.html", error=error)


@app.route("/admin")
def admin():
    if not session.get("admin"):
        return redirect("/login")

    conn = sqlite3.connect("database.db")
    menu = conn.execute("SELECT * FROM menu").fetchall()
    reviews = conn.execute(
        "SELECT * FROM reviews ORDER BY id DESC"
    ).fetchall()
    conn.close()

    return render_template(
        "admin.html", menu=menu, reviews=reviews
    )


@app.route("/admin/delete-review/<int:id>", methods=["POST"])
def delete_review(id):
    if not session.get("admin"):
        return redirect("/login")

    conn = sqlite3.connect("database.db")
    conn.execute("DELETE FROM reviews WHERE id = ?", (id,))
    conn.commit()
    conn.close()

    return redirect("/admin")
@app.route("/admin/add", methods=["POST"])
def add_item():

    if not session.get("admin"):
        return redirect("/login")

    name = request.form["name"]
    price = request.form["price"]

    conn = sqlite3.connect("database.db")
    conn.execute(
        "INSERT INTO menu (name, price) VALUES (?, ?)",
        (name, price)
    )
    conn.commit()
    conn.close()

    return redirect("/admin")


@app.route("/admin/edit/<int:id>", methods=["POST"])
def edit_item(id):
    if not session.get("admin"):
        return redirect("/login")

    price = request.form["price"]

    conn = sqlite3.connect("database.db")
    conn.execute(
        "UPDATE menu SET price = ? WHERE id = ?",
        (price, id)
    )
    conn.commit()
    conn.close()

    return redirect("/admin")


@app.route("/admin/delete/<int:id>", methods=["POST"])
def delete_item(id):
    if not session.get("admin"):
        return redirect("/login")

    conn = sqlite3.connect("database.db")
    conn.execute(
        "DELETE FROM menu WHERE id = ?", (id,)
    )
    conn.commit()
    conn.close()

    return redirect("/admin")


@app.route("/logout")
def logout():
    session.clear()
    return redirect("/login")


if __name__ == "__main__":
    app.run(debug=True)