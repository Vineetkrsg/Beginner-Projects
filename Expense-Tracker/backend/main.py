from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

expenses = pd.DataFrame(columns=["item", "amount"])

class Item(BaseModel):
    item: str
    amount: float


@app.post("/add_item")
def add_item(data: Item):

    global expenses

    new_expense = pd.DataFrame([{
        "item": data.item,
        "amount": data.amount
    }])

    expenses = pd.concat([expenses, new_expense], ignore_index=True)

    print(expenses)

    return {"message": "Item added successfully"}

@app.get("/expenselist")
def get_items():

    return expenses.to_dict(orient="records")
