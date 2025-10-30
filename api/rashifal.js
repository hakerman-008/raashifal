import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const response = await axios.get('https://horoscope-zeta.vercel.app/rashifal');
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Error fetching rashifal:', error);
    res.status(500).json({ error: 'Could not fetch rashifal' });
  }
}
