var express = require('express');
var app = express();

app.use(express.static('public'));

app.get('/', function (req, res) {
    res.send('You have successfully created second app!');
});

app.listen(8081, function () {
    console.log("Example app listening at http://localhost:8081");
});
