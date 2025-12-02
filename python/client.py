import requests

BASE = "http://localhost:3000"

def add_item(item):
    r = requests.post(f"{BASE}/api/items", json={"item": item})
    r.raise_for_status()
    return r.json()

def get_items():
    r = requests.get(f"{BASE}/api/items")
    r.raise_for_status()
    return r.json()

if __name__ == "__main__":
    print("Agregando 'desde-python'...")
    print(add_item("desde-python"))
    print("Items actuales:")
    print(get_items())
