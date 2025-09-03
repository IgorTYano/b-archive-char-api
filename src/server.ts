import createApp from "./app";

const app = createApp();
const port = 8004;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
