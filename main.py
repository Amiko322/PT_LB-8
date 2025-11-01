"""Простое API для тестирования"""
from fastapi import FastAPI

app = FastAPI()

@app.get("/hello")
def hello():
    """Эндпоинт для приветствия"""
    return {
        "message": "Hello, world!"
    }