const app = require("./app");

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`OHAS DSB API listening on http://localhost:${PORT}`);
});
