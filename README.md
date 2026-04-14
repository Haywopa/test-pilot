# Test Pilot

A simple web app for collecting person data (name, address, height, weight) and calculating BMI.

- **Frontend:** React
- **Backend:** Python / Flask
- **Storage:** JSON file

## Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The API runs on http://localhost:5000.

### Frontend

```bash
cd frontend
npm install
npm start
```

The app opens on http://localhost:3000 and proxies API requests to the backend.

## API Endpoints

| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| GET    | `/api/people`         | List all people    |
| POST   | `/api/people`         | Add a person       |
| DELETE  | `/api/people/:id`     | Delete a person    |

### POST body example

```json
{
  "name": "Jane Doe",
  "address": "456 Oak Ave, Springfield, IL 62704",
  "height_inches": 65,
  "weight_lbs": 140
}
```
