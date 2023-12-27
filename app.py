import os
from cs50 import SQL
from flask import Flask, flash, redirect, render_template, request
import random

app = Flask(__name__)

db = SQL("sqlite:///quotes.db")

@app.after_request
def after_request(response):
    """Ensure responses aren't cached"""
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Expires"] = 0
    response.headers["Pragma"] = "no-cache"
    return response

@app.route("/", methods=['GET', 'POST'])
def index():
    x = random.randint(1,80)
    quote = db.execute("SELECT quote FROM quotes WHERE id = ?", x)
    print (quote)
    checker = "pink"

    if request.method == 'POST':
        if request.form.get('action1') == 'Brown Noise':
            checker = "brown"
        elif  request.form.get('action2') == 'Pink Noise':
            checker = "pink"
        else:
            checker = "white"
    return render_template("index.html" , quote=quote[0]["quote"] , checker=checker)
