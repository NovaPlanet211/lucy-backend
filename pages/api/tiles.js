let tiles = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://linkedin.com" }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(tiles);
  } else if (req.method === "POST") {
    const { title, url } = req.body;
    tiles.push({ title, url });
    res.status(201).json({ message: "Dodano!" });
  }
}
