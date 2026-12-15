import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Root check so http://localhost:5001/ does not return "Cannot GET /"
app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Portfolio API running on port 5001' });
});

// Example endpoint matching src/data/projectsData.js
app.get('/api/projects', (req, res) => {
    res.json([]);
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});