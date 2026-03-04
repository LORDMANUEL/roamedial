from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

app = FastAPI(title="Booking Service")

class Experience(BaseModel):
    id: int
    name: str
    description: str
    price: float
    location: str

experiences_db = [
    Experience(id=1, name="Snorkel Paradise", description="Explore the barrier reef.", price=45.0, location="West Bay"),
    Experience(id=2, name="Diving Adventure", description="Deep sea exploration.", price=120.0, location="West End"),
]

@app.get("/health")
async def health_check():
    return {"status": "OK", "service": "Booking Service"}

@app.get("/experiences", response_model=List[Experience])
async def get_experiences():
    return experiences_db

@app.get("/experiences/{exp_id}", response_model=Experience)
async def get_experience(exp_id: int):
    exp = next((e for e in experiences_db if e.id == exp_id), None)
    if not exp:
        raise HTTPException(status_code=404, detail="Experience not found")
    return exp

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
